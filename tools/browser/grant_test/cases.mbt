///|
async fn edge_cases(b : Browser) -> Unit {
  let empty = args_fixture([])
  open(b, empty)
  b.click("add-argument")
  edit(b, "workspace_id", "changed")
  ignore(preview(b))
  b.click("reset")
  assert_true(
    children(b.el("arguments")).is_empty() &&
    b.disabled("download") &&
    b.content("preview-json") == "",
  )
  assert_eq(@json.parse(preview(b)), empty)
  for _ in 0..<2 {
    b.click("cancel")
    assert_true(
      children(b.el("fields")).is_empty() &&
      children(b.el("arguments")).is_empty() &&
      b.content("authority") == "" &&
      b.disabled("editor") &&
      value(b.el("template-file")) == "",
    )
    blocked(b)
  }
  for cancel in [true, false] {
    let (promise, resolve) = deferred()
    pick(b, () => promise)
    let pending = b.start("open")
    if cancel {
      b.click("cancel")
    } else {
      open(b, patch({ "workspace_id": "newest" }))
    }
    resolve(arg(fixture().stringify()))
    ignore(wait(pending))
    if cancel {
      assert_true(children(b.el("fields")).is_empty())
      blocked(b)
    } else {
      assert_eq(value(input(b, "workspace_id")), "newest")
    }
  }
  ignore(preview(b))
  pick(b, () => @harness.resolved(arg("{")))
  b.click("open")
  assert_true(children(b.el("fields")).is_empty())
  blocked(b)
  pick(b, () => abort("Oversize read"), size=65537)
  b.click("open")
  b.require_text("status", "64 KiB")
  pick(b, () => @harness.rejected("synthetic read failure"))
  b.click("open")
  b.require_text("status", "read failure")
  let inert = args_fixture([
    "</script><img src=x onerror=\"throw 1\"><script>fetch(\"https://example.test\")</script>",
    "\\", "\t", "\r", "a\u2028b",
  ])
  open(b, inert)
  assert_eq(@json.parse(preview(b)), inert)
  assert_eq(@json.parse(download(b)), inert)
  assert_true(children(b.el("preview-json")).is_empty())
  open(b, fixture())
  for raw in ["no quotes", "[]", "123", "null", "\"\\u0000\"", "\"\\ud800\""] {
    set(argument(b, 0), "value", raw)
    fire(argument(b, 0), event="oninput")
    assert_eq(preview(b), "")
    blocked(b)
  }
  b.click("reset")
  for
    raw in ["0", "-1", "1.5", "1e3", " 12", "2147483648", "999999999999999999"] {
    edit(b, "limits.memory_mib", raw)
    assert_eq(preview(b), "")
  }
  b.click("reset")
  for raw in ["/tmp", "../outside", "a//b", "a/../b", "a/", "./x"] {
    edit(b, "working_directory", pretty(Json::string(raw)))
    assert_eq(preview(b), "")
  }
  b.click("reset")
  edit(b, "workspace_id", "../../host")
  assert_eq(preview(b), "")
  let wrong : Array[Json] = [
    9223372036854775807, "9223372036854775808", "1e15", "1.0", "01", "-1", " 10",
    "",
  ]
  for raw in wrong {
    open(b, patch({ "expires_at_ms": raw }))
    b.require_text("status", "decimal string")
    assert_true(b.disabled("editor"))
  }
  let grant = get(fixture(), "grant")
  let limits = get(grant, "limits")
  let changes : Array[Json] = [
    { "protocol_version": 2 },
    { "backend": "Unavailable" },
    { "enforcement_requirement": "" },
    { "network": "Guess" },
    { "host_path": "/private" },
    { "command": ["Shell", { "script": "echo wrong" }] },
    { "command": ["Exec", { "tool": "shell-compat", "args": [] }] },
    { "command": ["Exec", { "tool": "probe", "args": "joined string" }] },
    { "allowed_commands": ["other"] },
    { "allowed_commands": ["probe", "probe"] },
    { "limits": merge(limits, { "memory_mib": "128" }) },
    { "limits": merge(limits, { "extra": 1 }) },
  ]
  let invalid = [
      grant,
      merge(fixture(), { "protocol_version": 4 }),
      merge(fixture(), { "approved": true }),
      merge(fixture(), { "grant": null }),
    ] +
    changes.map(patch)
  for k in ["backend", "enforcement_requirement"] {
    let j = fixture()
    if get(j, "grant") is Object(o) {
      o.remove(k)
    }
    invalid.push(j)
  }
  for j in invalid {
    open(b, j)
    assert_true(b.disabled("editor"), msg=j.stringify())
  }
  open(b, args_fixture(Array::make(256, "")))
  b.click("add-argument")
  assert_eq(children(b.el("arguments")).length(), 256)
  b.require_text("status", "256")
  open(b, args_fixture(Array::make(257, "")))
  b.require_text("status", "256")
  open(b, args_fixture(["a".repeat(65536)]))
  b.require_text("status", "64 KiB")
  let strict = patch({
    "backend": "MicroVm",
    "backend_config_id": "production",
    "enforcement_requirement": "RequireEnforced",
    "network": "AllowList",
    "allowed_egress": ["https://example.invalid"],
  })
  open(b, strict)
  assert_eq(@json.parse(preview(b)), strict)
  b.require_text("authority", "RequireEnforced")
  assert_eq(download(b), download(b))
  b.click("reset")
  blocked(b)
}
