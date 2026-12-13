///|
/// Only read the stored members of a MoonFort review archive. Never extract
/// names, follow source paths, or open anything named by the manifest.
struct Bundle {
  data : Bytes
  source : Json
}

///|
fn little(raw : Bytes, at : Int32, n~ : Int32 = 4) -> UInt32 raise {
  require(at >= 0 && at <= raw.length() - n, "truncated ZIP header")
  let mut v = 0U
  for i in 0..<n {
    v = v | (raw[at + i].to_uint() << (8 * i))
  }
  v
}

///|
fn word(raw : Bytes, at : Int32) -> Int32 raise {
  little(raw, at, n=2).reinterpret_as_int()
}

///|
fn index(raw : Bytes, at : Int32) -> Int32 raise {
  let n = little(raw, at)
  require(n <= raw.length().reinterpret_as_uint(), "invalid ZIP size or offset")
  n.reinterpret_as_int()
}

///|
fn crc32(bytes : Bytes) -> UInt32 {
  let mut crc = 0xffffffffU
  for byte in bytes {
    crc = crc ^ byte.to_uint()
    for _ in 0..<8 {
      crc = if (crc & 1U) == 1U { (crc >> 1) ^ 0xedb88320U } else { crc >> 1 }
    }
  }
  crc ^ 0xffffffffU
}

///|
fn stored(raw : Bytes) -> Map[String, Bytes] raise {
  let end = raw.length() - 22
  require(
    end >= 0 &&
    little(raw, end) == 0x06054b50U &&
    little(raw, end + 4) == 0U &&
    word(raw, end + 20) == 0,
    "expected single stored product ZIP",
  )
  let count = word(raw, end + 10)
  require(
    count >= 2 && count <= 201 && word(raw, end + 8) == count,
    "bundle requires manifest and 1..200 files",
  )
  let start = index(raw, end + 16)
  require(start + index(raw, end + 12) == end, "invalid ZIP directory")
  let mut pos = start
  let members = Map([])
  let mut total = 0
  let ranges : Array[(Int32, Int32)] = []
  for _ in 0..<count {
    require(little(raw, pos) == 0x02014b50U, "invalid ZIP item")
    let flags = word(raw, pos + 8)
    require(
      (flags & 1) == 0 && word(raw, pos + 10) == 0 && word(raw, pos + 34) == 0,
      "only unencrypted stored product bundle members are supported",
    )
    let n = index(raw, pos + 24)
    total += n
    require(
      n <= MaxOutput &&
      total <= MaxReport + MaxOutput &&
      index(raw, pos + 20) == n,
      "bundle member exceeds bound",
    )
    let len = word(raw, pos + 28)
    let next = pos + 46 + len + word(raw, pos + 30) + word(raw, pos + 32)
    require(next <= end, "invalid ZIP directory record")
    let name = @utf8.decode(raw[pos + 46:pos + 46 + len])
    require(
      !members.contains(name) && !name.has_suffix("/"),
      "duplicate or directory member",
    )
    let header = index(raw, pos + 42)
    require(
      little(raw, header) == 0x04034b50U &&
      word(raw, header + 6) == flags &&
      word(raw, header + 8) == 0 &&
      word(raw, header + 26) == len,
      "invalid ZIP header header",
    )
    let offset = header + 30 + len + word(raw, header + 28)
    require(
      offset + n <= start &&
      @utf8.decode(raw[header + 30:header + 30 + len]) == name,
      "inconsistent ZIP name or size",
    )
    for (a, b) in ranges {
      require(offset + n <= a || header >= b, "overlapping ZIP members")
    }
    ranges.push((header, offset + n))
    let data = raw[offset:offset + n].to_owned()
    require(crc32(data) == little(raw, pos + 16), "ZIP checksum mismatch")
    members[name] = data
    pos = next
  }
  require(pos == end, "unexpected ZIP directory bytes")
  members
}

///|
fn relative(name : String) -> String raise {
  require(
    @utf8.encode(name).length() <= 4096 &&
    !name.contains("\\") &&
    !name.contains("\u0000"),
    "invalid relative artifact path",
  )
  for part in name.split("/") {
    require(
      part != "" && part != "." && part != "..",
      "unsafe relative artifact path",
    )
  }
  name
}

///|
fn digest(value : String) -> String raise {
  require(
    value.length() == 64 &&
    value.iter().all(c => (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')),
    "invalid SHA-256",
  )
  value
}

///|
fn bundle(path : String, artifact : String) -> Bundle raise {
  let report = relative(artifact)
  let raw = read(path, MaxBundle)
  let members = stored(raw)
  guard members.get("manifest.json") is Some(manifest_raw) else {
    refuse("missing manifest")
  }
  require(manifest_raw.length() <= MaxReport, "manifest exceeds 1 MiB")
  let manifest = decode(manifest_raw)
  require(
    integer(field(manifest, "format_version"), "format_version") == 1 &&
    text(manifest, "purpose") == "Review copy only; not approval or promotion",
    "unsupported bundle manifest",
  )
  let binding = field(manifest, "binding")
  keys(
    binding,
    [
      "protocol_version", "retention_id", "workspace_id", "approval_digest", "command_digest",
    ],
    msg="invalid retained receipt binding",
  )
  require(
    integer(field(binding, "protocol_version"), "protocol_version") == 1,
    "unsupported binding protocol",
  )
  for key in ["retention_id", "workspace_id"] {
    let id = text(binding, key)
    require(
      !id.trim().is_empty() && id.iter().count() <= 4096,
      "invalid receipt identity",
    )
  }
  for key in ["approval_digest", "command_digest"] {
    ignore(digest(text(binding, key)))
  }
  ignore(number(field(manifest, "expires_at_ms"), "source expiry"))
  let files = fields(manifest, "files")
  require(
    files.length() >= 1 && files.length() <= 200,
    "invalid bundle inventory",
  )
  members.remove("manifest.json")
  let mut total = 0
  let mut selected = None
  for file in files {
    let name = relative(text(file, "relative_path"))
    let key = "artifacts/" + name
    require(text(file, "kind") == "RegularFile", "nonregular artifact")
    let n = number(
      field(file, "size_bytes"),
      "artifact size",
      max=MaxOutput.to_int64(),
    ).to_int()
    total += n
    require(total <= MaxOutput, "combined artifacts exceed 16 MiB")
    guard members.get(key) is Some(data) && data.length() == n else {
      refuse("missing or wrong-size artifact")
    }
    members.remove(key)
    require(
      sha(data) == digest(text(file, "fingerprint")),
      "artifact fingerprint mismatch: " + key,
    )
    if report == name {
      require(n <= MaxReport, "selected artifact exceeds 1 MiB")
      let source : Json = {
        "bundle_sha256": sha(raw),
        "manifest_sha256": sha(manifest_raw),
        "binding": binding,
        "expires_at_ms": field(manifest, "expires_at_ms"),
        "source_file": file,
        "consistency": "all bundled artifact bytes verified; not authenticated",
      }
      selected = Some(Bundle::{ data, source, })
    }
  }
  require(members.is_empty(), "unexpected bundle member")
  require(
    total.to_int64() == number(field(manifest, "total_bytes"), "total bytes"),
    "bundle byte total mismatch",
  )
  guard selected is Some(value) else {
    refuse("selected report not in review bundle")
  }
  value
}
