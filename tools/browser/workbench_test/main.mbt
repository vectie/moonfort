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
  text,
  obj,
  children,
  value,
  wait,
  json,
  get,
  field,
  array,
  merge,
  child,
  clear,
}

///|
using @harness {type Browser, argv, read, label, fire, blob, deferred}

///|
struct Session {
  ui : Browser
  requests : Array[Json]
  mut pause : Bool
  mut stale : Bool
  pending : Array[(Value) -> Unit]
}

///|
async fn fetch_asset(origin : String, path : String) -> String {
  let result = wait(
    call(@js.globalThis, "fetch", [
      arg(origin + path),
      json({ "redirect": "error" }),
    ]),
  )
  assert_true(prop(result, "ok").cast())
  text(wait(call(result, "text", [])))
}

///|
async fn boot(index : Int32) -> Session {
  let address = argv(index * 2 + 2)
  let token = argv(index * 2 + 3)
  assert_true(
    address.has_prefix("127.0.0.1:") &&
    address[10:].iter().all(c => c is ('0'..<='9')),
  )
  let origin = "http://" + address
  let html = fetch_asset(origin, "/")
  assert_true(html.contains("Retained SQLite review"))
  let code = fetch_asset(origin, "/app.js")
  assert_true(!code.contains("innerHTML"))
  assert_eq(code, read("tools/sqlite_workbench/app.js"))
  let ui = @harness.create(html)
  let s : Session = {
    ui,
    requests: [],
    pause: false,
    stale: false,
    pending: [],
  }
  ui.input("maxRows", "1000")
  ui.input("limit", "1")
  ui.input("direction", "desc")
  for id in ["saveWorksheet", "openWorksheet"] {
    set(ui.el(id), "disabled", true)
  }
  set(ui.context, "location", json({ "hash": "#" + token }))
  let history = obj()
  set(history, "replaceState", () => ())
  set(ui.context, "history", history)
  set(ui.context, "fetch", fn(path : String, options : Value) -> Value {
    arg(
      @js.Promise::from_async(() => {
        assert_eq(path, "/api")
        s.requests.push(@json.parse(text(prop(options, "body"))))
        set(prop(options, "headers"), "Origin", origin)
        set(options, "redirect", "error")
        let response = wait(
          call(@js.globalThis, "fetch", [arg(origin + path), options]),
        )
        if s.pause {
          let (promise, release) = deferred()
          s.pending.push(release)
          ignore(wait(promise))
        }
        if s.stale {
          let data = wait(call(response, "json", []))
          set(data, "session", "old")
          let result = obj()
          set(result, "ok", true)
          set(result, "json", () => @harness.resolved(data))
          result
        } else {
          response
        }
      }),
    )
  })
  ui.load(code)
  ignore(wait(prop(ui.context, "ready")))
  assert_true(
    !ui.disabled("saveWorksheet") && !ui.disabled("openWorksheet"),
    msg=ui.content("status"),
  )
  s
}

///|
async fn Session::hold(s : Session, id : String) -> Value {
  s.pause = true
  let request = s.ui.start(id)
  for _ in 0..<500 {
    if !s.pending.is_empty() {
      return request
    }
    let (promise, resolve) = deferred()
    invoke(@js.globalThis, "setTimeout", [
      arg(() => resolve(json(null))),
      arg(5),
    ])
    ignore(wait(promise))
  }
  fail("No queued response")
}

///|
async fn Session::release(s : Session, promise : Value) -> Unit {
  s.pause = false
  s.pending.remove(0)(json(null))
  ignore(wait(promise))
}

///|
fn table(b : Browser) -> Value {
  child(b.el("results"), 0)
}

///|
fn snapshot(b : Browser) -> Array[Array[String]] {
  if children(b.el("results")).is_empty() {
    return []
  }
  children(table(b)).map(row => {
    children(row).map(c => {
      if label(c) == "" {
        children(c).map(label).join("")
      } else {
        label(c)
      }
    })
  })
}

///|
async fn choose(b : Browser, name : String) -> Unit {
  b.input("table", name)
  b.click("table", event="onchange")
}

///|
async fn filter(b : Browser, name : String, kind : String, v : String) -> Value {
  b.click("addFilter")
  let row = child(b.el("filters"), 0)
  set(child(row, 0), "value", name)
  set(child(row, 1), "value", "eq")
  set(child(child(row, 2), 0), "value", kind)
  set(child(child(row, 2), 1), "value", v)
  row
}

///|
async fn displayed(b : Browser, format~ : String = "json") -> String {
  b.download(
    if format == "json" {
      "downloadJson"
    } else {
      "downloadCsv"
    },
    "moonfort-displayed-records." + format,
  )
}

///|
async fn saved(b : Browser) -> Json {
  @json.parse(displayed(b))
}

