///|
using @js {type Value}

///|
using @dom {
  get,
  field,
  str,
  array,
  require,
  message,
  pretty,
  json,
  merge,
  arg,
  global,
  prop,
  set,
  call,
  invoke,
  value,
  clear,
  append,
  absent,
  text,
  obj,
  wait,
  task,
}

///|
let limits : Array[String] = [
  "wall_clock_ms", "cpu_seconds", "memory_mib", "disk_mib", "processes", "output_bytes",
]

///|
let editable : Array[String] = [
  "approval_id", "request_id", "workspace_id", "working_directory", "expires_at_ms",
]

///|
let fixed : Array[String] = [
  "protocol_version", "backend", "backend_config_id", "enforcement_requirement",
  "network", "allowed_egress", "allowed_commands",
]

///|
const MaxBytes = 65536

///|
const ArgumentLimit = "At most 256 individual arguments are supported"

///|
fn bytes(s : String) -> Int32 {
  @utf8.encode(s).length()
}

///|
fn keys(j : Json, expected : Array[String], label : String) -> Unit raise {
  guard j is Object(o) else { fail(label + " must be an object") }
  require(
    o.length() == expected.length() && expected.every(k => o.contains(k)),
    label + " has missing or unsupported fields",
  )
}

///|
fn identifier(s : String, label : String) -> Unit raise {
  require(
    s.length() > 0 &&
    s.length() <= 128 &&
    s.iter().all(c => c is ('A'..<='Z' | 'a'..<='z' | '0'..<='9' | '_' | '-')),
    label + " must be 1–128 letters, digits, underscores or hyphens",
  )
}

///|
fn valid(j : Json, label : String) -> Unit raise {
  require(
    j is String(s) && !s.contains("\u0000"),
    label + " must be a valid Unicode string without NUL",
  )
}

///|
fn decimal(s : String, n : Int32) -> Bool {
  !s.is_empty() &&
  s.length() <= n &&
  !s.has_prefix("0") &&
  s.iter().all(c => c is ('0'..<='9'))
}

///|
fn serialize(j : Json) -> String {
  pretty(j) + "\n"
}

///|
fn validate(request : Json, now : Int64?) -> Unit raise {
  keys(request, ["protocol_version", "grant"], "Request")
  require(
    get(request, "protocol_version") == 3,
    "Only ordinary v3 publication REQUEST templates are supported",
  )
  let g = get(request, "grant")
  keys(g, fixed + editable + ["limits", "command"], "Request grant")
  require(get(g, "protocol_version") == 3, "Grant protocol_version must be 3")
  for k in ["approval_id", "request_id", "workspace_id", "backend_config_id"] {
    identifier(field(g, k), k)
  }
  require(
    ["LocalOs", "MicroVm"].contains(field(g, "backend")),
    "An explicit supported backend is required",
  )
  require(
    ["RequireEnforced", "AllowDegraded"].contains(
      field(g, "enforcement_requirement"),
    ),
    "Explicit enforcement_requirement is required",
  )
  require(
    ["Deny", "AllowList", "Unrestricted"].contains(field(g, "network")),
    "Explicit network mode is required",
  )
  for k in ["allowed_egress", "allowed_commands"] {
    guard get(g, k) is Array(values) && values.length() <= 256 else {
      fail(k + " must be a bounded string array")
    }
    let seen = Set([])
    for v in values {
      valid(v, k)
      let s = str(v)
      require(!seen.contains(s), k + " must contain no duplicates")
      seen.insert(s)
      if k == "allowed_commands" {
        identifier(s, "allowed_commands entry")
      }
    }
  }
  let bounds = get(g, "limits")
  keys(bounds, limits, "limits")
  for k in limits {
    require(
      get(bounds, k) is Number(n, ..) &&
      n > 0.0 &&
      n <= 2147483647.0 &&
      n.to_int().to_double() == n,
      "limits." + k + " must be a positive Int32 integer",
    )
  }
  valid(get(g, "working_directory"), "working_directory")
  let dir = field(g, "working_directory")
  require(
    bytes(dir) <= 4096 &&
    (
      dir == "" ||
      dir.split("/").all(part => part != "" && part != "." && part != "..")
    ),
    "working_directory must be a safe workspace-relative directory",
  )
  guard get(g, "command") is Array(["Exec", cmd]) else {
    fail(
      "Only pre-tokenized Exec templates are supported; Shell is not authored here",
    )
  }
  keys(cmd, ["tool", "args"], "Exec command")
  let tool = field(cmd, "tool")
  identifier(tool, "Exec tool")
  require(tool != "shell-compat", "Shell compatibility is not authored here")
  require(
    array(g, "allowed_commands").contains(Json::string(tool)),
    "Exec tool must appear in the template allowed_commands",
  )
  guard get(cmd, "args") is Array(args) && args.length() <= 256 else {
    fail(ArgumentLimit)
  }
  for a in args {
    valid(a, "Argument")
    require(bytes(str(a)) <= MaxBytes, "Argument is too large")
  }
  let raw = field(g, "expires_at_ms")
  let expiry = @string.parse_int64(raw) catch { _ => -1L }
  require(
    (raw == "0" || decimal(raw, 19)) &&
    expiry >= 0L &&
    expiry.to_string() == raw,
    "expires_at_ms must be an exact nonnegative Int64 decimal string",
  )
  if now is Some(ms) {
    require(
      expiry > ms,
      "Request has expired; enter a future decimal-string expiry and preview again",
    )
  }
  require(
    bytes(serialize(request)) <= MaxBytes,
    "Request exceeds the 64 KiB authoring limit",
  )
}

///|
fn parse(raw : String) -> Json raise {
  require(bytes(raw) <= MaxBytes, "Template exceeds the 64 KiB authoring limit")
  let request = @json.parse(raw) catch {
    _ => fail("Template must be valid JSON")
  }
  validate(request, None)
  request
}

///|
pub fn runtime() -> Value {
  let result = obj()
  set(result, "parse", fn(raw : Value) -> Value {
    json(parse(text(raw))) catch {
      e => abort(message(e))
    }
  })
  set(result, "validate", fn(raw : Value, now : Value) -> Value {
    try {
      let ms = if absent(now) {
        None
      } else {
        Some(@string.parse_int64(call(@js.globalThis, "String", [now]).cast()))
      }
      validate(raw.to_json(), ms)
      raw
    } catch {
      e => abort(message(e))
    }
  })
  set(result, "mount", mount)
  result
}
