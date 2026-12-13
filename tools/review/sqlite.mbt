///|
type Reader

///|
struct Policy {
  mut allowed : Map[String, Set[String]]?
}

///|
struct Database {
  reader : Reader
  policy : Policy
}

///|
#derive(Eq, Debug)
enum Value {
  Nil
  Integer(Int64)
  Real(Double)
  Text(String)
  Blob(Bytes)
}

///|
extern "c" fn version_bytes() -> Bytes = "fort_sql_version"

///|
extern "c" fn new_reader() -> Reader = "fort_sql_open"

///|
#borrow(reader)
extern "c" fn close(reader : Reader) -> Unit = "fort_sql_close"

///|
#borrow(reader, data)
extern "c" fn start(reader : Reader, data : Bytes, csv : Bool) -> Bool = "fort_sql_start"

///|
#borrow(reader)
#owned(policy)
extern "c" fn restrict_reader(
  reader : Reader,
  callback : FuncRef[(Policy, Int32, Bytes, Bytes, Int32, Bool) -> Bool],
  policy : Policy,
) -> Bool = "fort_sql_guard"

///|
#borrow(reader)
extern "c" fn error_bytes(reader : Reader) -> Bytes = "fort_sql_error"

///|
#borrow(reader)
extern "c" fn finish(reader : Reader) -> Unit = "fort_sql_end"

///|
#borrow(reader, sql)
extern "c" fn prepare(reader : Reader, sql : Bytes, count : Int32) -> Int32 = "fort_sql_prepare"

///|
#borrow(reader, data)
extern "c" fn bind(
  reader : Reader,
  index : Int32,
  kind : Int32,
  integer : Int64,
  real : Double,
  data : Bytes,
) -> Int32 = "fort_sql_bind"

///|
#borrow(reader)
extern "c" fn step(reader : Reader) -> Int32 = "fort_sql_step"

///|
#borrow(reader)
extern "c" fn reset(reader : Reader) -> Int32 = "fort_sql_reset"

///|
#borrow(reader)
extern "c" fn column_count(reader : Reader) -> Int32 = "fort_sql_count"

///|
#borrow(reader)
extern "c" fn column_name(reader : Reader, i : Int32) -> Bytes = "fort_sql_name"

///|
#borrow(reader)
extern "c" fn column_type(reader : Reader, i : Int32) -> Int32 = "fort_sql_type"

///|
#borrow(reader)
extern "c" fn column_int(reader : Reader, i : Int32) -> Int64 = "fort_sql_int"

///|
#borrow(reader)
extern "c" fn column_real(reader : Reader, i : Int32) -> Double = "fort_sql_real"

///|
#borrow(reader)
extern "c" fn column_bytes(reader : Reader, i : Int32, blob : Bool) -> Bytes = "fort_sql_bytes"

///|
fn sqlite_version() -> String {
  @utf8.decode_lossy(version_bytes())
}

///|
fn Reader::error(self : Reader) -> String {
  @utf8.decode_lossy(error_bytes(self))
}

///|
/// SQLite authorizer action codes from sqlite3.h. Unknown actions fail closed.
fn authorize(
  policy : Policy,
  action : Int32,
  arg1 : Bytes,
  arg2 : Bytes,
  schema : Int32,
  direct : Bool,
) -> Bool {
  let a = @utf8.decode(arg1) catch { _ => return false }
  let b = @utf8.decode(arg2) catch { _ => return false }
  match action {
    21 => true // SQLITE_SELECT
    20 if direct =>
      match policy.allowed { // SQLITE_READ
        None => schema == 1
        Some(tables) =>
          (schema == 1 || (schema == 0 && b == "")) &&
          tables.get(a) is Some(columns) &&
          columns.contains(b)
      }
    19 =>
      policy.allowed is None &&
      ["table_list", "table_xinfo", "foreign_key_list"].contains(a)
    31 =>
      ["typeof", "instr"].contains(b) ||
      (
        policy.allowed is Some(_) &&
        ["count", "sum", "avg", "min", "max", "coalesce"].contains(b)
      )
    _ => false
  }
}

