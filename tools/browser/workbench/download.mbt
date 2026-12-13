///|
fn download(s : String, mime : String, name : String) -> Unit {
  let url = call(global("URL"), "createObjectURL", [blob(s, mime)])
  let link = node("a")
  set(link, "href", url)
  set(link, "download", name)
  append(prop(global("document"), "body"), link)
  invoke(link, "click", [])
  invoke(link, "remove", [])
  invoke(@js.globalThis, "setTimeout", [
    arg(() => invoke(global("URL"), "revokeObjectURL", [url])),
    arg(1000),
  ])
}

///|
fn scope(r : Json) -> String {
  guard get(r, "rows") is Array(rows) else {
    return "Open table, query, or member records to download them."
  }
  let n = rows.length().to_string()
  match field(r, "operation") {
    "rows" | "related" | "referencing" =>
      "Displayed page only: " +
      n +
      " rows at offset " +
      get(r, "offset").stringify() +
      ". Other pages are not included."
    "query" => "Complete displayed query result: " + n + " rows."
    _ => "Complete displayed member selection: " + n + " rows."
  }
}

///|
fn export_controls(r : Json) -> Unit {
  for id in ["downloadCsv", "downloadJson"] {
    disabled(id, !(get(r, "rows") is Array(_)))
  }
  content("downloadScope", scope(r))
}

///|
fn labels(r : Json) -> Array[Json] {
  array(
    if field(r, "operation") == "query" {
      r
    } else {
      get(r, "selection")
    },
    "columns",
  )
}

///|
fn csv_line(row : Array[String]) -> String {
  row.map(v => "\"" + v.replace_all(old="\"", new="\"\"") + "\"").join(",") +
  "\r\n"
}

///|
fn download_displayed(format : String) -> Unit {
  guard ui.current is Some(view) && get(view.result, "rows") is Array(rows) else {
    return
  }
  let r = view.result
  let query = field(r, "operation") == "query"
  let columns = labels(r)
  let name = "moonfort-displayed-records." + format
  if format == "csv" {
    let buf = StringBuilder()
    buf.write_string(csv_line(columns.map(str)))
    for row in rows {
      let values = if query { items(row) } else { array(row, "values") }
      buf.write_string(csv_line(values.map(v => field(v, "value"))))
    }
    download(buf.to_string(), "text/csv;charset=utf-8", name)
  } else {
    let snapshot : Map[String, Json] = {
      "format": "moonfort.displayed-records.v1",
      "scope": Json::string(scope(r)),
    }
    for
      k in [
        "operation", "database_sha256", "source", "selection", "locator", "offset",
        "has_more", "cell_label", "band_label",
      ] {
      if r is Object(o) && o.get(k) is Some(v) {
        snapshot[k] = v
      }
    }
    snapshot["columns"] = Json::array(columns)
    snapshot["rows"] = Json::array(rows)
    download(
      pretty(Json::object(snapshot)) + "\n",
      "application/json;charset=utf-8",
      name,
    )
  }
}