///|
async fn csv(b : Browser) -> Unit {
  assert_false(prop(b.el("csvImport"), "hidden").cast())
  b.require_text("csvMapping", "\"header\": \"amount\"")
  assert_eq(value(b.el("sql")), "SELECT * FROM csv_data ORDER BY rowid")
  b.click("query")
  let rows = array(saved(b), "rows")
  assert_eq(field(@dom.items(rows[0])[1], "value"), "001")
  assert_eq(field(@dom.items(rows[0])[3], "value"), "雪,one\r\ntwo")
  assert_true(
    displayed(b, format="csv").contains(
      "\"A\",\"001\",\"2\",\"雪,one\r\ntwo\"",
    ),
  )
  b.input(
    "sql", "SELECT c1 AS category, SUM(CAST(c2 AS INTEGER)) AS amount, SUM(CAST(c3 AS INTEGER)) AS other, SUM(CASE WHEN c2 = '001' THEN 1 ELSE 0 END) AS matches FROM csv_data GROUP BY c1 ORDER BY c1",
  )
  b.click("query")
  assert_eq(
    displayed(b, format="csv"),
    "\"category\",\"amount\",\"other\",\"matches\"\r\n\"A\",\"4\",\"6\",\"1\"\r\n\"B\",\"0\",\"5\",\"0\"\r\n",
  )
  let aggregate = saved(b)
  assert_eq(
    field(get(get(aggregate, "source"), "csv_import"), "table"),
    "csv_data",
  )
  assert_eq(
    field(@dom.items(array(aggregate, "rows")[0])[1], "type"),
    "integer",
  )
  b.finish()
}

///|
async fn records(b : Browser) -> Unit {
  b.click("downloadCsv")
  assert_true(b.downloads.is_empty())
  choose(b, "samples")
  ignore(filter(b, "status", "text", "failed"))
  b.input("order", "id")
  b.click("browse")
  b.require_text("status", "samples")
  assert_eq(snapshot(b)[1][0], "integer: 2")
  let page = saved(b)
  assert_true(
    page
    is {
      "rows": [{ "locator": Array(_), .. }],
      "offset": 0,
      "has_more": true,
      "database_sha256": String(_),
      ..
    } &&
    get(page, "session") == null &&
    field(page, "scope").contains("page only"),
  )
  assert_eq(
    displayed(b, format="csv"),
    "\"id\",\"parent\",\"status\"\r\n\"2\",\"9007199254740993\",\"failed\"\r\n",
  )
  b.click("next")
  assert_eq(snapshot(b)[1][0], "integer: 1")
  assert_eq(get(saved(b), "offset"), 1)
  fire(child(children(child(table(b), 1)).last().unwrap(), 0))
  b.require_text("status", "parents")
  assert_eq(snapshot(b)[1][:3].to_owned(), [
    "integer: 9007199254740993", "blob: AP8=", "null: NULL",
  ])
  assert_eq(get(array(saved(b), "rows")[0], "values"), [
    { "type": "integer", "value": "9007199254740993" },
    { "type": "blob", "value": "AP8=" },
    { "type": "null", "value": null },
  ])
  assert_true(
    displayed(b, format="csv").contains("\"9007199254740993\",\"AP8=\",\"\""),
  )
  fire(child(children(child(table(b), 1)).last().unwrap(), 0))
  b.require_text("status", "samples")
  b.click("back")
  b.require_text("status", "parents")
  b.click("back")
  b.require_text("status", "samples")
  b.input("sql", "SELECT id FROM parents WHERE id=?")
  b.click("addParameter")
  let editor = child(child(b.el("parameters"), 0), 0)
  set(child(editor, 0), "value", "integer")
  set(child(editor, 1), "value", "9007199254740993")
  b.click("query")
  assert_eq(snapshot(b)[1][0], "integer: 9007199254740993")
  let q = saved(b)
  assert_true(
    field(q, "scope").contains("Complete displayed query") &&
    get(q, "locator") == null,
  )
  clear(b.el("parameters"))
  b.input(
    "sql", "SELECT '=SUM(1,2)' AS \"same\", 'a,\"b\"\ncafé 世界' AS \"same\", '' AS \"\" FROM parents",
  )
  b.click("query")
  assert_eq(
    displayed(b, format="csv"),
    "\"same\",\"same\",\"\"\r\n\"=SUM(1,2)\",\"a,\"\"b\"\"\ncafé 世界\",\"\"\r\n",
  )
  b.input("sql", "SELECT id FROM parents WHERE id=0")
  b.click("query")
  assert_eq(displayed(b, format="csv"), "\"id\"\r\n")
  assert_eq(get(saved(b), "rows"), [])
  b.click("back")
  assert_true(displayed(b, format="csv").contains("SUM(1,2)"))
  b.click("back")
  choose(b, "<img onerror=alert(1)>")
  b.click("browse")
  assert_eq(snapshot(b)[1][0], "text: <script>alert(1)</script>")
}

///|
fn main {
  @harness.finish_run(() => {
    let primary = boot(0)
    records(primary.ui)
    explore(primary)
    primary.ui.finish()
    csv(boot(4).ui)
    worksheet()
    println("PASS: SQLite, CSV and worksheet controls over synthetic loopback")
  })
}
