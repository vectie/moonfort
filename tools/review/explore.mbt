///|
fn explore(
  db : Database,
  op : String,
  request : Json,
  hash : String,
) -> Json raise {
  let is_histogram = op == "histogram"
  let required = if is_histogram {
    ["column", "boundaries"]
  } else {
    ["row_column", "column_column"]
  }
  keys(request, ["database_sha256", "table"] + required, optional=["where"])
  require(
    text(request, "database_sha256") == hash,
    "database fingerprint differs",
  )
  let selection = selected(
    {
      "table": field(request, "table"),
      "where": get(request, "where", default=[]),
    },
    db.inventory(),
  )
  let info : Json = {
    "selection": request,
    "columns": selection.columns,
    "locator": selection.identity(),
    "complete_selection_scanned": true,
  }
  let details = if is_histogram {
    histogram(db, selection, request)
  } else {
    crosstab(db, selection, request)
  }
  merge(info, details)
}

///|
fn histogram(
  db : Database,
  selection : Selection,
  request : Json,
) -> Json raise {
  let edges = fields(request, "boundaries")
  require(
    edges.length() >= 1 && edges.length() <= 32,
    "supply 1..32 numeric boundaries",
  )
  let numbers = edges.map(e => scaled(parameter(e)))
  for i in 1..<numbers.length() {
    require(
      numbers[i - 1] < numbers[i],
      "boundaries must be strictly increasing",
    )
  }
  guard selection.columns.search(text(request, "column")) is Some(pos) else {
    refuse("column must be a stored column")
  }
  let groups : Array[Array[Json]] = Array::makei(edges.length() + 1, _ => [])
  let excluded : Map[String, Array[Json]] = {
    "null": [],
    "text": [],
    "blob": [],
  }
  let total = selection.complete(db, (row, values) => {
    let cells = fields(row, "values")
    let value = cells[pos]
    let kind = text(value, "type")
    let group = if excluded.get(kind) is Some(g) {
      g
    } else {
      let n = scaled(values[pos])
      let mut index = 0
      while index < numbers.length() && n >= numbers[index] {
        index += 1
      }
      groups[index]
    }
    group.push({
      "locator": field(row, "locator"),
      "value": value,
      "values": cells,
    })
  })
  let bands : Array[Json] = []
  for index, rows in groups {
    bands.push({
      "index": index,
      "lower_inclusive": edges.get(index - 1).unwrap_or(null),
      "upper_exclusive": edges.get(index).unwrap_or(null),
      "count": rows.length(),
      "rows": rows,
    })
  }
  let omitted : Map[String, Json] = Map([])
  for name, rows in excluded {
    omitted[name] = { "count": rows.length(), "rows": rows }
  }
  { "selected_row_count": total, "bands": bands, "excluded": omitted }
}

///|
fn crosstab(db : Database, selection : Selection, request : Json) -> Json raise {
  guard selection.columns.search(text(request, "row_column")) is Some(ri) &&
    selection.columns.search(text(request, "column_column")) is Some(ci) &&
    ri != ci else {
    refuse("choose two distinct stored columns")
  }
  let row_keys = Map([])
  let col_keys = Map([])
  let members : Map[(String, String), Array[Json]] = Map([])
  let total = selection.complete(db, (row, _) => {
    let values = fields(row, "values")
    let r = values[ri].stringify()
    let c = values[ci].stringify()
    row_keys[r] = values[ri]
    col_keys[c] = values[ci]
    require(
      row_keys.length() <= 64 && col_keys.length() <= 64,
      "crosstab supports at most 64 exact categories per axis",
    )
    if !members.contains((r, c)) {
      members[(r, c)] = []
    }
    members[(r, c)].push(row)
  })
  let rows = row_keys.keys().to_array()
  rows.mut_view().sort_by(lex)
  let cols = col_keys.keys().to_array()
  cols.mut_view().sort_by(lex)
  let counts = Array::makei(rows.length(), _ => Array::make(cols.length(), 0))
  let row_totals = Array::make(rows.length(), 0)
  let col_totals = Array::make(cols.length(), 0)
  let cells : Array[Json] = []
  for i, r in rows {
    for j, c in cols {
      if members.get((r, c)) is Some(items) {
        counts[i][j] = items.length()
        row_totals[i] += items.length()
        col_totals[j] += items.length()
        cells.push({ "row_index": i, "column_index": j, "rows": items })
      }
    }
  }
  {
    "row_keys": rows.map(r => row_keys[r]),
    "column_keys": cols.map(c => col_keys[c]),
    "counts": counts,
    "row_totals": row_totals,
    "column_totals": col_totals,
    "selected_row_count": total,
    "cells": cells,
  }
}

///|
fn explore_output(
  db : Database,
  source : Bundle,
  op : String,
  raw : Bytes,
) -> Output raise {
  let details = explore(db, op, decode(raw), sha(source.data))
  let common : Json = {
    "schema": "moonfort.sqlite-" + op + ".v1",
    "operation": op,
    "source": source.source,
    "selection_sha256": sha(raw),
  }
  let context = if op == "histogram" {
    merge(common, {
      "meaning": "Read-only retained-copy exploration, not execution or approval.",
      "numeric_semantics": "Exact rational comparison of stored integers and IEEE binary reals. Lower bounds inclusive, upper bounds exclusive; tails unbounded. Text, NULL and BLOB never coerced.",
      "limits": "Complete selection up to 10000 rows and 16 MiB projection; exceeding a bound refuses the whole result.",
    })
  } else {
    merge(common, {
      "meaning": "Read-only exploration of a retained copy, not execution or approval.",
      "matching": "Exact typed category values; NULL, text, BLOB, integer and real remain distinct. Axes ordered by compact typed JSON. All zero intersections included in counts.",
      "limits": "At most 64 categories per axis, 10000 rows and 16 MiB projection/output; exceeding a bound refuses the result.",
    })
  }
  { context, body: pretty(merge(context, details)), }
}
