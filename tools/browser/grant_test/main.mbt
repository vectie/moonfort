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
  obj,
  children,
  value,
  wait,
  json,
  get,
  field,
  merge,
  child,
  pretty,
}

///|
using @harness {type Browser, argv, label, fire, deferred}

///|
let now : Ref[Double] = Ref(call(global("Date"), "now", []).cast())

///|
fn fixture() -> Json {
  {
    "protocol_version": 3,
    "grant": {
      "protocol_version": 3,
      "approval_id": "synthetic-request-authoring",
      "request_id": "request-authoring",
      "workspace_id": "demo",
      "backend": "LocalOs",
      "enforcement_requirement": "AllowDegraded",
      "network": "Deny",
      "allowed_egress": [],
      "allowed_commands": ["probe"],
      "limits": {
        "wall_clock_ms": 2000,
        "cpu_seconds": 1,
        "memory_mib": 128,
        "disk_mib": 16,
        "processes": 16,
        "output_bytes": 8192,
      },
      "working_directory": "",
      "command": [
        "Exec",
        {
          "tool": "probe",
          "args": [
            "two words", "", "line\nnext", "\r\n", "\"quoted\"", "雪 🚀",
          ],
        },
      ],
      "backend_config_id": "local",
      "expires_at_ms": (now.val.to_int64() + 300000L).to_string(),
    },
  }
}

///|
fn alter(j : Json, changes : Json) -> Json {
  merge(j, { "grant": merge(get(j, "grant"), changes) })
}

///|
fn patch(changes : Json) -> Json {
  alter(fixture(), changes)
}

///|
fn args_fixture(args : Array[String]) -> Json {
  patch({ "command": ["Exec", { "tool": "probe", "args": args }] })
}

///|
fn hash(s : String, format~ : String = "base64") -> String {
  let digest = call(@js.require("node:crypto"), "createHash", [arg("sha256")])
  invoke(digest, "update", [arg(s)])
  text(call(digest, "digest", [arg(format)]))
}

///|
fn page() -> Browser raise {
  let result = call(@js.require("node:child_process"), "spawnSync", [
    prop(global("process"), "execPath"),
    json(["tools/grant-request-form.mjs"]),
    json({ "encoding": "utf8", "timeout": 10000, "maxBuffer": 2097152 }),
  ])
  assert_eq(prop(result, "status").cast(), 0, msg=text(prop(result, "stderr")))
  let html = text(prop(result, "stdout"))
  fn region(tag : String) -> String {
    let chunks = html.split("<" + tag + ">").to_array()
    chunks[1].split("</" + tag + ">").to_array()[0].to_owned()
  }
  let script = region("script")
  let style = region("style")
  for (tag, data) in [("script", script), ("style", style)] {
    assert_true(html.contains(tag + "-src 'sha256-" + hash(data) + "'"))
  }
  assert_true(html.contains("connect-src 'none'"))
  for
    key in [
      "fetch", "XMLHttpRequest", "WebSocket", "localStorage", "sessionStorage", "indexedDB",
    ] {
    let re : Value = global("RegExp").new([arg("\\b" + key + "\\b")])
    assert_false(call(re, "test", [arg(script)]).cast())
  }
  assert_false(script.contains("innerHTML"))
  let b = @harness.create(html)
  let date = obj()
  set(date, "now", () => now.val)
  set(b.context, "Date", date)
  b.load(script)
  b
}

///|
async fn pick(b : Browser, reader : () -> Value, size~ : Int32 = 2) -> Unit {
  let file = obj()
  set(file, "size", size)
  set(file, "text", reader)
  let files : FixedArray[Value] = [file]
  set(b.el("template-file"), "files", files)
  b.click("template-file", event="onchange")
}

///|
async fn open(b : Browser, j : Json) -> Unit {
  let raw = j.stringify()
  pick(b, () => @harness.resolved(arg(raw)))
  b.click("open")
}

///|
fn input(b : Browser, key : String) -> Value {
  for row in children(b.el("fields")) {
    if label(child(row, 0)) == key {
      return child(row, 1)
    }
  }
  abort("Missing field " + key)
}

///|
fn argument(b : Browser, i : Int32) -> Value {
  child(child(child(b.el("arguments"), i), 0), 1)
}

///|
async fn edit(b : Browser, key : String, v : String) -> Unit {
  let box = input(b, key)
  set(box, "value", v)
  fire(box, event="oninput")
}

///|
async fn preview(b : Browser) -> String {
  b.click("preview")
  b.content("preview-json")
}

///|
async fn download(b : Browser) -> String {
  b.download("download", "moonfort-request.json")
}

