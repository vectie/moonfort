///|
test "real cells use shortest decimal digits, signed zero and stable exponents" {
  for
    (n, want) in [
      (0.0, "0.0"),
      (-0.0, "-0.0"),
      (1.0, "1.0"),
      (-1.25, "-1.25"),
      (1.0e-5, "1e-05"),
      (0.0001, "0.0001"),
      (1.0e15, "1000000000000000.0"),
      (1.0e16, "1e+16"),
      (1UL.reinterpret_as_double(), "5e-324"),
      (-1.012e-27, "-1.012e-27"),
    ] {
    assert_eq(real_string(n), want)
  }
  assert_eq(scaled(Real(1UL.reinterpret_as_double())), 1N)
}

///|
test "JUnit identity preserves nested boundaries and ignores source order" {
  let distinct = junit_compare(
    b"<testsuite name=\"a / b\"><testcase name=\"x\"/></testsuite>", b"<testsuite name=\"a\"><testsuite name=\"b\"><testcase name=\"x\"/></testsuite></testsuite>",
    false,
  )
  assert_eq(distinct.counts, { "removed": 1, "added": 1 })
  let reordered = junit_compare(
    b"<testsuite><testcase name=\"a\"/><testcase name=\"b\"/></testsuite>", b"<testsuite>\n<testcase name=\"b\"/>\n<testcase name=\"a\"/></testsuite>",
    false,
  )
  assert_eq(reordered.counts, { "unchanged": 2 })
  let r = reordered.rows[0]
  assert_true(
    get(fields(r, "before")[0], "source_line") !=
    get(fields(r, "after")[0], "source_line"),
  )
  let cases = @junit.observations(
    "<testsuite><testcase name=\"skip\" status=\"notrun\"/><testcase name=\"err\"><failure/><error/></testcase></testsuite>",
  )
  assert_eq(text(cases[0], "outcome"), "skipped")
  assert_eq(text(cases[1], "outcome"), "error")
  assert_eq(fields(cases[1], "diagnostics").map(d => text(d, "kind")), [
    "failure", "error",
  ])
}

///|
test "CSV headers remain positional and ragged records fail" {
  let (headers, rows) = csv_records(b"a,a,\n")
  assert_eq(headers, ["a", "a", ""])
  assert_true(rows.is_empty())
  for invalid in [b"a,b\n1\n", b""] {
    assert_true((Some(csv_records(invalid)) catch { _ => None }) is None)
  }
  let ui = fixture("csv-fixture")
  let binding = ui.dispatch({ "operation": "bootstrap" })
  let result = ui.dispatch(
    merge(binding, {
      "operation": "query",
      "sql": "SELECT * FROM csv_data ORDER BY rowid",
    }),
  )
  let data = fields(result, "rows")
  assert_eq(array(data[1])[3], { "type": "text", "value": "quote \"yes\"" })
  assert_eq(array(data[2])[3], { "type": "text", "value": "" })
  assert_true(
    (Some(
      ui.dispatch(
        merge(binding, { "operation": "query", "sql": "DELETE FROM csv_data" }),
      ),
    ) catch {
      _ => None
    })
    is None,
  )
}

///|
async fn exchange(
  work : Workbench,
  server : @socket.TcpServer,
  body : Json,
  status : Int32,
  variant~ : String = "",
) -> Unit {
  let address = "127.0.0.1:" + server.addr.port().to_string()
  let host = if variant == "host" { "other.invalid" } else { address }
  let origin = if variant == "origin" {
    "http://other.invalid"
  } else {
    "http://" + address
  }
  let token = if variant == "token" { "wrong" } else { work.token }
  let path = if variant == "path" { "GET /unknown" } else { "POST /api" }
  let payload = body.stringify()
  let size = if variant == "size" {
    200000
  } else {
    @utf8.encode(payload).length()
  }
  let request = "\{path} HTTP/1.1\r\nHost: \{host}\r\nOrigin: \{origin}\r\nX-Review-Token: \{token}\r\nContent-Type: application/json\r\nContent-Length: \{size}\r\nConnection: close\r\n\r\n\{payload}"
  let socket = @socket.Tcp::connect(server.addr)
  defer socket.close()
  socket.write(request)
  let response = socket.read_all().text()
  assert_true(
    response.has_prefix("HTTP/1.1 \{status} "),
    msg=variant + " " + response[:response.length().min(100)].to_owned(),
  )
}

///|
async test "workbench loopback checks request metadata, stale bindings and operation bounds" {
  @async.with_timeout(10000, () => {
    @async.with_task_group(group => {
      let server = @socket.TcpServer(@socket.Addr::parse("127.0.0.1:0"))
      let work = fixture("fixture")
      group.spawn_bg(() => work.listen(server), no_wait=true)
      let binding = work.dispatch({ "operation": "bootstrap" })
      let schema = merge(binding, { "operation": "schema" })
      exchange(work, server, schema, 200)
      for
        (header, status) in [
          ("origin", 403),
          ("token", 403),
          ("host", 403),
          ("size", 400),
          ("path", 404),
        ] {
        exchange(work, server, schema, status, variant=header)
      }
      let page = merge(binding, {
        "operation": "rows",
        "selection": { "table": "samples" },
      })
      let invalid : Array[Json] = [
        { "limit": 1001 },
        { "offset": 1000001 },
        { "session": "old" },
        { "database_sha256": "0".repeat(64) },
        { "path": "elsewhere" },
      ]
      for change in invalid {
        exchange(work, server, merge(page, change), 400)
      }
      for
        sql in [
          "DELETE FROM samples",
          "ATTACH DATABASE ? AS bad",
          "SELECT load_extension(?)",
          "SELECT random()",
          "PRAGMA table_list",
          "SELECT * FROM sqlite_master",
          "SELECT * FROM samples; SELECT 1",
          "SELECT * FROM samples",
          "x".repeat(65537),
        ] {
        let params : Array[Json] = if sql.contains("?") {
          [{ "type": "text", "value": ":memory:" }]
        } else {
          []
        }
        exchange(
          work,
          server,
          merge(binding, {
            "operation": "query",
            "sql": sql,
            "max_rows": 1,
            "parameters": params,
          }),
          400,
        )
      }
      let one : Json = { "type": "integer", "value": "1" }
      let selection : Json = {
        "database_sha256": work.hash,
        "table": "measurements",
        "column": "latency",
        "boundaries": [one],
      }
      let invalid : Array[Json] = [
        { "boundaries": [] },
        { "boundaries": Array::make(33, one) },
        { "boundaries": [one, { "type": "real", "value": "1.0" }] },
        { "boundaries": [{ "type": "real", "value": "NaN" }] },
        { "boundaries": [{ "type": "text", "value": "1" }] },
        {
          "boundaries": [{ "type": "integer", "value": "9223372036854775808" }],
        },
        { "column": "missing" },
        { "database_sha256": "0".repeat(64) },
      ]
      for change in invalid {
        exchange(
          work,
          server,
          merge(binding, {
            "operation": "histogram",
            "selection": merge(selection, change),
          }),
          400,
        )
      }
      exchange(
        work,
        server,
        merge(binding, {
          "operation": "histogram",
          "selection": selection,
          "limit": 1,
        }),
        400,
      )
    })
  })
}
