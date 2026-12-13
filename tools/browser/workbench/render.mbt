///|
fn label(v : Json) -> String {
  let kind = field(v, "type")
  kind + ": " + (if kind == "null" { "NULL" } else { field(v, "value") })
}

///|
fn cell(row : Value, tag : String, s : String) -> Unit {
  append(row, node(tag, label=s))
}

///|
fn member_button(
  row : Value,
  result : Json,
  count : Json,
  rows : Array[Json],
  name : String,
  band : Bool,
) -> Unit {
  let td = node("td")
  let button = node("button", label=count.stringify())
  set(button, "onclick", () => {
    guard ui.current is Some(view) else { return }
    ui.generation += 1
    ui.load += 1
    remember()
    let meta : Json = if band {
      { "operation": "histogram-members", "band_label": name }
    } else {
      { "operation": "crosstab-members", "cell_label": name }
    }
    let detail = merge(merge(result, meta), {
      "selection": merge(get(result, "selection"), {
        "columns": get(result, "columns"),
      }),
      "rows": rows,
      "offset": 0,
      "has_more": false,
    })
    ui.current = Some({ request: view.request, result: detail, })
    render(detail)
  })
  append(td, button)
  append(row, td)
}

///|
fn histogram(table : Value, r : Json) -> Unit {
  let selection = get(r, "selection")
  let header = node("tr")
  cell(header, "th", field(selection, "column") + " range")
  cell(header, "th", "Count")
  append(table, header)
  fn group(name : String, g : Json) -> Unit {
    let row = node("tr")
    cell(row, "th", name)
    member_button(row, r, get(g, "count"), array(g, "rows"), name, true)
    append(table, row)
  }
  let mut numeric = 0
  for band in array(r, "bands") {
    let lower = get(band, "lower_inclusive")
    let upper = get(band, "upper_exclusive")
    let name = if lower == null {
      "Below " + label(upper)
    } else {
      "At least " +
      label(lower) +
      (if upper == null { "" } else { " and below " + label(upper) })
    }
    group(name, band)
    numeric += number(get(band, "count"))
  }
  for k in ["null", "text", "blob"] {
    group("Excluded " + k, get(get(r, "excluded"), k))
  }
  let total = number(get(r, "selected_row_count"))
  let footer = node("tr")
  cell(footer, "th", "Total matching rows")
  cell(footer, "td", total.to_string())
  append(table, footer)
  content(
    "status",
    field(selection, "table") +
    " · Numeric bands · \{total} matching rows · \{numeric} numeric · \{total-numeric} excluded",
  )
}

///|
fn crosstab(table : Value, r : Json) -> Unit {
  let selection = get(r, "selection")
  let head = node("tr")
  cell(
    head,
    "th",
    field(selection, "row_column") + " / " + field(selection, "column_column"),
  )
  let columns = array(r, "column_keys")
  for key in columns {
    cell(head, "th", label(key))
  }
  cell(head, "th", "Total")
  append(table, head)
  let by_position : Map[(Int32, Int32), Array[Json]] = Map([])
  for group in array(r, "cells") {
    by_position[(
      number(get(group, "row_index")),
      number(get(group, "column_index")),
    )] = array(group, "rows")
  }
  for i, key in array(r, "row_keys") {
    let row = node("tr")
    cell(row, "th", label(key))
    let counts = items(array(r, "counts")[i])
    for j, column in columns {
      member_button(
        row,
        r,
        counts[j],
        by_position.get((i, j)).unwrap_or([]),
        label(key) + " × " + label(column),
        false,
      )
    }
    cell(row, "td", array(r, "row_totals")[i].stringify())
    append(table, row)
  }
  let footer = node("tr")
  cell(footer, "th", "Total")
  for n in array(r, "column_totals") {
    cell(footer, "td", n.stringify())
  }
  let total = get(r, "selected_row_count").stringify()
  cell(footer, "td", total)
  append(table, footer)
  content(
    "status",
    field(selection, "table") +
    " · Crosstab · " +
    total +
    " matching rows · exact typed categories",
  )
}

///|
fn relations(tr : Value, row : Json, table : String) -> Unit {
  let td = node("td")
  for meta in ui.tables {
    if field(meta, "name") != table {
      continue
    }
    for
      (incoming, key) in [
        (false, "foreign_keys"),
        (true, "incoming_foreign_keys"),
      ] {
      for fk in array(meta, key) {
        let title = if incoming {
          "From " + field(fk, "child_table")
        } else {
          "To " + field(fk, "referenced_table")
        }
        let b = node(
          "button",
          label=title + " [FK " + get(fk, "id").stringify() + "]",
        )
        on_async(b, "onclick", () => {
          guard ui.current is Some(view) else { return }
          let base : Json = {
            "database_sha256": get(ui.binding, "database_sha256"),
            "table": table,
            "locator": get(row, "locator"),
            "foreign_key": get(fk, "id"),
          }
          let request = if incoming {
            merge(base, { "child_table": get(fk, "child_table") })
          } else {
            base
          }
          navigate({
            "operation": if incoming {
              "referencing"
            } else {
              "related"
            },
            "selection": request,
            "offset": 0,
            "limit": get(view.request, "limit"),
          })
        })
        append(td, b)
      }
    }
  }
  append(tr, td)
}

///|
fn render(r : Json) -> Unit {
  export_controls(r)
  content("source", pretty(get(r, "source")))
  clear(el("results"))
  let table = node("table")
  append(el("results"), table)
  disabled("back", ui.stack.is_empty())
  disabled("previous", true)
  disabled("next", true)
  let op = field(r, "operation")
  if op == "histogram" {
    return histogram(table, r)
  }
  if op == "crosstab" {
    return crosstab(table, r)
  }
  let query = op == "query"
  let members = op == "histogram-members" || op == "crosstab-members"
  let head = node("tr")
  for col in labels(r) {
    cell(head, "th", str(col))
  }
  if !query && !members {
    cell(head, "th", "Declared references (not integrity certification)")
  }
  append(table, head)
  let name = field(get(r, "selection"), "table")
  let rows = array(r, "rows")
  for row in rows {
    let tr = node("tr")
    for v in (if query { items(row) } else { array(row, "values") }) {
      cell(tr, "td", label(v))
    }
    if !query && !members {
      relations(tr, row, name)
    }
    append(table, tr)
  }
  let n = rows.length()
  let status = if members {
    let item = if op == "histogram-members" {
      "Band " + field(r, "band_label")
    } else {
      "Cell " + field(r, "cell_label")
    }
    name + " · " + item + " · \{n} exact member rows"
  } else if query {
    "Query · \{n} rows"
  } else {
    let offset = number(get(r, "offset"))
    disabled("previous", offset == 0)
    disabled("next", get(r, "has_more") != true)
    let reference = field(r, "reference_status")
    name +
    " · \{n} rows · offset \{offset}" +
    (if reference == "" { "" } else { " · " + reference })
  }
  content("status", status)
}