///|
fn Value::bind_to(self : Value, reader : Reader, i : Int32) -> Unit raise {
  let status = match self {
    Nil => bind(reader, i, 5, 0L, 0.0, b"")
    Integer(n) => bind(reader, i, 1, n, 0.0, b"")
    Real(n) => bind(reader, i, 2, 0L, n, b"")
    Text(s) => bind(reader, i, 3, 0L, 0.0, @utf8.encode(s))
    Blob(bytes) => bind(reader, i, 4, 0L, 0.0, bytes)
  }
  if status != 0 {
    refuse(reader.error())
  }
}

///|
fn Reader::begin(self : Reader, sql : String, count : Int32) -> Unit raise {
  require(!sql.contains("\u0000"), "SQL contains NUL")
  match prepare(self, @utf8.encode(sql), count) {
    1 => ()
    -1 => refuse("parameter count does not match statement")
    -2 => refuse("read-only query required")
    -3 => refuse("expected a single statement")
    _ => refuse(self.error())
  }
}

///|
fn Reader::column(self : Reader, i : Int32) -> Value raise {
  match column_type(self, i) {
    1 => Integer(column_int(self, i))
    2 => {
      let n = column_real(self, i)
      require(n.is_finite(), "nonfinite SQLite real is unsupported")
      Real(n)
    }
    3 => Text(@utf8.decode(column_bytes(self, i, false)))
    4 => Blob(column_bytes(self, i, true))
    5 => Nil
    _ => refuse("invalid SQLite storage class")
  }
}

///|
fn Database::scan(
  self : Database,
  sql : String,
  params : Array[Value],
  visit : (Array[Value]) -> Unit raise,
) -> Array[String] raise {
  let reader = self.reader
  defer finish(reader)
  reader.begin(sql, params.length())
  for i, value in params {
    value.bind_to(reader, i + 1)
  }
  let count = column_count(reader)
  require(count > 0, "SQL must return a result set")
  let names = []
  for i in 0..<count {
    names.push(@utf8.decode(column_name(reader, i)))
  }
  while true {
    match step(reader) {
      100 => {
        let row = []
        for i in 0..<count {
          row.push(reader.column(i))
        }
        visit(row)
      }
      101 => break
      _ => refuse(reader.error())
    }
  }
  names
}

///|
fn Database::query(
  self : Database,
  sql : String,
  params~ : Array[Value] = [],
) -> Array[Array[Value]] raise {
  let rows = []
  ignore(self.scan(sql, params, row => rows.push(row)))
  rows
}

///|
fn Reader::load_csv(
  self : Reader,
  headers : Array[String],
  records : Array[Array[String]],
) -> Unit raise {
  let columns = Array::makei(headers.length(), i => {
    "c" + (i + 1).to_string() + " TEXT"
  })
  {
    defer finish(self)
    self.begin("CREATE TABLE csv_data (" + columns.join(",") + ")", 0)
    if step(self) != 101 {
      refuse(self.error())
    }
  }
  defer finish(self)
  self.begin(
    "INSERT INTO csv_data VALUES (" + columns.map(_ => "?").join(",") + ")",
    columns.length(),
  )
  for row in records {
    for i, s in row {
      Value::Text(s).bind_to(self, i + 1)
    }
    if step(self) != 101 || reset(self) != 0 {
      refuse(self.error())
    }
  }
}

///|
fn database(bytes : Bytes, csv~ : Bool = false) -> Database raise {
  if !csv {
    require(
      bytes.length() >= 100 &&
      bytes.length() <= MaxReport &&
      bytes.has_prefix(b"SQLite format 3\x00"),
      "selected artifact is not a bounded SQLite 3 database",
    )
    require(
      bytes[18] == 1 && bytes[19] == 1,
      "requires a standalone rollback-journal database; WAL-mode files are unsupported",
    )
  }
  let reader = new_reader()
  require(
    start(reader, bytes, csv),
    "requires SQLite 3.37+ with deserialize support",
  )
  if csv {
    let (headers, rows) = csv_records(bytes)
    reader.load_csv(headers, rows)
  }
  let policy : Policy = { allowed: None, }
  require(
    restrict_reader(
      reader,
      fn(p, x, y, z, a, b) { authorize(p, x, y, z, a, b) },
      policy,
    ),
    "could not initialize the read-only SQLite policy",
  )
  { reader, policy, }
}
