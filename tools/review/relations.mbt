///|
fn resolve(names : Array[String], t : Table) -> Array[String] raise {
  let available = Map([])
  for name in t.stored() {
    available[folded(name)] = name
  }
  let result = []
  for name in names {
    guard available.get(folded(name)) is Some(id) else {
      refuse("foreign key requires stored source and target columns")
    }
    result.push(id)
  }
  result
}

///|
fn relation(
  child : Table,
  tables : Array[Table],
  id : Int32,
) -> (ForeignKey, Array[String], Table, Array[String]) raise {
  for fk in child.foreign_keys {
    if fk.id != id {
      continue
    }
    let cols = resolve(fk.columns, child)
    for parent in tables {
      if folded(parent.name) != folded(fk.referenced_table) ||
        !parent.row_selection_supported {
        continue
      }
      let names = if fk.referenced_columns.all(x => x == null) {
        parent.primary()
      } else {
        fk.referenced_columns.map(str)
      }
      require(
        names.length() == cols.length(),
        "implicit foreign key requires a matching target primary key",
      )
      return (fk, cols, parent, resolve(names, parent))
    }
    refuse("foreign key target must be a listed ordinary table")
  }
  refuse("foreign key is not declared by the selected table")
}

///|
fn anchor(
  columns : Array[String],
  locator : Array[Json],
  prefix~ : String = "",
) -> Conditions raise {
  require(
    columns.length() == locator.length(),
    "locator requires one typed value per source locator column",
  )
  let where_clause = conditions()
  for i, name in columns {
    let value = parameter(locator[i])
    require(value != Nil, "source locator must not contain NULL")
    let col = prefix + quoted(name)
    where_clause.parts.push(
      "(typeof(" + col + ") = ? AND " + col + " COLLATE BINARY IS ?)",
    )
    where_clause.params.push(Text(text(locator[i], "type")))
    where_clause.params.push(value)
  }
  where_clause
}

///|
struct Navigation {
  selection : Selection
  page : Page
  metadata : Json
}

///|
fn navigate(
  db : Database,
  tables : Array[Table],
  op : String,
  request : Json,
  offset : Int32,
  limit : Int32,
  fingerprint : String,
) -> Navigation raise {
  if op == "rows" {
    let selection = selected(request, tables)
    return {
      selection,
      page: selection.page(db, offset, limit),
      metadata: Json::empty_object(),
    }
  }
  let incoming = op == "referencing"
  let required = ["table", "locator", "foreign_key", "database_sha256"]
  let optional = ["columns", "order_by"]
  if incoming {
    required.push("child_table")
    optional.push("where")
  }
  keys(request, required, optional~)
  require(
    text(request, "database_sha256") == fingerprint,
    op + " selection database fingerprint does not match retained artifact",
  )
  let source = selected({ "table": field(request, "table") }, tables)
  let child = if incoming {
    table(tables, text(request, "child_table"))
  } else {
    source.table
  }
  let id = integer(field(request, "foreign_key"), "foreign_key")
  let (fk, child_columns, parent, parent_columns) = relation(child, tables, id)
  if incoming {
    require(
      parent.name == source.table.name,
      "selected child foreign key does not reference the anchor table",
    )
  }
  let target : Json = {
    "table": if incoming {
      child.name
    } else {
      parent.name
    },
  }
  for key in optional {
    if obj(request).get(key) is Some(v) {
      obj(target)[key] = v
    }
  }
  let selection = selected(target, tables)
  let locator = fields(request, "locator")
  let columns = if incoming { parent_columns } else { child_columns }
  let conditions_for_anchor = anchor(source.locator, locator)
  let sql = "SELECT " +
    columns.map(quoted).join(", ") +
    " FROM main." +
    quoted(source.table.name) +
    " WHERE " +
    conditions_for_anchor.parts.join(" AND ") +
    " LIMIT 2"
  let rows = db.query(sql, params=conditions_for_anchor.params)
  require(
    rows.length() == 1,
    "source locator must identify exactly one retained row",
  )
  let values = rows[0]
  let extra = conditions()
  if incoming {
    let link = anchor(source.locator, locator, prefix="parent.")
    for i, name in parent_columns {
      link.parts.push(
        "parent." + quoted(name) + " = +target." + quoted(child_columns[i]),
      )
    }
    extra.parts.push(
      "EXISTS (SELECT 1 FROM main." +
      quoted(parent.name) +
      " AS parent WHERE " +
      link.parts.join(" AND ") +
      ")",
    )
    extra.params.append(link.params)
  } else {
    for name in parent_columns {
      extra.parts.push(quoted(name) + " = ?")
    }
    extra.params.append(values)
  }
  let (page, status) = if values.contains(Nil) {
    (
      Page::{ rows: [], more: false, },
      if incoming {
        "null-parent-key"
      } else {
        "null-reference"
      },
    )
  } else {
    let page = selection.page(db, offset, limit, extra~)
    let found = !page.rows.is_empty() ||
      (offset > 0 && !selection.page(db, 0, 1, extra~).rows.is_empty())
    (
      page,
      if incoming {
        if found {
          "matching-child-rows"
        } else {
          "no-matching-child-rows"
        }
      } else if found {
        "matching-parent-rows"
      } else {
        "no-matching-parent"
      },
    )
  }
  let info = merge(ToJson::to_json(fk), {
    "resolved_table": parent.name,
    "resolved_columns": parent_columns,
  })
  let relationship = if incoming {
    merge(info, {
      "child_table": child.name,
      "resolved_child_columns": child_columns,
    })
  } else {
    info
  }
  let matching = if incoming {
    "Incoming rows use parent affinity and collation, followed by exact child filters. A declaration does not certify integrity, unique ownership or causal impact."
  } else {
    "Parent column affinity and declared collation; all matching parent rows are retained. Declaration validity and uniqueness are not certified."
  }
  let metadata : Json = {
    "source_row": {
      "table": source.table.name,
      "locator": merge(source.identity(), { "values": locator }),
      "reference_columns": columns,
      "reference_values": values.map(Value::cell),
    },
    "relationship": relationship,
    "reference_status": status,
    "matching": matching,
  }
  { selection, page, metadata, }
}