///|
async fn blocked(b : Browser) -> Unit {
  let count = b.downloads.length()
  b.click("download")
  assert_eq(b.downloads.length(), count)
  assert_true(b.disabled("download"))
}

///|
async fn main {
  let b = page()
  assert_true(b.disabled("download"))
  blocked(b)
  let reads = Ref(0)
  pick(b, () => {
    reads.val += 1
    @harness.resolved(arg(fixture().stringify()))
  })
  assert_eq(reads.val, 0)
  b.click("open")
  assert_eq(reads.val, 1)
  assert_true(b.downloads.is_empty())
  let request = fixture()
  open(b, request)
  let s = preview(b)
  assert_eq(@json.parse(s), request)
  assert_eq(download(b), s)
  let (_, blob) = b.downloads[0]
  assert_eq(text(prop(blob, "type")), "application/json")
  for
    dir in [
      "src\r\nreview", "src\rreview", "src\nreview", "src\treview", "雪/\"quoted\"\\path",
      "",
    ] {
    let j = patch({ "working_directory": dir })
    open(b, j)
    let raw = pretty(Json::string(dir))
    assert_eq(value(input(b, "working_directory")), raw)
    assert_eq(@json.parse(preview(b)), j)
    assert_eq(@json.parse(download(b)), j)
    let next = dir + "suffix"
    edit(b, "working_directory", pretty(Json::string(next)))
    assert_true(b.disabled("download"))
    assert_eq(
      field(get(@json.parse(preview(b)), "grant"), "working_directory"),
      next,
    )
    assert_eq(
      field(get(@json.parse(download(b)), "grant"), "working_directory"),
      next,
    )
    b.click("reset")
    assert_eq(value(input(b, "working_directory")), raw)
    assert_eq(b.content("preview-json"), "")
  }
  for raw in ["src", "null", "123", "[]", "{\"directory\":\"src\"}"] {
    edit(b, "working_directory", raw)
    assert_eq(preview(b), "")
    blocked(b)
    b.require_text("status", "JSON string")
  }
  open(b, fixture())
  set(argument(b, 0), "value", "\"  one argument  \"")
  fire(argument(b, 0), event="oninput")
  assert_true(b.disabled("download"))
  b.click("add-argument")
  assert_eq(value(argument(b, 6)), "\"\"")
  fire(child(child(b.el("arguments"), 1), 1))
  assert_eq(
    label(child(child(child(b.el("arguments"), 1), 0), 0)),
    "Argument 1 (JSON string)",
  )
  assert_eq(
    @json.parse(preview(b)),
    args_fixture([
      "  one argument  ", "line\nnext", "\r\n", "\"quoted\"", "雪 🚀", "",
    ]),
  )
  let baseline = fixture()
  open(b, baseline)
  for
    (key, v) in [
      ("approval_id", "edited-approval"),
      ("request_id", "edited-request"),
      ("workspace_id", "other-workspace"),
      ("working_directory", "\"src/check\""),
      ("expires_at_ms", "9223372036854775807"),
    ] {
    edit(b, key, v)
  }
  let limits = [
    "wall_clock_ms", "cpu_seconds", "memory_mib", "disk_mib", "processes", "output_bytes",
  ]
  for key in limits {
    edit(b, "limits." + key, "42")
  }
  let edited = get(@json.parse(preview(b)), "grant")
  assert_eq(field(edited, "expires_at_ms"), "9223372036854775807")
  assert_eq(field(edited, "workspace_id"), "other-workspace")
  assert_eq(field(edited, "working_directory"), "src/check")
  for key in limits {
    assert_eq(get(get(edited, "limits"), key), 42)
  }
  for
    key in [
      "backend", "backend_config_id", "enforcement_requirement", "network", "allowed_egress",
      "allowed_commands",
    ] {
    assert_eq(get(edited, key), get(get(baseline, "grant"), key))
  }
  b.require_text("authority", "AllowDegraded")
  edit(b, "workspace_id", "demo")
  assert_eq(b.content("preview-json"), "")
  blocked(b)
  ignore(preview(b))
  set(input(b, "request_id"), "value", "unannounced-change")
  blocked(b)
  b.require_text("status", "stale")
  open(b, patch({ "expires_at_ms": (now.val.to_int64() + 1L).to_string() }))
  ignore(preview(b))
  now.val += 2.0
  blocked(b)
  b.require_text("status", "expired")
  edge_cases(b)
  if argv(2) != "" {
    native_checks(b, argv(2))
  }
  b.finish()
  println(
    "PASS: offline grant page validation, editor actions, CSP, downloads and stale-read controls",
  )
}
