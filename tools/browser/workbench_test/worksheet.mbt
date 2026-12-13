///|
fn parameter(b : Browser, i : Int32) -> Value {
  child(child(b.el("parameters"), i), 0)
}

///|
fn editor(b : Browser) -> Json {
  let fields : Array[Json] = children(b.el("parameters")).map(row => {
    let pair = child(row, 0)
    {
      "type": value(child(pair, 0)),
      "value": value(child(pair, 1)),
      "disabled": Json::boolean(prop(child(pair, 1), "disabled").cast()),
    }
  })
  {
    "parameters": fields,
    "sql": value(b.el("sql")),
    "bound": value(b.el("maxRows")),
  }
}

///|
fn start_open(b : Browser, file : Value) -> Value {
  let files : FixedArray[Value] = [file]
  set(b.el("openWorksheet"), "files", files)
  b.start("openWorksheet", event="onchange")
}

///|
async fn open(b : Browser, s : String) -> Unit {
  ignore(wait(start_open(b, blob(s))))
  assert_eq(value(b.el("openWorksheet")), "")
}

///|
async fn save(b : Browser) -> String {
  b.download("saveWorksheet", "moonfort-sql-worksheet.json")
}

///|
fn task_file(size : Int32, read : () -> Value) -> Value {
  let file = obj()
  set(file, "size", size)
  set(file, "arrayBuffer", read)
  file
}

///|
async fn malformed(s : Session, draft : Json) -> Unit {
  let b = s.ui
  let before = editor(b)
  let results = snapshot(b)
  let calls = s.requests.length()
  let source = get(draft, "source")
  let zeros = "0".repeat(64)
  let list : Array[Json] = [null, [], Json::object(Map([]))]
  let parameter : Json = { "type": "text", "value": "" }
  let changes : Array[Json] = [
    { "format": "other" },
    { "session": "old" },
    { "rows": [] },
    { "database_sha256": zeros },
    { "source": merge(source, { "artifact_path": "other.sqlite" }) },
    { "source": merge(source, { "bundle_sha256": zeros }) },
    { "source": merge(source, { "manifest_sha256": zeros }) },
    { "source": merge(source, { "token": "unused" }) },
    { "sql": 9 },
    { "sql": "é".repeat(32769) },
    { "sql": "SELECT 1\r\n" },
    { "parameters": Json::object(Map([])) },
    { "parameters": Array::make(129, parameter) },
    { "parameters": [{ "type": "integer", "value": 9007199254740992 }] },
    { "parameters": [{ "type": "null", "value": null }] },
    { "parameters": [{ "type": "unknown", "value": "1" }] },
    { "parameters": [{ "type": "text", "value": "x", "extra": 1 }] },
    { "parameters": [{ "type": "text", "value": "line\nbreak" }] },
    { "parameters": [{ "type": "text", "value": "é".repeat(32769) }] },
    { "max_rows": 10 },
    { "max_rows": "foo" },
    { "max_rows": "9".repeat(33) },
  ]
  let files = (list + changes.map(c => merge(draft, c))).map(j => {
    blob(j.stringify())
  })
  files.push(blob("{"))
  let data : Value = global("Uint8Array").new([json([195, 40])])
  let parts : FixedArray[Value] = [data]
  files.push(global("Blob").new([arg(parts)]))
  files.push(task_file(262145, () => abort("Oversized file read")))
  files.push(task_file(1, () => @harness.rejected("unavailable")))
  for file in files {
    ignore(wait(start_open(b, file)))
    b.require_text("worksheetStatus", "refused")
    assert_eq(editor(b), before)
    assert_eq(snapshot(b), results)
    assert_eq(s.requests.length(), calls)
  }
  set(b.el("openWorksheet"), "files", json([]))
  b.click("openWorksheet", event="onchange")
  b.click("openWorksheet", event="oncancel")
  assert_eq(editor(b), before)
  assert_eq(snapshot(b), results)
}

