///|
const SheetSize = 262144

///|
fn blob(s : String, mime : String) -> Value {
  let data : FixedArray[Value] = [arg(s)]
  global("Blob").new([arg(data), json({ "type": mime })])
}

///|
fn byte_size(s : String) -> Int32 {
  prop(blob(s, ""), "size").cast()
}

///|
fn check_sheet(j : Json) -> Unit raise {
  require(ui.source != null, "Pinned source is not ready")
  guard j
    is {
      "format": "moonfort.sql-worksheet.v1",
      "database_sha256": hash,
      "source": source,
      "sql": sql,
      "parameters": params,
      "max_rows": bound,
      ..
    } &&
    j is Object(o) &&
    o.length() == 6 else {
    fail("Unsupported worksheet format or fields")
  }
  require(
    hash == get(ui.binding, "database_sha256"),
    "Worksheet database fingerprint does not match this pinned copy",
  )
  require(
    source == ui.source,
    "Worksheet source identity does not match this retained bundle and artifact",
  )
  require(
    sql is String(s) && !s.contains("\r") && byte_size(s) <= 65536,
    "Worksheet SQL must be LF editor text within 64 KiB",
  )
  require(
    params is Array(entries) && entries.length() <= 128,
    "Worksheet requires at most 128 typed parameter editors",
  )
  for p in items(params) {
    require(
      p is Object(fields) &&
      fields.length() == 2 &&
      kinds.contains(field(p, "type")) &&
      get(p, "value") is String(v) &&
      !v.contains("\n") &&
      !v.contains("\r"),
      "Worksheet parameters require a storage type and exact editor text",
    )
  }
  let compact : String = call(global("JSON"), "stringify", [json(params)]).cast()
  require(
    byte_size(compact) <= 65536,
    "Worksheet parameter editors exceed 64 KiB",
  )
  let s = str(bound)
  let re : Value = global("RegExp").new([
    arg("^-?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:[eE][+-]?\\d+)?$"),
  ])
  let n : Double = call(@js.globalThis, "Number", [arg(s)]).cast()
  require(
    bound is String(_) &&
    s.length() <= 32 &&
    (s == "" || (call(re, "test", [arg(s)]).cast() && n.is_finite())),
    "Worksheet row bound must be numeric editor text within 32 characters, or empty",
  )
}

///|
fn save() -> Unit {
  try {
    let draft : Json = {
      "format": "moonfort.sql-worksheet.v1",
      "database_sha256": get(ui.binding, "database_sha256"),
      "source": ui.source,
      "sql": input("sql"),
      "parameters": recipes("parameters", editor=true),
      "max_rows": input("maxRows"),
    }
    check_sheet(draft)
    let s = pretty(draft) + "\n"
    require(byte_size(s) <= SheetSize, "Worksheet exceeds 256 KiB")
    download(s, "application/json;charset=utf-8", "moonfort-sql-worksheet.json")
    content(
      "worksheetStatus", "Worksheet downloaded. SQL and parameter text may be private; keep this file local.",
    )
  } catch {
    e => content("worksheetStatus", "Worksheet save refused: " + message(e))
  }
}

///|
async fn open_sheet() -> Unit {
  ui.load += 1
  let ticket = ui.load
  let revision = ui.revision
  let file : Value = prop(el("openWorksheet"), "files").get_with_index(0)
  set(el("openWorksheet"), "value", "")
  if absent(file) {
    content("worksheetStatus", "No worksheet selected. Editor unchanged.")
    return
  }
  content("worksheetStatus", "Reading worksheet locally…")
  try {
    let size : Double = prop(file, "size").cast()
    require(size <= 262144.0, "Worksheet exceeds 256 KiB")
    let bytes = wait(call(file, "arrayBuffer", []))
    if ticket != ui.load {
      return
    }
    let length : Double = prop(bytes, "byteLength").cast()
    require(length <= 262144.0, "Worksheet exceeds 256 KiB")
    let decoder : Value = global("TextDecoder").new([
      arg("utf-8"),
      json({ "fatal": true }),
    ])
    let raw : Value = @js.Error_::wrap(() => call(decoder, "decode", [bytes]))
    let draft = @json.parse(text(raw))
    check_sheet(draft)
    require(
      revision == ui.revision,
      "Editor changed while the file was loading; choose the worksheet again to replace it",
    )
    let rows = array(draft, "parameters").map(parameter)
    set(el("sql"), "value", field(draft, "sql"))
    set(el("maxRows"), "value", field(draft, "max_rows"))
    clear(el("parameters"))
    for row in rows {
      append(el("parameters"), row)
    }
    edited()
    ui.generation += 1
    ui.current = None
    ui.stack.clear()
    clear(el("results"))
    export_controls(null)
    for id in ["back", "previous", "next"] {
      disabled(id, true)
    }
    content("status", "Worksheet reopened. No query has run.")
    content(
      "worksheetStatus", "Review or edit the restored SQL and parameters, then press Run read-only query.",
    )
  } catch {
    e =>
      if ticket == ui.load {
        content(
          "worksheetStatus",
          "Worksheet open refused: " + message(e) + ". Editor unchanged.",
        )
      }
  }
}
