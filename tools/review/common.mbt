///|
const MaxReport = 1048576

///|
const MaxOutput = 16777216

///|
const MaxBundle = 20971520

///|
fn require(condition : Bool, message : String) -> Unit raise {
  guard condition else { refuse(message) }
}

///|
fn sha(data : Bytes) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(data))
}

///|
fn read(path : String, maximum : Int32) -> Bytes raise {
  let f = @fs.open(path, mode=ReadOnly)
  defer f.close()
  let size = f.size()
  require(size >= 0L && size <= maximum.to_int64(), "input exceeds byte bound")
  let bytes = f.read_exactly(size.to_int())
  let extra : FixedArray[Byte] = [0]
  require(f.read_into(extra.mut_view()) == 0, "input changed while reading")
  bytes
}

///|
fn decode(data : Bytes) -> Json raise {
  let value = @json.parse(
    @utf8.decode(data),
    reject_duplicate_keys=true,
    preserve_number_repr=true,
  )
  check_finite(value)
  value
}

///|
fn check_finite(value : Json) -> Unit raise {
  match value {
    Number(n, ..) => require(n.is_finite(), "nonfinite JSON number")
    Array(items) =>
      for item in items {
        check_finite(item)
      }
    Object(fields) =>
      for _, item in fields {
        check_finite(item)
      }
    _ => ()
  }
}

///|
fn obj(value : Json) -> Map[String, Json] raise {
  guard value is Object(fields) else { refuse("expected object") }
  fields
}

///|
fn array(value : Json) -> Array[Json] raise {
  guard value is Array(items) else { refuse("expected array") }
  items
}

///|
fn field(value : Json, key : String) -> Json raise {
  guard value is Object(fields) && fields.get(key) is Some(v) else {
    refuse("missing field: " + key)
  }
  v
}

///|
fn get(value : Json, key : String, default~ : Json = null) -> Json {
  if value is Object(fields) {
    fields.get(key).unwrap_or(default)
  } else {
    default
  }
}

///|
fn str(value : Json) -> String raise {
  guard value is String(s) else { refuse("expected string") }
  s
}

///|
fn text(value : Json, key : String) -> String raise {
  str(field(value, key))
}

///|
fn fields(value : Json, key : String) -> Array[Json] raise {
  array(field(value, key))
}

///|
fn keys(
  value : Json,
  required : Array[String],
  optional~ : Array[String] = [],
  msg~ : String = "missing or unexpected field",
) -> Unit raise {
  let map = obj(value)
  require(
    required.all(k => map.contains(k)) &&
    map.keys().all(k => required.contains(k) || optional.contains(k)),
    msg,
  )
}

///|
fn merge(value : Json, extra : Json) -> Json raise {
  let result = obj(value).copy()
  for k, v in obj(extra) {
    result[k] = v
  }
  Json::object(result)
}

///|
fn number(
  value : Json,
  key : String,
  max~ : Int64 = 9223372036854775807L,
) -> Int64 raise {
  let s = match value {
    Number(_, repr~) => repr.unwrap_or(value.stringify())
    String(s) => s
    _ => refuse("invalid " + key)
  }
  require(
    !s.is_empty() &&
    s.iter().all(c => c >= '0' && c <= '9') &&
    (s == "0" || !s.has_prefix("0")),
    "invalid " + key,
  )
  let n = @string.parse_int64(s)
  require(n >= 0L && n <= max, "out of range " + key)
  n
}

///|
fn integer(value : Json, key : String) -> Int32 raise {
  guard value is Number(_, ..) else { refuse("integer required: " + key) }
  number(value, key, max=2147483647L).to_int()
}

///|
fn csv_line(values : Array[String]) -> String {
  values.map(s => "\"" + s.replace_all(old="\"", new="\"\"") + "\"").join(",") +
  "\r\n"
}

///|
fn pretty(value : Json) -> String {
  value.stringify(indent=2) + "\n"
}

///|
struct Output {
  context : Json
  body : String
}

///|
fn Output::sidecar(self : Output) -> String raise {
  let data = @utf8.encode(self.body)
  require(data.length() <= MaxOutput, "comparison exceeds 16 MiB output limit")
  pretty(
    merge(self.context, {
      "candidate_sha256": sha(data),
      "candidate_size_bytes": data.length(),
    }),
  )
}

///|
struct Args {
  positionals : Array[String]
  options : Map[String, String]
}

///|
suberror UsageError {
  InvalidArguments(String)
}

///|
fn check_argument(ok : Bool, reason : String) -> Unit raise {
  guard ok else { raise InvalidArguments(reason) }
}

///|
fn parse_args(argv : Array[String]) -> Args raise {
  let positionals = []
  let options = Map([])
  let mut i = 0
  while i < argv.length() {
    let key = argv[i]
    if key.has_prefix("--") {
      check_argument(!options.contains(key), "duplicate option " + key)
      if key == "--changes-only" {
        options[key] = "true"
      } else {
        i += 1
        guard argv.get(i) is Some(value) && !value.has_prefix("--") else {
          raise InvalidArguments("missing value for " + key)
        }
        options[key] = value
      }
    } else {
      positionals.push(key)
    }
    i += 1
  }
  let format = options.get("--format").unwrap_or("json")
  check_argument(format == "json" || format == "csv", "expected json or csv")
  { positionals, options, }
}

///|
fn Args::check(self : Args, n : Int32, allowed : Array[String]) -> Unit raise {
  check_argument(self.positionals.length() == n, "wrong number of arguments")
  for key, _ in self.options {
    check_argument(allowed.contains(key), "unsupported option " + key)
  }
}

///|
fn Args::need(self : Args, key : String) -> String raise {
  guard self.options.get(key) is Some(v) else {
    raise InvalidArguments("missing " + key)
  }
  v
}

///|
fn Args::csv(self : Args) -> Bool {
  self.options.get("--format") == Some("csv")
}

///|
/// Portable review formats sort Unicode scalars lexicographically.
/// MoonBit's default String ordering compares the lengths first.
fn lex(a : String, b : String) -> Int32 {
  let left = a.iter()
  let right = b.iter()
  while true {
    match (left.next(), right.next()) {
      (None, None) => return 0
      (None, _) => return -1
      (_, None) => return 1
      (Some(x), Some(y)) => if x != y { return x.compare(y) }
    }
  }
  0
}

///|
fn spaced(value : Json) -> String {
  match value {
    Array(values) => "[" + values.map(spaced).join(", ") + "]"
    Object(map) =>
      "{" +
      map
      .to_array()
      .map(kv => Json::string(kv.0).stringify() + ": " + spaced(kv.1))
      .join(", ") +
      "}"
    _ => value.stringify()
  }
}

///|
fn[T] refuse(message : String) -> T raise {
  raise Failure(message)
}
