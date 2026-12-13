///|
struct Group {
  key : Json
  locators : Array[Json]
  measures : Array[Measure]
}

///|
fn group_key(row : Json, positions : Array[Int32]) -> Json raise {
  let values = fields(row, "values")
  Json::array(positions.map(i => values[i]))
}

///|
fn summary_csv(groups : Array[Json]) -> String {
  let out = StringBuilder()
  out.write_string(
    csv_line(["key_json", "row_count", "measures_json", "locators_json"]),
  )
  for g in groups {
    out.write_string(
      csv_line(
        ["key", "row_count", "measures", "locators"].map(k => {
          get(g, k).stringify()
        }),
      ),
    )
  }
  out.to_string()
}

///|
fn summarize(
  db : Database,
  tables : Array[Table],
  source : Bundle,
  raw : Bytes,
  op : String,
  args : Args,
  offset : Int32,
  limit : Int32,
) -> Output raise {
  let request = decode(raw)
  keys(
    request,
    ["database_sha256", "table", "group_by", "measures"],
    msg="summary requires database_sha256, table, group_by, measures and optional where",
    optional=["where"],
  )
  require(
    text(request, "database_sha256") == sha(source.data),
    "database fingerprint does not match retained artifact",
  )
  let group_by = names(request, "group_by", 0)
  let labels = names(request, "measures", 0)
  let cols = group_by.copy()
  for name in labels {
    if !cols.contains(name) {
      cols.push(name)
    }
  }
  let recipe : Json = {
    "table": text(request, "table"),
    "where": get(request, "where", default=[]),
  }
  if !cols.is_empty() {
    obj(recipe)["columns"] = ToJson::to_json(cols)
  }
  let initial = selected(recipe, tables)
  let selection = if op == "group-rows" {
    obj(recipe).remove("columns")
    selected(recipe, tables)
  } else if cols.is_empty() {
    Selection::{ ..initial, columns: [initial.columns[0]], }
  } else {
    initial
  }
  let positions = locations(selection.columns, group_by)
  let context : Json = {
    "schema": "moonfort.sqlite-summary.v1",
    "operation": op,
    "source": source.source,
    "sqlite_version": sqlite_version(),
    "selection_sha256": sha(raw),
    "selection_size_bytes": raw.length(),
    "matching": "Exact typed serialized group values; no affinity, collation or numeric coercion. Filters use the existing typed BINARY row-selection semantics.",
    "numeric_semantics": "Only integer and finite real storage classes contribute. Sum and mean are exact rational values of stored integers/IEEE binary reals; decimal_approximation is rounded to 17 significant digits. NULL, text and BLOB counts are explicit.",
    "meaning": "Bounded exploration of a supplied retained copy; not authenticity, producer completeness, live state, execution, acceptance or promotion.",
    "summary_selection": request,
    "selection": selection.recipe(),
    "locator": selection.identity(),
    "group_by": group_by,
    "measure_columns": labels,
  }
  if op == "group-rows" {
    let key_raw = read(args.need("--group"), MaxSelection)
    let key = decode(key_raw)
    require(
      array(key).length() == positions.length(),
      "group key requires one typed cell per group_by column",
    )
    for cell in array(key) {
      require(
        parameter(cell).cell() == cell,
        "group key must use the exact canonical typed cells from summary output",
      )
    }
    let rows = []
    let mut total = 0
    let scanned = selection.complete(db, (row, _) => {
      if group_key(row, positions) == key {
        if offset <= total && total < offset + limit {
          rows.push(row)
        }
        total += 1
      }
    })
    let page : Page = { rows, more: offset + rows.length() < total, }
    let meta = merge(context, {
      "group_key": key,
      "group_key_sha256": sha(key_raw),
      "group_key_size_bytes": key_raw.length(),
      "selected_row_count": scanned,
      "total_group_rows": total,
      "row_count": rows.length(),
      "complete_selection_scanned": true,
      "ordering": "Unique source locator in BINARY ascending order.",
    })
    let info = merge(meta, page.position(offset, limit))
    let body = if args.csv() {
      rows_csv(selection.columns, rows)
    } else {
      pretty(merge(info, { "rows": rows }))
    }
    return { context: info, body, }
  }
  let measures = locations(selection.columns, labels)
  let groups : Map[String, Group] = Map([])
  let count = selection.complete(db, (row, values) => {
    let key = group_key(row, positions)
    let token = key.stringify()
    if !groups.contains(token) {
      groups[token] = {
        key,
        locators: [],
        measures: measures.map(_ => measure()),
      }
    }
    let group = groups[token]
    let locator = field(row, "locator")
    group.locators.push(locator)
    let cells = fields(row, "values")
    for i, pos in measures {
      group.measures[i].add(values[pos], cells[pos], locator)
    }
  })
  let tokens = groups.keys().to_array()
  tokens
  .mut_view()
  .sort_by((a, b) => {
    let c = groups[b].locators.length().compare(groups[a].locators.length())
    if c != 0 {
      c
    } else {
      lex(a, b)
    }
  })
  let result : Array[Json] = []
  let mut size = 0
  for token in tokens {
    let group = groups[token]
    let summary = Map([])
    for i, name in labels {
      summary[name] = group.measures[i].json()
    }
    let item : Json = {
      "key": group.key,
      "row_count": group.locators.length(),
      "locators": group.locators,
      "measures": summary,
    }
    size += @utf8.encode(item.stringify()).length()
    require(size <= MaxOutput, "summary exceeds 16 MiB output bound")
    result.push(item)
  }
  let info = merge(context, {
    "selected_row_count": count,
    "group_count": result.length(),
    "complete": true,
    "ordering": "Descending row count, then lexical compact JSON typed key array; source locators in BINARY ascending order.",
  })
  let body = if args.csv() {
    summary_csv(result)
  } else {
    pretty(merge(info, { "groups": result }))
  }
  { context: info, body, }
}
