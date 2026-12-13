///|
#derive(ToJson)
struct Column {
  name : String
  declared_type : String
  not_null : Bool
  primary_key_position : Int32
  generated : Bool
  generated_kind : String
  default_sql : Json
}

///|
struct ForeignKey {
  id : Int32
  referenced_table : String
  columns : Array[String]
  referenced_columns : Array[Json]
  on_update : String
  on_delete : String
  match_name : String
}

///|
impl ToJson for ForeignKey with fn to_json(self) {
  {
    "id": self.id,
    "referenced_table": self.referenced_table,
    "columns": self.columns,
    "referenced_columns": self.referenced_columns,
    "on_update": self.on_update,
    "on_delete": self.on_delete,
    "match": self.match_name,
  }
}

///|
#derive(ToJson)
struct Table {
  name : String
  kind : String
  row_selection_supported : Bool
  without_rowid : Bool
  strict : Bool
  columns : Array[Column]
  foreign_keys : Array[ForeignKey]
  incoming_foreign_keys : Array[Json]
}

///|
fn folded(s : String) -> String {
  let out = StringBuilder()
  for c in s {
    out.write_char(
      if c >= 'A' && c <= 'Z' {
        (c.to_int() + 32).unsafe_to_char()
      } else {
        c
      },
    )
  }
  out.to_string()
}

///|
fn quoted(s : String) -> String raise {
  require(!s.contains("\u0000"), "invalid identifier")
  "\"" + s.replace_all(old="\"", new="\"\"") + "\""
}

///|
fn Database::foreign_keys(
  self : Database,
  name : String,
) -> Array[ForeignKey] raise {
  let groups : Map[Int32, ForeignKey] = Map([])
  for items in self.query("PRAGMA main.foreign_key_list(" + quoted(name) + ")") {
    guard items is [id, seq, parent, child, target, update, delete, meaning] else {
      refuse("unsupported foreign key metadata")
    }
    let n = id.int()
    if !groups.contains(n) {
      require(groups.length() < 128, "table exceeds 128 foreign keys")
      groups[n] = {
        id: n,
        referenced_table: parent.string(),
        columns: [],
        referenced_columns: [],
        on_update: update.string(),
        on_delete: delete.string(),
        match_name: meaning.string(),
      }
    }
    let fk = groups[n]
    require(
      seq.int() == fk.columns.length() && seq.int() < 128,
      "unsupported foreign-key column sequence",
    )
    fk.columns.push(child.string())
    fk.referenced_columns.push(target.optional())
  }
  let result = groups.values().to_array()
  result.mut_view().sort_by((a, b) => a.id.compare(b.id))
  result
}

///|
fn Database::inventory(self : Database) -> Array[Table] raise {
  let tables : Array[Table] = []
  for item in self.query("PRAGMA main.table_list") {
    guard item is [schema, id, kind, count, wr, strict, ..] else {
      refuse("unsupported table metadata")
    }
    let name = id.string()
    if schema != Text("main") || name.has_prefix("sqlite_") {
      continue
    }
    require(tables.length() < 100, "database exceeds 100 schema objects")
    require(count.int() <= 128, "schema object exceeds 128 columns")
    let columns : Array[Column] = []
    let ordinary = kind == Text("table")
    if ordinary {
      for row in self.query("PRAGMA main.table_xinfo(" + quoted(name) + ")") {
        guard row
          is [_, column, declared, required, default_value, pk, hidden, ..] else {
          refuse("unsupported column metadata")
        }
        let code = hidden.int()
        columns.push({
          name: column.string(),
          declared_type: declared.string(),
          not_null: required.int() != 0,
          primary_key_position: pk.int(),
          generated: code != 0,
          generated_kind: match code {
            0 => "stored-column"
            2 => "virtual"
            3 => "stored"
            _ => "hidden"
          },
          default_sql: default_value.optional(),
        })
      }
    }
    tables.push({
      name,
      kind: kind.string(),
      row_selection_supported: ordinary,
      without_rowid: wr.int() != 0,
      strict: strict.int() != 0,
      columns,
      foreign_keys: if ordinary {
        self.foreign_keys(name)
      } else {
        []
      },
      incoming_foreign_keys: [],
    })
  }
  tables.mut_view().sort_by((a, b) => lex(a.name, b.name))
  for child in tables {
    for fk in child.foreign_keys {
      for parent in tables {
        if folded(fk.referenced_table) == folded(parent.name) {
          parent.incoming_foreign_keys.push(
            merge(ToJson::to_json(fk), { "child_table": child.name }),
          )
        }
      }
    }
  }
  tables
}

///|
fn Table::stored(self : Table) -> Array[String] {
  self.columns.filter(c => !c.generated).map(c => c.name)
}

///|
fn Table::primary(self : Table) -> Array[String] {
  let pk = self.columns.filter(c => c.primary_key_position > 0)
  pk
  .mut_view()
  .sort_by((a, b) => a.primary_key_position.compare(b.primary_key_position))
  pk.map(c => c.name)
}

///|
fn Table::aliases(self : Table) -> Array[String] {
  let taken = Set::from_array(self.columns.map(c => folded(c.name)))
  ["_rowid_", "rowid", "oid"].filter(s => !taken.contains(s))
}

///|
fn Database::restrict_queries(self : Database, tables : Array[Table]) -> Unit {
  let allowed = Map([])
  for t in tables {
    if !t.row_selection_supported {
      continue
    }
    let names = Set::from_array(t.stored())
    names.insert("")
    if !t.without_rowid {
      for id in t.aliases() {
        names.insert(id)
        if id == "rowid" {
          names.insert("ROWID")
        }
      }
    }
    allowed[t.name] = names
  }
  self.policy.allowed = Some(allowed)
}
