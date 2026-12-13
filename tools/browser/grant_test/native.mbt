///|
fn snapshot(fs : Value, root : String) -> Json {
  let result : Map[String, Json] = Map([])
  fn visit(path : String) -> Unit {
    let stat = call(fs, "lstatSync", [arg(path)])
    let mode : Int32 = prop(stat, "mode").cast()
    if call(stat, "isDirectory", []).cast() {
      result[path] = { "mode": mode }
      let children = call(fs, "readdirSync", [arg(path)])
      let n : Int32 = prop(children, "length").cast()
      for i in 0..<n {
        visit(path + "/" + text(children.get_with_index(i)))
      }
    } else {
      result[path] = {
        "mode": mode,
        "hash": hash(@harness.read(path), format="hex"),
      }
    }
  }
  visit(root)
  Json::object(result)
}

///|
async fn native_checks(b : Browser, binary : String) -> Unit {
  let fs = @js.require("node:fs")
  let os = @js.require("node:os")
  let root = text(
    call(fs, "mkdtempSync", [
      arg(text(call(os, "tmpdir", [])) + "/grant-authoring-"),
    ]),
  )
  for
    name in [
      "approval", "approval/pending", "approval/consumed", "scratch", "retention",
      "retention/output-artifacts", "retention/live-output", "workspace",
    ] {
    invoke(fs, "mkdirSync", [arg(root + "/" + name), json({ "mode": 448 })])
  }
  let sentinel = root + "/PROCESS_STARTED"
  let probe = root + "/synthetic-probe"
  invoke(fs, "writeFileSync", [
    arg(probe),
    arg("#!/bin/sh\nprintf unexpected > \"" + sentinel + "\"\nexit 99\n"),
    json({ "mode": 448 }),
  ])
  let workspace = root + "/workspace"
  let config : Json = {
    "approval_root": root + "/approval",
    "scratch_root": root + "/scratch",
    "retention_root": root + "/retention",
    "artifact_key_id": "synthetic-only",
    "artifact_signing_key": "synthetic-fixture-not-real-secret-0123456789",
    "workspaces": {
      "demo": {
        "root": workspace,
        "read_only_roots": [workspace],
        "allowed_backends": ["LocalOs"],
        "allowed_networks": ["Deny"],
        "allowed_egress": [],
        "allowed_commands": ["probe"],
        "allow_degraded": true,
      },
    },
    "local_tools": { "probe": probe },
    "aen_backends": {},
    "limits": {
      "max_protocol_bytes": 65536,
      "max_wall_clock_ms": 5000,
      "max_cpu_seconds": 2,
      "max_memory_mib": 256,
      "max_disk_mib": 32,
      "max_processes": 32,
      "max_output_bytes": 65536,
      "max_model_output_bytes": 32768,
      "max_command_args": 16,
      "max_argument_bytes": 4096,
      "max_changed_paths": 32,
      "retention_ms": "60000",
    },
  }
  let path = root + "/config.json"
  invoke(fs, "writeFileSync", [
    arg(path),
    arg(config.stringify()),
    json({ "mode": 384 }),
  ])
  let before = snapshot(fs, root)
  fn check(raw : String) -> Json raise {
    let env = json({
      "PATH": "/usr/bin:/bin",
      "TMPDIR": root,
      "MOONFORT_EXECUTOR_CONFIG": path,
    })
    for
      k in [
        "HOME", "XDG_CONFIG_HOME", "XDG_CACHE_HOME", "XDG_DATA_HOME", "XDG_STATE_HOME",
        "XDG_RUNTIME_DIR",
      ] {
      set(env, k, prop(prop(global("process"), "env"), k))
    }
    let options = json({
      "input": raw,
      "encoding": "utf8",
      "timeout": 10000,
      "maxBuffer": 131072,
    })
    set(options, "env", env)
    let result = call(@js.require("node:child_process"), "spawnSync", [
      arg(binary),
      json(["--check"]),
      options,
    ])
    assert_true(absent(prop(result, "error")))
    assert_eq(
      prop(result, "status").cast(),
      0,
      msg=text(prop(result, "stderr")),
    )
    assert_eq(text(prop(result, "stderr")), "")
    assert_false(call(fs, "existsSync", [arg(sentinel)]).cast())
    assert_eq(snapshot(fs, root), before)
    @json.parse(text(prop(result, "stdout")))
  }
  open(b, fixture())
  edit(b, "request_id", "edited-native-request")
  edit(b, "working_directory", "\"src\"")
  set(argument(b, 0), "value", "\"one argument with spaces\"")
  fire(argument(b, 0), event="oninput")
  ignore(preview(b))
  let output = download(b)
  let review = check(output)
  assert_eq(get(review, "ready_for_review"), true)
  assert_eq(get(review, "candidate"), get(@json.parse(output), "grant"))
  let digest = field(review, "review_digest")
  assert_true(
    digest.length() == 64 &&
    digest.iter().all(c => c is ('0'..<='9' | 'a'..<='f')),
  )
  assert_eq(field(check(output), "review_digest"), digest)
  let j = patch({ "working_directory": "src\r\nreview" })
  open(b, j)
  ignore(preview(b))
  let s = download(b)
  assert_eq(@json.parse(s), j)
  let original = check(j.stringify())
  let authored = check(s)
  assert_eq(get(original, "ready_for_review"), true)
  assert_eq(get(authored, "candidate"), get(j, "grant"))
  assert_eq(get(authored, "review_digest"), get(original, "review_digest"))
  edit(b, "limits.memory_mib", "1000")
  ignore(preview(b))
  let bad = check(download(b))
  assert_eq(get(bad, "ready_for_review"), false)
  assert_eq(field(get(bad, "correction"), "field"), "limits.memory_mib")
  edit(b, "limits.memory_mib", "128")
  ignore(preview(b))
  assert_eq(get(check(download(b)), "ready_for_review"), true)
  for (key, v) in [("workspace_id", "unregistered"), ("expires_at_ms", "1")] {
    let change = Json::object(Map([(key, Json::string(v))]))
    let response = check(alter(@json.parse(output), change).stringify())
    assert_eq(field(get(response, "correction"), "field"), key)
  }
  println(
    "PASS: five native check-only journeys with immutable fixture " + root,
  )
}
