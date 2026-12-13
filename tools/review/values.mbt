///|
const MaxSelection = 65536

///|
fn real_string(n : Double) -> String {
  let sign = if n.reinterpret_as_uint64() >> 63 == 1UL { "-" } else { "" }
  if n == 0.0 {
    return sign + "0.0"
  }
  let raw = n.abs().to_string().split("e").to_array()
  let exponent = if raw.length() > 1 {
    let e = raw[1]
    @string.parse_int(if e.has_prefix("+") { e[1:] } else { e }) catch {
      _ => 0
    }
  } else {
    0
  }
  let parts = raw[0].split(".").to_array()
  let all = raw[0].to_owned().replace_all(old=".", new="")
  let mut start = 0
  while start < all.length() - 1 && all[start] == 48 {
    start += 1
  }
  let mut end = all.length()
  while end > start + 1 && all[end - 1] == 48 {
    end -= 1
  }
  let digits = all[start:end].to_owned()
  let e = exponent + parts[0].length() - 1 - start
  if e < -4 || e >= 16 {
    let mantissa = if digits.length() == 1 {
      digits
    } else {
      digits[:1].to_owned() + "." + digits[1:].to_owned()
    }
    return sign +
      mantissa +
      (if e < 0 { "e-" } else { "e+" }) +
      (if e.abs() < 10 { "0" } else { "" }) +
      e.abs().to_string()
  }
  if e < 0 {
    return sign + "0." + "0".repeat(-e - 1) + digits
  }
  if digits.length() <= e + 1 {
    return sign + digits + "0".repeat(e + 1 - digits.length()) + ".0"
  }
  sign + digits[:e + 1].to_owned() + "." + digits[e + 1:].to_owned()
}

///|
fn Value::cell(self : Value) -> Json {
  match self {
    Nil => { "type": "null", "value": null }
    Integer(n) => { "type": "integer", "value": n.to_string() }
    Real(n) => { "type": "real", "value": real_string(n) }
    Text(s) => { "type": "text", "value": s }
    Blob(data) => { "type": "blob", "value": @base64.encode(data) }
  }
}

///|
fn Value::string(self : Value) -> String raise {
  guard self is Text(s) else { refuse("expected SQLite text") }
  s
}

///|
fn Value::int(self : Value) -> Int32 raise {
  guard self is Integer(n) && n >= 0L && n <= 2147483647L else {
    refuse("invalid SQLite metadata")
  }
  n.to_int()
}

///|
fn Value::optional(self : Value) -> Json raise {
  if self is Nil {
    null
  } else {
    Json::string(self.string())
  }
}

///|
fn parameter(typed : Json) -> Value raise {
  keys(typed, ["type", "value"])
  let kind = text(typed, "type")
  let data = field(typed, "value")
  if kind == "null" {
    require(data == null, "null filter value must be null")
    return Nil
  }
  let s = str(data)
  match kind {
    "text" => Text(s)
    "integer" => {
      require(s.length() <= 20, "invalid integer filter")
      let n = @string.parse_int64(s)
      require(n.to_string() == s, "invalid integer filter")
      Integer(n)
    }
    "real" => {
      require(s.length() <= 64 && s.trim() == s, "invalid real filter")
      guard @json.parse(s) is Number(n, ..) && n.is_finite() else {
        refuse("invalid real filter")
      }
      Real(n)
    }
    "blob" => {
      let b = @base64.decode(s)
      require(@base64.encode(b) == s, "blob filter requires canonical base64")
      Blob(b)
    }
    _ => refuse("unsupported filter storage type")
  }
}

///|
fn csv_records(bytes : Bytes) -> (Array[String], Array[Array[String]]) raise {
  require(bytes.length() <= MaxReport, "CSV exceeds retained report bound")
  let s = @utf8.decode(bytes)
  let chars = s.strip_prefix("\uFEFF").unwrap_or(s[:]).to_array()
  let records : Array[Array[String]] = []
  let mut row = []
  let mut buffer = StringBuilder()
  let mut in_quote = false
  let mut closed = false
  let mut started = false
  let mut i = 0
  while i < chars.length() {
    let c = chars[i]
    i += 1
    if in_quote {
      if c == '"' {
        if chars.get(i) == Some('"') {
          i += 1
          buffer.write_char('"')
        } else {
          in_quote = false
          closed = true
        }
      } else {
        buffer.write_char(c)
      }
    } else if c == ',' || c == '\r' || c == '\n' {
      if c == ',' || started || !row.is_empty() {
        row.push(buffer.to_string())
      }
      buffer = StringBuilder()
      started = false
      closed = false
      if c != ',' {
        if c == '\r' && chars.get(i) == Some('\n') {
          i += 1
        }
        records.push(row)
        row = []
      }
    } else {
      require(!closed, "cannot read CSV after closing quote")
      if c == '"' && !started {
        in_quote = true
      } else {
        buffer.write_char(c)
      }
      started = true
    }
  }
  require(!in_quote, "unterminated CSV quote")
  if started || !row.is_empty() {
    row.push(buffer.to_string())
    records.push(row)
  }
  guard records.get(0) is Some(header) &&
    header.length() >= 1 &&
    header.length() <= 128 else {
    refuse("CSV requires a header with 1..128 columns")
  }
  for record in records {
    for value in record {
      require(
        value.iter().count() <= 131072,
        "CSV field exceeds 131072 characters",
      )
    }
    require(
      record.length() == header.length(),
      "CSV record width does not match header",
    )
  }
  (header, records[1:].to_owned())
}
