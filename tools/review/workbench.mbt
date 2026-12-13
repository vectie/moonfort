///|
struct Workbench {
  source : Bundle
  hash : String
  session : String
  token : String
  csv : Bool
  tables : Array[Table]
}

///|
fn secret() -> String raise {
  guard @env.rand(32) is Some(bytes) else { refuse("No system entropy source") }
  @base64.encode(bytes, url_safe=true).replace_all(old="=", new="")
}

///|
fn workbench(bundle : Bundle, csv : Bool) -> Workbench raise {
  let db = database(bundle.data, csv~)
  defer close(db.reader)
  let source = if csv {
    let (headers, rows) = csv_records(bundle.data)
    let columns : Array[Json] = []
    for i, header in headers {
      columns.push({ "column": "c" + (i + 1).to_string(), "header": header })
    }
    let info = merge(bundle.source, {
      "csv_import": {
        "table": "csv_data",
        "row_count": rows.length(),
        "columns": columns,
        "storage": "All fields are TEXT. Empty fields stay empty strings. Use explicit CAST for numeric calculations.",
        "format": "UTF-8 (optional BOM), comma delimiter, first record is header; every record must match header width.",
      },
    })
    Bundle::{ data: bundle.data, source: info, }
  } else {
    bundle
  }
  {
    source,
    hash: sha(source.data),
    session: secret(),
    token: secret(),
    csv,
    tables: db.inventory(),
  }
}

///|
fn Workbench::dispatch(self : Workbench, request : Json) -> Json raise {
  let op = text(request, "operation")
  let binding : Json = { "session": self.session, "database_sha256": self.hash }
  if op == "bootstrap" && obj(request).length() == 1 {
    return binding
  }
  require(
    get(request, "session") == Json::string(self.session) &&
    get(request, "database_sha256") == Json::string(self.hash),
    "stale session or database fingerprint",
  )
  let allowed = match op {
    "schema" => []
    "query" => ["sql", "parameters", "max_rows"]
    "histogram" | "crosstab" => ["selection"]
    "rows" | "related" | "referencing" => ["selection", "offset", "limit"]
    _ => refuse("unknown operation")
  }
  keys(
    request,
    ["session", "database_sha256", "operation"],
    optional=allowed,
    msg="unexpected request field",
  )
  let context = merge(binding, {
    "source": self.source.source,
    "operation": op,
    "meaning": "Retained copy review only; not authenticity, execution, acceptance or promotion.",
  })
  if op == "schema" {
    return merge(context, { "objects": self.tables })
  }
  if op == "query" {
    let params : Json = {
      "database_sha256": self.hash,
      "parameters": get(request, "parameters", default=[]),
    }
    let max_rows = integer(get(request, "max_rows", default=1000), "max_rows")
    let output = query_output(
      self.source,
      @utf8.encode(text(request, "sql")),
      @utf8.encode(spaced(params)),
      max_rows,
      false,
      from_csv=self.csv,
    )
    return merge(@json.parse(output.body), { "session": self.session })
  }
  let selection = field(request, "selection")
  require(
    @utf8.encode(spaced(selection)).length() <= MaxSelection,
    "selection exceeds 64 KiB",
  )
  let db = database(self.source.data, csv=self.csv)
  defer close(db.reader)
  if op == "histogram" || op == "crosstab" {
    return merge(context, explore(db, op, selection, self.hash))
  }
  let offset = integer(get(request, "offset", default=0), "offset")
  let limit = integer(get(request, "limit", default=100), "limit")
  require(
    offset <= 1000000 && limit >= 1 && limit <= 1000,
    "offset must be 0..1000000 and limit 1..1000",
  )
  let nav = navigate(db, self.tables, op, selection, offset, limit, self.hash)
  let page = nav.page
  let details = merge(nav.metadata, {
    "selection": nav.selection.recipe(),
    "locator": nav.selection.identity(),
    "rows": page.rows,
  })
  merge(merge(context, details), page.position(offset, limit))
}

