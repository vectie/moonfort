///|
using @js {type Value}

///|
using @dom {
  arg,
  prop,
  global,
  call,
  invoke,
  set,
  absent,
  text,
  el,
  content,
  node,
  value,
  input,
  append,
  clear,
  child,
  children,
  get,
  str,
  field,
  number,
  items,
  array,
  merge,
  require,
  message,
  wait,
  task,
  on_async,
  disabled,
  json,
  pretty,
}

///|
struct View {
  request : Json
  result : Json
}

///|
struct State {
  token : String
  mut binding : Json
  mut source : Json
  mut tables : Array[Json]
  mut current : View?
  stack : Array[View]
  mut generation : Int32
  mut load : Int32
  mut revision : Int32
}

///|
let ui : State = {
  token: text(call(prop(global("location"), "hash"), "slice", [arg(1)])),
  binding: null,
  source: null,
  tables: [],
  current: None,
  stack: [],
  generation: 0,
  load: 0,
  revision: 0,
}

///|
async fn api(request : Json) -> Json {
  let options = json({
    "method": "POST",
    "headers": {
      "Content-Type": "application/json",
      "X-Review-Token": ui.token,
    },
    "body": merge(ui.binding, request).stringify(),
  })
  let response = wait(call(@js.globalThis, "fetch", [arg("/api"), options]))
  let result = wait(call(response, "json", [])).to_json()
  require(prop(response, "ok").cast(), field(result, "error"))
  result
}

///|
fn pinned(result : Json) -> Bool {
  get(result, "session") == get(ui.binding, "session") &&
  get(result, "database_sha256") == get(ui.binding, "database_sha256")
}

///|
fn remember() -> Unit {
  if ui.current is Some(page) {
    ui.stack.push(page)
  }
}

///|
async fn navigate(request : Json) -> Unit {
  ui.load += 1
  ui.generation += 1
  let ticket = ui.generation
  content("status", "Reading pinned copy…")
  try {
    let result = api(request)
    if ticket != ui.generation {
      return
    }
    require(pinned(result), "Stale response refused")
    remember()
    ui.current = Some({ request, result, })
    render(result)
  } catch {
    e =>
      if ticket == ui.generation {
        content("status", "Review refused: " + message(e))
      }
  }
}

///|
fn number_input(id : String) -> Json {
  let n : Double = call(@js.globalThis, "Number", [arg(input(id))]).cast()
  if n.is_finite() {
    Json::number(n)
  } else {
    null
  }
}

///|
async fn browse() -> Unit {
  let selection : Json = {
    "table": input("table"),
    "where": recipes("filters"),
  }
  let selection = if input("order") == "" {
    selection
  } else {
    merge(selection, {
      "order_by": [
        { "column": input("order"), "direction": input("direction") },
      ],
    })
  }
  navigate({
    "operation": "rows",
    "selection": selection,
    "offset": 0,
    "limit": number_input("limit"),
  })
}

///|
async fn explore(op : String) -> Unit {
  let extra : Json = if op == "crosstab" {
    { "row_column": input("rowAxis"), "column_column": input("columnAxis") }
  } else {
    { "column": input("numericColumn"), "boundaries": recipes("boundaries") }
  }
  navigate({
    "operation": op,
    "selection": merge(
      {
        "database_sha256": get(ui.binding, "database_sha256"),
        "table": input("table"),
        "where": recipes("filters"),
      },
      extra,
    ),
  })
}

///|
async fn page(next : Bool) -> Unit {
  guard ui.current is Some(view) else { return }
  let offset = if next {
    number(get(view.result, "next_offset"))
  } else {
    (number(get(view.result, "offset")) - number(get(view.request, "limit"))).max(
      0,
    )
  }
  navigate(merge(view.request, { "offset": offset }))
}

///|
async fn start() -> Unit {
  try {
    ui.binding = api({ "operation": "bootstrap" })
    let schema = api({ "operation": "schema" })
    require(pinned(schema), "Stale schema refused")
    ui.tables = array(schema, "objects")
    let source = get(schema, "source")
    ui.source = {
      "bundle_sha256": get(source, "bundle_sha256"),
      "manifest_sha256": get(source, "manifest_sha256"),
      "artifact_path": get(get(source, "source_file"), "relative_path"),
    }
    disabled("saveWorksheet", false)
    disabled("openWorksheet", false)
    for t in ui.tables {
      if get(t, "row_selection_supported") == true {
        option(el("table"), field(t, "name"))
      }
    }
    content("source", pretty(source))
    table_changed()
    let mapping = get(source, "csv_import")
    if mapping != null {
      set(el("csvImport"), "hidden", false)
      content("csvMapping", pretty(mapping))
      set(el("sql"), "value", "SELECT * FROM csv_data ORDER BY rowid")
    }
    add_boundary()
    set(child(child(child(el("boundaries"), 0), 0), 1), "value", "0")
    content("status", "Pinned copy ready. Choose a table.")
  } catch {
    e => content("status", "Review refused: " + message(e))
  }
}

///|
fn main {
  invoke(global("history"), "replaceState", [json(null), arg(""), arg("/")])
  set(el("addFilter"), "onclick", add_filter)
  set(el("addParameter"), "onclick", () => {
    append(el("parameters"), parameter(null))
    edited()
  })
  set(el("table"), "onchange", table_changed)
  set(el("saveWorksheet"), "onclick", save)
  on_async(el("openWorksheet"), "onchange", open_sheet)
  set(el("openWorksheet"), "onclick", () => ui.load += 1)
  set(el("openWorksheet"), "oncancel", () => {
    ui.load += 1
    content(
      "worksheetStatus", "Worksheet selection cancelled. Editor unchanged.",
    )
  })
  for id in ["sql", "maxRows"] {
    set(el(id), "oninput", edited)
  }
  set(el("addBoundary"), "onclick", add_boundary)
  set(el("downloadCsv"), "onclick", () => download_displayed("csv"))
  set(el("downloadJson"), "onclick", () => download_displayed("json"))
  on_async(el("browse"), "onclick", browse)
  on_async(el("crosstab"), "onclick", () => explore("crosstab"))
  on_async(el("histogram"), "onclick", () => explore("histogram"))
  set(el("back"), "onclick", () => {
    ui.generation += 1
    ui.load += 1
    if ui.stack.pop() is Some(v) {
      ui.current = Some(v)
      render(v.result)
    }
  })
  on_async(el("next"), "onclick", () => page(true))
  on_async(el("previous"), "onclick", () => page(false))
  on_async(el("query"), "onclick", () => {
    navigate({
      "operation": "query",
      "sql": input("sql"),
      "parameters": recipes("parameters"),
      "max_rows": number_input("maxRows"),
    })
  })
  set(@js.globalThis, "ready", task(start))
}
