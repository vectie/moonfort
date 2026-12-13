///|
fn[T] union_keys(a : Map[String, T], b : Map[String, T]) -> Array[String] {
  let names = Set::from_array(a.keys().to_array() + b.keys().to_array())
    .iter()
    .to_array()
  names.mut_view().sort_by(lex)
  names
}

///|
fn names(request : Json, key : String, min : Int32) -> Array[String] raise {
  let labels = fields(request, key).map(str)
  require(
    labels.length() >= min &&
    labels.length() <= 8 &&
    Set::from_array(labels).length() == labels.length(),
    key + " requires distinct stored column names",
  )
  labels
}

///|
fn locations(all : Array[String], keys : Array[String]) -> Array[Int32] raise {
  let pos = []
  for key in keys {
    guard all.search(key) is Some(i) else {
      refuse("key columns must be included in the compared columns")
    }
    pos.push(i)
  }
  pos
}

///|
fn Selection::complete(
  self : Selection,
  db : Database,
  visit : (Json, Array[Value]) -> Unit raise,
  side~ : String = "",
) -> Int32 raise {
  let mut count = 0
  self.scan(db, 0, 10000, conditions(), (row, values) => {
    count += 1
    require(
      count <= 10000,
      side + "selection exceeds 10000 rows; no partial result produced",
    )
    visit(row, values)
  })
  count
}

///|
struct Snapshot {
  info : Json
  columns : Array[String]
  rows : Map[String, Json]
}

///|
fn pinned(source : Bundle, request : Json, side : String) -> Database raise {
  require(
    text(request, side + "_database_sha256") == sha(source.data),
    side + " database fingerprint does not match retained artifact",
  )
  database(source.data)
}

///|
fn snapshot(
  source : Bundle,
  request : Json,
  side : String,
  labels : Array[String],
) -> Snapshot raise {
  let db = pinned(source, request, side)
  defer close(db.reader)
  let recipe : Json = { "table": text(request, "table") }
  if obj(request).get("columns") is Some(cols) {
    obj(recipe)["columns"] = cols
  }
  let selection = selected(recipe, db.inventory())
  let columns = selection.columns
  let positions = locations(columns, labels)
  let rows : Map[String, Json] = Map([])
  let mut bytes = 0
  let count = selection.complete(
    db,
    (row, _) => {
      let cells = fields(row, "values")
      let key = positions.map(i => cells[i])
      let locator = field(row, "locator").stringify()
      require(
        key.all(c => get(c, "type") != "null"),
        side + " key contains NULL at locator " + locator,
      )
      let token = Json::array(key).stringify()
      if rows.get(token) is Some(prev) {
        refuse(
          side +
          " duplicate typed key at locators " +
          field(prev, "locator").stringify() +
          " and " +
          locator,
        )
      }
      bytes += @utf8.encode(row.stringify()).length() +
        @utf8.encode(token).length()
      require(
        bytes <= MaxOutput,
        side + " comparison projection exceeds 16 MiB scan bound",
      )
      rows[token] = row
    },
    side=side + " ",
  )
  let info : Json = {
    "source": source.source,
    "selection": selection.recipe(),
    "locator": selection.identity(),
    "row_count": count,
  }
  { columns, rows, info, }
}

///|
fn changes_csv(changes : Array[Json]) -> String raise {
  let out = StringBuilder()
  out.write_string(
    csv_line([
      "change", "key_json", "changed_columns_json", "before_locator_json", "after_locator_json",
      "before_values_json", "after_values_json",
    ]),
  )
  for item in changes {
    let values = [
      text(item, "change"),
      field(item, "key").stringify(),
      field(item, "changed_columns").stringify(),
    ]
    for key in ["locator", "values"] {
      for side in ["before", "after"] {
        values.push(get(get(item, side), key).stringify())
      }
    }
    out.write_string(csv_line(values))
  }
  out.to_string()
}

///|
fn compare_rows(
  old : Bundle,
  next : Bundle,
  raw : Bytes,
  csv : Bool,
) -> Output raise {
  let request = decode(raw)
  keys(
    request,
    ["before_database_sha256", "after_database_sha256", "table", "key_columns"],
    optional=["columns"],
  )
  let labels = names(request, "key_columns", 1)
  let a = snapshot(old, request, "before", labels)
  let b = snapshot(next, request, "after", labels)
  require(
    a.columns == b.columns,
    "stored columns differ; inspect schemas and choose an explicit shared columns projection",
  )
  let counts = {
    "before_rows": a.rows.length(),
    "after_rows": b.rows.length(),
    "added": 0,
    "removed": 0,
    "changed": 0,
    "unchanged": 0,
  }
  let changes : Array[Json] = []
  let mut size = 0
  for token in union_keys(a.rows, b.rows) {
    let left = a.rows.get(token).unwrap_or(null)
    let right = b.rows.get(token).unwrap_or(null)
    let kind = if left == null {
      "added"
    } else if right == null {
      "removed"
    } else if get(left, "values") == get(right, "values") {
      "unchanged"
    } else {
      "changed"
    }
    counts[kind] += 1
    if kind == "unchanged" {
      continue
    }
    let differing = if kind == "changed" {
      let av = fields(left, "values")
      let bv = fields(right, "values")
      let names = []
      for i, name in a.columns {
        if av[i] != bv[i] {
          names.push(name)
        }
      }
      names
    } else {
      a.columns
    }
    let entry : Json = {
      "change": kind,
      "key": @json.parse(token),
      "changed_columns": differing,
    }
    if left != null {
      obj(entry)["before"] = left
    }
    if right != null {
      obj(entry)["after"] = right
    }
    size += @utf8.encode(entry.stringify()).length()
    require(size <= MaxOutput, "comparison exceeds 16 MiB output bound")
    changes.push(entry)
  }
  let context : Json = {
    "schema": "moonfort.sqlite-comparison.v1",
    "operation": "compare",
    "sqlite_version": sqlite_version(),
    "before": a.info,
    "after": b.info,
    "comparison_selection": request,
    "selection_sha256": sha(raw),
    "selection_size_bytes": raw.length(),
    "key_columns": labels,
    "columns": a.columns,
    "counts": counts,
    "complete": true,
    "ordering": "Lexical order of compact JSON typed key arrays, not numeric or database collation order.",
    "matching": "Exact storage class and typed serialized value; no affinity, collation, tolerance or inferred key mapping. Row locators are for drillback only.",
    "meaning": "Complete bounded comparison of selected stored values in two supplied copies; not schema equivalence, authenticity, causal regression, execution, acceptance or promotion.",
  }
  let body = if csv {
    changes_csv(changes)
  } else {
    pretty(merge(context, { "changes": changes }))
  }
  { context, body, }
}
