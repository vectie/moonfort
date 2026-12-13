///|
fn query_output(
  source : Bundle,
  sql_bytes : Bytes,
  parameters : Bytes,
  max_rows : Int32,
  csv : Bool,
  from_csv~ : Bool = false,
) -> Output raise {
  require(
    sql_bytes.length() <= MaxSelection && parameters.length() <= MaxSelection,
    "SQL or parameters exceed 64 KiB",
  )
  let sql = @utf8.decode(sql_bytes)
  require(
    !sql.trim().is_empty() && !sql.contains("\u0000"),
    "SQL must be nonempty UTF-8 without NUL",
  )
  let request = decode(parameters)
  keys(request, ["database_sha256", "parameters"])
  let hash = sha(source.data)
  require(
    text(request, "database_sha256") == hash,
    "query database fingerprint does not match retained artifact",
  )
  let typed = fields(request, "parameters")
  require(
    typed.length() <= 128,
    "query accepts at most 128 positional typed parameters",
  )
  let params = typed.map(parameter)
  require(max_rows >= 1 && max_rows <= 10000, "max-rows must be 1..10000")
  let db = database(source.data, csv=from_csv)
  defer close(db.reader)
  db.restrict_queries(db.inventory())
  let rows : Array[Array[Json]] = []
  let mut size = 0
  let columns = db.scan(sql, params, values => {
    require(
      rows.length() < max_rows,
      "query exceeds max-rows; narrow the SQL or raise the bound; no partial result",
    )
    let row = values.map(Value::cell)
    size += @utf8.encode(spaced(Json::array(row))).length()
    require(
      size <= MaxOutput,
      "query projection exceeds 16 MiB; no partial result",
    )
    rows.push(row)
  })
  let context : Json = {
    "schema": "moonfort.sqlite-query.v1",
    "source": source.source,
    "operation": "query",
    "sqlite_version": sqlite_version(),
    "database_sha256": hash,
    "sql_sha256": sha(sql_bytes),
    "sql_size_bytes": sql_bytes.length(),
    "sql": sql,
    "parameters_sha256": sha(parameters),
    "parameters_size_bytes": parameters.length(),
    "parameters": typed,
    "columns": columns,
    "row_count": rows.length(),
    "max_rows": max_rows,
    "complete": true,
    "ordering": "Only the supplied SQL ORDER BY defines ordering; no implicit stable order.",
    "meaning": "Complete result of supplied SQL on one retained in-memory copy. SQL LIMIT belongs to the query and may deliberately restrict its result. Derived rows have no inferred source locator. No authenticity, live state, execution, acceptance or promotion.",
  }
  let body = if csv {
    let out = StringBuilder()
    out.write_string(
      csv_line(
        Array::makei(columns.length(), i => {
          "column:" + (i + 1).to_string() + ":" + columns[i]
        }),
      ),
    )
    for row in rows {
      out.write_string(csv_line(row.map(spaced)))
    }
    out.to_string()
  } else {
    pretty(merge(context, { "rows": rows }))
  }
  { context, body, }
}

///|
fn Args::int(self : Args, key : String, default : Int32) -> Int32 raise {
  match self.options.get(key) {
    None => default
    Some(s) =>
      @string.parse_int(s) catch {
        _ => raise InvalidArguments("invalid integer for " + key)
      }
  }
}

///|
fn Page::position(self : Page, offset : Int32, limit : Int32) -> Json {
  let next : Json = if self.more {
    Json::number((offset + self.rows.length()).to_double())
  } else {
    null
  }
  {
    "offset": offset,
    "limit": limit,
    "has_more": self.more,
    "next_offset": next,
  }
}

///|
fn sqlite_output(args : Args) -> Output raise {
  guard args.positionals.get(1) is Some(op) else {
    raise InvalidArguments("expected SQLite operation")
  }
  let allowed = ["--database"]
  let mut n = 2
  match op {
    "schema" => ()
    "histogram" | "crosstab" => allowed.push("--selection")
    "summarize" | "group-rows" => {
      allowed.append(["--selection", "--format"])
      if op == "group-rows" {
        allowed.append(["--group", "--offset", "--limit"])
      }
    }
    "compare" | "compare-schema" => {
      n = 3
      allowed.append(["--selection", "--after-database"])
      if op == "compare" {
        allowed.push("--format")
      }
    }
    "query" =>
      allowed.append(["--sql", "--parameters", "--max-rows", "--format"])
    "rows" | "related" | "referencing" => {
      allowed.append(["--selection", "--offset", "--limit", "--format"])
      if op == "rows" {
        allowed.push("--expected-database-sha256")
      }
    }
    _ => raise InvalidArguments("unknown SQLite operation")
  }
  args.check(n, allowed)
  let offset = args.int("--offset", 0)
  let limit = args.int("--limit", 100)
  require(
    offset >= 0 && offset <= 1000000 && limit >= 1 && limit <= 1000,
    "offset must be 0..1000000 and limit 1..1000",
  )
  let source = bundle(args.positionals[0], args.need("--database"))
  if n == 3 {
    let next = bundle(
      args.positionals[2],
      args.options.get("--after-database").unwrap_or(args.need("--database")),
    )
    let raw = read(args.need("--selection"), MaxSelection)
    return if op == "compare" {
      compare_rows(source, next, raw, args.csv())
    } else {
      compare_schema(source, next, raw)
    }
  }
  let hash = sha(source.data)
  if op == "query" {
    return query_output(
      source,
      read(args.need("--sql"), MaxSelection),
      read(args.need("--parameters"), MaxSelection),
      args.int("--max-rows", 1000),
      args.csv(),
    )
  }
  let context : Json = {
    "schema": "moonfort.sqlite-review.v1",
    "source": source.source,
    "operation": op,
    "sqlite_version": sqlite_version(),
    "meaning": "Read-only exploration of a supplied retained database copy; not authenticity, live state, execution, acceptance or promotion.",
  }
  if args.options.get("--expected-database-sha256") is Some(expected) {
    require(
      expected == hash,
      "row navigation database fingerprint does not match retained artifact",
    )
    obj(context)["expected_database_sha256"] = Json::string(expected)
  }
  let db = database(source.data)
  defer close(db.reader)
  let tables = db.inventory()
  if op == "schema" {
    obj(context)["object_count"] = Json::number(tables.length().to_double())
    return { context, body: pretty(merge(context, { "objects": tables })), }
  }
  let raw = read(args.need("--selection"), MaxSelection)
  if op == "histogram" || op == "crosstab" {
    return explore_output(db, source, op, raw)
  }
  if op == "summarize" || op == "group-rows" {
    return summarize(db, tables, source, raw, op, args, offset, limit)
  }
  let request = decode(raw)
  let result = navigate(db, tables, op, request, offset, limit, hash)
  let selection = result.selection
  let page = result.page
  let meta = merge(context, result.metadata)
  if op != "rows" {
    obj(meta)["relation_selection"] = request
  }
  let context = merge(
    merge(meta, {
      "selection_sha256": sha(raw),
      "selection_size_bytes": raw.length(),
      "selection": selection.recipe(),
      "locator": selection.identity(),
      "row_count": page.rows.length(),
      "ordering": "Explicit columns then unique locator; BINARY collation, ascending locator ties.",
    }),
    page.position(offset, limit),
  )
  let body = if args.csv() {
    rows_csv(selection.columns, page.rows)
  } else {
    pretty(merge(context, { "rows": page.rows }))
  }
  { context, body, }
}