///|
fn token_matches(expected : String, received : String) -> Bool {
  let a = @utf8.encode(expected)
  let b = @utf8.encode(received)
  if a.length() != b.length() {
    return false
  }
  let mut diff = 0
  for i in 0..<a.length() {
    diff = diff | (a[i].to_int() ^ b[i].to_int())
  }
  diff == 0
}

///|
async fn respond(
  conn : @http.ServerConnection,
  status : Int32,
  data : Bytes,
  mime~ : String = "application/json",
) -> Unit {
  let reason = match status {
    200 => "OK"
    400 => "Bad Request"
    403 => "Forbidden"
    _ => "Not Found"
  }
  conn.send_response(status, reason, extra_headers={
    "Content-Type": mime + "; charset=utf-8",
    "Content-Length": data.length().to_string(),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Connection": "close",
    "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  })
  conn.write(data)
  conn.end_response()
  conn.flush()
}

///|
async fn Workbench::handle(
  self : Workbench,
  address : String,
  conn : @http.ServerConnection,
) -> Unit {
  let request = conn.read_request()
  let headers = request.headers
  if headers.get("Host") != Some(address) {
    return respond(conn, 403, b"{\"error\":\"invalid host\"}")
  }
  if request.meth == Get {
    return match request.path {
      "/" => respond(conn, 200, workbench_index, mime="text/html")
      "/app.js" =>
        respond(conn, 200, @utf8.encode(workbench_app), mime="text/javascript")
      "/style.css" => respond(conn, 200, workbench_style, mime="text/css")
      _ => respond(conn, 404, b"{\"error\":\"not found\"}")
    }
  }
  if request.meth != Post ||
    headers.get("Origin") != Some("http://" + address) ||
    !token_matches(self.token, headers.get("X-Review-Token").unwrap_or("")) {
    return respond(
      conn, 403, b"{\"error\":\"local session authorization required\"}",
    )
  }
  if request.path != "/api" {
    return respond(conn, 404, b"{\"error\":\"not found\"}")
  }
  let data = try {
    require(
      headers.get("Content-Type") == Some("application/json") &&
      !headers.contains("Transfer-Encoding"),
      "JSON body required",
    )
    let size = @string.parse_int(headers.get("Content-Length").unwrap_or("-1"))
    require(size > 0 && size <= 3 * MaxSelection, "request exceeds bound")
    let body = conn.read_exactly(size)
    let bytes = @utf8.encode(spaced(self.dispatch(decode(body))))
    require(bytes.length() <= MaxOutput, "response exceeds 16 MiB")
    bytes
  } catch {
    e => {
      let msg = match e {
        Failure(message) => message
        _ => "Could not read the JSON request"
      }
      let result : Json = { "error": msg }
      return respond(conn, 400, @utf8.encode(result.stringify()))
    }
  }
  respond(conn, 200, data)
}

///|
async fn Workbench::listen(
  self : Workbench,
  server : @socket.TcpServer,
) -> Unit {
  let address = "127.0.0.1:" + server.addr.port().to_string()
  server.run_forever(allow_failure=true, max_connections=8, (socket, _) => {
    let conn = @http.ServerConnection::new(socket)
    defer conn.close()
    @async.with_timeout(5000, () => self.handle(address, conn))
  })
}

///|
async fn serve(args : Args) -> Unit {
  args.check(1, ["--database", "--csv", "--port"])
  let csv = args.options.contains("--csv")
  require(
    csv != args.options.contains("--database"),
    "supply exactly one of --database or --csv",
  )
  let path = args.need(if csv { "--csv" } else { "--database" })
  let session = workbench(bundle(args.positionals[0], path), csv)
  let port = args.int("--port", 0)
  require(port >= 0 && port <= 65535, "invalid port")
  let server = @socket.TcpServer(
    @socket.Addr::parse("127.0.0.1:" + port.to_string()),
  )
  let address = "127.0.0.1:" + server.addr.port().to_string()
  @stdio.stdout.write(
    "Open http://" +
    address +
    "/#" +
    session.token +
    "\nPinned database " +
    session.hash +
    "; Ctrl-C closes the review session.\n",
  )
  session.listen(server)
}
