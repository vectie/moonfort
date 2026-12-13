///|
fn option(select : Value, name : String, label? : String) -> Unit {
  let item = node("option", label=label.unwrap_or(name))
  set(item, "value", name)
  append(select, item)
}

///|
fn edited() -> Unit {
  ui.revision += 1
}

///|
fn columns() -> Array[String] {
  for t in ui.tables {
    if field(t, "name") == input("table") {
      return array(t, "columns")
        .filter(c => get(c, "generated") != true)
        .map(c => field(c, "name"))
    }
  }
  []
}

///|
fn table_changed() -> Unit {
  for id in ["filters", "order", "rowAxis", "columnAxis", "numericColumn"] {
    clear(el(id))
  }
  option(el("order"), "", label="Locator order")
  let names = columns()
  for name in names {
    for id in ["order", "rowAxis", "columnAxis", "numericColumn"] {
      option(el(id), name)
    }
  }
  if names.length() > 1 {
    set(el("columnAxis"), "value", names[1])
  }
  disabled("crosstab", names.length() < 2)
  disabled("histogram", names.is_empty())
}

///|
fn control(tag : String, label : String) -> Value {
  let v = node(tag)
  invoke(v, "setAttribute", [arg("aria-label"), arg(label)])
  v
}

///|
let kinds : Array[String] = ["text", "integer", "real", "blob", "null"]

///|
fn typed(
  parent : Value,
  numeric~ : Bool = false,
  initial~ : Json = null,
  change~ : () -> Unit = () => (),
) -> (Bool) -> Json {
  let wrap = node("span")
  set(wrap, "className", "typed")
  let kind = control("select", "Storage type")
  let box = control("input", "Exact value (BLOB uses base64)")
  for t in (if numeric { ["integer", "real"] } else { kinds }) {
    option(kind, t)
  }
  set(kind, "onchange", () => {
    set(box, "disabled", value(kind) == "null")
    change()
  })
  set(box, "oninput", change)
  if initial != null {
    set(kind, "value", field(initial, "type"))
    set(box, "value", field(initial, "value"))
    set(box, "disabled", value(kind) == "null")
  }
  append(wrap, kind)
  append(wrap, box)
  append(parent, wrap)
  fn(editor) {
    let t = value(kind)
    let v : Json = if t == "null" && !editor {
      null
    } else {
      Json::string(value(box))
    }
    { "type": t, "value": v }
  }
}

///|
fn remove_button(row : Value, change~ : () -> Unit = () => ()) -> Unit {
  let b = node("button", label="Remove")
  set(b, "onclick", () => {
    invoke(row, "remove", [])
    change()
  })
  append(row, b)
}

///|
fn recipes(id : String, editor~ : Bool = false) -> Array[Json] {
  children(el(id)).map(row => {
    let recipe : (Bool) -> Json = prop(row, "recipe").cast()
    recipe(editor)
  })
}

///|
fn parameter(initial : Json) -> Value {
  let row = node("div")
  set(row, "recipe", typed(row, initial~, change=edited))
  remove_button(row, change=edited)
  row
}

///|
fn add_boundary() -> Unit {
  let row = node("div")
  set(row, "recipe", typed(row, numeric=true))
  remove_button(row)
  append(el("boundaries"), row)
}

///|
fn add_filter() -> Unit {
  let row = node("div")
  let column = control("select", "Filter column")
  let op = control("select", "Operator")
  for name in columns() {
    option(column, name)
  }
  for
    name in [
      "eq", "gt", "gte", "lt", "lte", "between", "contains", "starts_with",
    ] {
    option(op, name)
  }
  append(row, column)
  append(row, op)
  let lower = typed(row)
  let wrap = node("span", label=" Upper (between only): ")
  let upper = typed(wrap)
  append(row, wrap)
  set(row, "recipe", fn(_ : Bool) -> Json {
    let base : Json = {
      "column": value(column),
      "op": value(op),
      "value": lower(false),
    }
    if value(op) == "between" {
      merge(base, { "upper": upper(false) })
    } else {
      base
    }
  })
  remove_button(row)
  append(el("filters"), row)
}
