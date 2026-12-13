///|
fn fixture(name : String) -> Workbench raise {
  let csv = name == "csv-fixture"
  let file = "tools/review/fixtures/workbench/" + name + ".zip"
  workbench(bundle(file, if csv { "review.csv" } else { "review.sqlite" }), csv)
}

///|
async fn run_ui(args : Array[String]) -> Unit {
  let (status, out, err) = @async.with_timeout(30000, () => {
    @process.collect_output("node", args)
  })
  assert_eq(status, 0, msg=err.text())
  assert_true(out.text().contains("PASS"))
}

///|
async test "production workbench and worksheet controls use authenticated synthetic loopback fixtures" {
  @async.with_task_group(group => {
    let sessions = []
    for
      name in [
        "fixture", "fixture", "different-source", "different-database", "csv-fixture",
      ] {
      let server = @socket.TcpServer(@socket.Addr::parse("127.0.0.1:0"))
      let work = fixture(name)
      group.spawn_bg(() => work.listen(server), no_wait=true)
      sessions.push(["127.0.0.1:" + server.addr.port().to_string(), work.token])
    }
    let args = ["scripts/test-sqlite-workbench-ui.cjs"]
    for pair in sessions {
      args.append(pair)
    }
    run_ui(args)
  })
}

///|
test "replacing a bundle after startup cannot change a pinned workbench" {
  let path = "_build/pinned-" + secret() + ".zip"
  let source = "tools/review/fixtures/workbench/fixture.zip"
  let original = read(source, MaxBundle)
  @fs.write_file(path, original, create_mode=CreateNew, permission=0o600)
  defer (@fs.remove_file(path) catch { _ => () })
  let ui = workbench(bundle(path, "review.sqlite"), false)
  @fs.write_bytes_to_file(path, b"changed after startup")
  let page = ui.dispatch({
    "operation": "rows",
    "session": ui.session,
    "database_sha256": ui.hash,
    "selection": { "table": "parents" },
  })
  assert_eq(
    get(fields(fields(page, "rows")[0], "values")[0], "value"),
    "9007199254740993",
  )
  assert_eq(original, read(source, MaxBundle))
  assert_true((Some(bundle(path, "review.sqlite")) catch { _ => None }) is None)
}
