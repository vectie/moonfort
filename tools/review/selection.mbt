///|
struct Selection {
  table : Table
  columns : Array[String]
  filters : Array[Json]
  order : Array[Json]
  locator : Array[String]
  kind : String
}

///|
fn Selection::recipe(self : Selection) -> Json {
  {
    "table": self.table.name,
    "columns": self.columns,
    "where": self.filters,
    "order_by": self.order,
  }
}

///|
fn Selection::identity(self : Selection) -> Json {
  { "kind": self.kind, "columns": self.locator }
}

///|
fn table(tables : Array[Table], name : String) -> Table raise {
  for t in tables {
    if t.name == name && t.row_selection_supported {
      return t
    }
  }
  refuse("selection requires a listed ordinary table")
}

///|
fn selected(request : Json, tables : Array[Table]) -> Selection raise {
  keys(request, ["table"], optional=["columns", "where", "order_by"])
  let t = table(tables, text(request, "table"))
  let available = t.stored()
  let columns = if obj(request).contains("columns") {
    fields(request, "columns").map(str)
  } else {
    available
  }
  require(
    columns.length() >= 1 &&
    columns.length() <= 128 &&
    columns.all(c => available.contains(c)),
    "columns must name stored columns in the selected table",
  )
  require(
    Set::from_array(columns).length() == columns.length(),
    "duplicate selected column",
  )
  let filters = array(get(request, "where", default=[]))
  require(filters.length() <= 8, "where accepts at most 8 typed filters")
  for item in filters {
    require(
      available.contains(text(item, "column")),
      "filter requires a stored column and typed value",
    )
  }
  let order = array(get(request, "order_by", default=[]))
  require(order.length() <= 8, "order_by accepts at most 8 columns")
  let seen = Set([])
  for item in order {
    keys(item, ["column", "direction"])
    let name = text(item, "column")
    require(
      available.contains(name) &&
      ["asc", "desc"].contains(text(item, "direction")),
      "order_by requires stored column and asc/desc direction",
    )
    require(!seen.contains(name), "duplicate ordering column")
    seen.insert(name)
  }
  let locator = if t.without_rowid {
    let names = t.primary()
    require(
      !names.is_empty() && names.all(s => available.contains(s)),
      "unsupported primary-key locator",
    )
    names
  } else {
    guard t.aliases().get(0) is Some(identifier) else {
      refuse("all rowid aliases are shadowed; row browsing unsupported")
    }
    [identifier]
  }
  {
    table: t,
    columns,
    filters,
    order,
    locator,
    kind: if t.without_rowid {
      "primary-key"
    } else {
      "rowid"
    },
  }
}

///|
struct Conditions {
  parts : Array[String]
  params : Array[Value]
}

///|
fn conditions() -> Conditions {
  { parts: [], params: [], }
}

///|
fn bool_field(v : Json, key : String) -> Bool raise {
  match get(v, key, default=true) {
    True => true
    False => false
    _ => refuse("range inclusivity must be boolean")
  }
}

///|
fn Conditions::add(self : Conditions, item : Json) -> Unit raise {
  let op = str(get(item, "op", default="eq"))
  keys(
    item,
    ["column", "value"],
    optional=if op == "between" {
      ["op", "upper", "lower_inclusive", "upper_inclusive"]
    } else {
      ["op"]
    },
  )
  let value = field(item, "value")
  let lower = parameter(value)
  let kind = text(value, "type")
  let col = quoted(text(item, "column"))
  let name = "+" + col + " COLLATE BINARY"
  self.params.push(Text(kind))
  let parts = ["typeof(" + col + ") = ?"]
  self.params.push(lower)
  match op {
    "contains" | "starts_with" => {
      require(kind == "text", "literal text filters require text values")
      parts.push(
        "instr(" +
        name +
        ", ?) " +
        (if op == "contains" { "> 0" } else { "= 1" }),
      )
    }
    "between" => {
      let upper = parameter(field(item, "upper"))
      let ordered = match (lower, upper) {
        (Integer(a), Integer(b)) => a <= b
        (Real(a), Real(b)) => a <= b
        _ => refuse("range endpoints must have the same numeric storage type")
      }
      require(ordered, "range lower endpoint exceeds upper endpoint")
      parts.push(
        name +
        (if bool_field(item, "lower_inclusive") { " >= ?" } else { " > ?" }),
      )
      parts.push(
        name +
        (if bool_field(item, "upper_inclusive") { " <= ?" } else { " < ?" }),
      )
      self.params.push(upper)
    }
    _ => {
      if op != "eq" {
        require(
          kind == "integer" || kind == "real",
          "threshold filters require integer or real values",
        )
      }
      let symbol = match op {
        "eq" => "IS"
        "gt" => ">"
        "gte" => ">="
        "lt" => "<"
        "lte" => "<="
        _ => refuse("unsupported filter operator")
      }
      parts.push(name + " " + symbol + " ?")
    }
  }
  self.parts.push("(" + parts.join(" AND ") + ")")
}

///|
struct Page {
  rows : Array[Json]
  more : Bool
}

///|
fn Selection::scan(
  self : Selection,
  db : Database,
  offset : Int32,
  limit : Int32,
  extra : Conditions,
  visit : (Json, Array[Value]) -> Unit raise,
) -> Unit raise {
  let cols = (self.locator + self.columns).map(quoted)
  let mut sql = "SELECT " +
    cols.join(", ") +
    " FROM main." +
    quoted(self.table.name) +
    " AS target"
  let predicates : Conditions = {
    parts: extra.parts.copy(),
    params: extra.params.copy(),
  }
  for item in self.filters {
    predicates.add(item)
  }
  if !predicates.parts.is_empty() {
    sql += " WHERE " + predicates.parts.join(" AND ")
  }
  let order = []
  for item in self.order {
    order.push(
      quoted(text(item, "column")) +
      " COLLATE BINARY " +
      text(item, "direction").to_upper(),
    )
  }
  for key in self.locator {
    order.push(quoted(key) + " COLLATE BINARY ASC")
  }
  sql += " ORDER BY " + order.join(", ") + " LIMIT ? OFFSET ?"
  predicates.params.push(Integer((limit + 1).to_int64()))
  predicates.params.push(Integer(offset.to_int64()))
  let n = self.locator.length()
  let mut scanned = 0
  ignore(
    db.scan(sql, predicates.params, values => {
      let locator = values[:n].to_owned().map(Value::cell)
      let selected_values = values[n:].to_owned()
      let row : Json = {
        "locator": locator,
        "values": selected_values.map(Value::cell),
      }
      scanned += @utf8.encode(row.stringify()).length()
      require(
        scanned <= MaxOutput,
        "selection projection exceeds 16 MiB scan bound",
      )
      visit(row, selected_values)
    }),
  )
}

///|
fn Selection::page(
  self : Selection,
  db : Database,
  offset : Int32,
  limit : Int32,
  extra~ : Conditions = conditions(),
) -> Page raise {
  let rows = []
  self.scan(db, offset, limit, extra, (row, _) => rows.push(row))
  let more = rows.length() > limit
  if more {
    ignore(rows.pop())
  }
  { rows, more, }
}

///|
fn rows_csv(columns : Array[String], rows : Array[Json]) -> String raise {
  let out = StringBuilder()
  out.write_string(
    csv_line(["locator_json"] + columns.map(name => "column:" + name)),
  )
  for row in rows {
    out.write_string(
      csv_line(
        [spaced(field(row, "locator"))] + fields(row, "values").map(spaced),
      ),
    )
  }
  out.to_string()
}