///|
async fn worksheet() -> Unit {
  let first = boot(0)
  let sql = " SELECT id, ?, ?, ?, ?, ?, ? FROM parents WHERE id = ?\n"
  let parameters : Array[Json] = [
    { "type": "text", "value": "café 世界 <script>alert(1)</script>" },
    { "type": "integer", "value": "-9223372036854775808" },
    { "type": "real", "value": "1.2500e+0" },
    { "type": "blob", "value": "AP8=" },
    { "type": "null", "value": "hidden draft text" },
    { "type": "text", "value": "" },
    { "type": "integer", "value": "9007199254740993" },
  ]
  first.ui.input("sql", sql)
  first.ui.input("maxRows", "0010")
  for i, p in parameters {
    first.ui.click("addParameter")
    let pair = parameter(first.ui, i)
    set(child(pair, 0), "value", field(p, "type"))
    fire(child(pair, 0), event="onchange")
    set(child(pair, 1), "value", field(p, "value"))
  }
  let raw = save(first.ui)
  let j = @json.parse(raw)
  assert_true(
    j is Object(o) &&
    o.length() == 6 &&
    get(j, "source") is Object(src) &&
    src.length() == 3,
  )
  assert_eq(get(j, "parameters"), Json::array(parameters))
  assert_eq(field(j, "sql"), sql)
  assert_eq(field(j, "max_rows"), "0010")
  assert_true(first.requests.every(r => field(r, "operation") != "query"))
  assert_true(
    !raw.contains(argv(3)) && !raw.contains(field(first.requests[1], "session")),
  )
  let fresh = boot(1)
  let b = fresh.ui
  assert_true(
    get(first.requests[1], "session") != get(fresh.requests[1], "session"),
  )
  let calls = fresh.requests.length()
  open(b, raw)
  assert_eq(editor(b), editor(first.ui))
  assert_eq(fresh.requests.length(), calls)
  assert_true(
    snapshot(b).is_empty() && b.disabled("downloadJson") && b.disabled("back"),
  )
  b.require_text("status", "Worksheet reopened. No query has run.")
  assert_eq(save(b), raw)
  let pair = parameter(b, 4)
  for name in ["text", "null"] {
    set(child(pair, 0), "value", name)
    fire(child(pair, 0), event="onchange")
    assert_eq(prop(child(pair, 1), "disabled").cast(), name == "null")
    assert_eq(value(child(pair, 1)), "hidden draft text")
  }
  b.click("query")
  assert_eq(snapshot(b)[1], [
    "integer: 9007199254740993", "text: café 世界 <script>alert(1)</script>",
    "integer: -9223372036854775808", "real: 1.25", "blob: AP8=", "null: NULL", "text: ",
  ])
  let req = fresh.requests.last().unwrap()
  assert_eq(get(req, "session"), get(fresh.requests[1], "session"))
  assert_eq(array(req, "parameters")[4], { "type": "null", "value": null })
  let edited = child(parameter(b, 0), 1)
  set(edited, "value", "edited after reopen")
  fire(edited, event="oninput")
  b.click("query")
  assert_eq(snapshot(b)[1][1], "text: edited after reopen")
  assert_eq(
    field(array(@json.parse(save(b)), "parameters")[0], "value"),
    "edited after reopen",
  )
  b.click("addParameter")
  fire(child(children(b.el("parameters")).last().unwrap(), 1))
  assert_eq(children(b.el("parameters")).length(), 7)
  malformed(fresh, j)
  let bytes = wait(call(blob(raw), "arrayBuffer", []))
  for action in ["edit", "cancel", "newer", "run"] {
    let (promise, resolve) = deferred()
    let reading = start_open(b, task_file(raw.length(), () => promise))
    match action {
      "edit" => {
        b.input("sql", "SELECT id FROM parents")
        b.click("sql", event="oninput")
      }
      "cancel" => b.click("openWorksheet", event="oncancel")
      "newer" =>
        open(
          b,
          merge(j, { "sql": "SELECT payload FROM parents", "parameters": [] }).stringify(),
        )
      _ => b.click("query")
    }
    resolve(bytes)
    ignore(wait(reading))
    if action == "edit" || action == "cancel" {
      assert_eq(value(b.el("sql")), "SELECT id FROM parents")
      b.require_text(
        "worksheetStatus",
        if action == "edit" {
          "Editor changed"
        } else {
          "cancelled"
        },
      )
    } else {
      assert_eq(value(b.el("sql")), "SELECT payload FROM parents")
    }
  }
  assert_eq(snapshot(b)[1], ["blob: AP8="])
  let pending = fresh.hold("query")
  open(b, raw)
  fresh.release(pending)
  b.require_text("status", "Worksheet reopened. No query has run.")
  assert_true(snapshot(b).is_empty())
  b.input("sql", "")
  b.input("maxRows", "")
  set(child(parameter(b, 0), 0), "value", "integer")
  set(child(parameter(b, 0), 1), "value", "unfinished")
  let draft = save(b)
  open(b, raw)
  open(b, draft)
  assert_true(
    value(b.el("sql")) == "" &&
    value(b.el("maxRows")) == "" &&
    value(child(parameter(b, 0), 1)) == "unfinished",
  )
  b.click("query")
  b.require_text("status", "Review refused")
  open(
    b,
    merge(j, { "sql": "DELETE FROM parents", "parameters": [] }).stringify(),
  )
  b.click("query")
  b.require_text("status", "refused")
  assert_true(snapshot(b).is_empty())
  open(b, raw)
  b.click("query")
  assert_eq(snapshot(b)[1][0], "integer: 9007199254740993")
  let calls = fresh.requests.length()
  let n = b.downloads.length()
  for
    (s, reason) in [
      ("é".repeat(32769), "64 KiB"),
      ("\u0001".repeat(65536), "256 KiB"),
    ] {
    b.input("sql", s)
    b.click("saveWorksheet")
    assert_eq(b.downloads.length(), n)
    b.require_text("worksheetStatus", reason)
  }
  b.input("sql", "x".repeat(65536))
  open(b, save(b))
  assert_eq(value(b.el("sql")).length(), 65536)
  assert_eq(fresh.requests.length(), calls)
  assert_true(snapshot(b).is_empty())
  open(
    b,
    merge(j, { "parameters": Array::make(128, parameters[5]) }).stringify(),
  )
  assert_eq(children(b.el("parameters")).length(), 128)
  open(b, raw)
  for (index, reason) in [(2, "source identity"), (3, "database fingerprint")] {
    let other = boot(index)
    assert_eq(
      get(other.requests[1], "database_sha256") == get(j, "database_sha256"),
      index == 2,
    )
    other.ui.input("sql", "keep my draft")
    let before = other.requests.length()
    open(other.ui, raw)
    other.ui.require_text("worksheetStatus", reason)
    assert_eq(value(other.ui.el("sql")), "keep my draft")
    assert_eq(other.requests.length(), before)
    assert_true(snapshot(other.ui).is_empty())
    other.ui.finish()
  }
  b.finish()
  first.ui.finish()
}
