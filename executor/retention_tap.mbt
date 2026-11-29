///|
/// Receipt-bound TAP observations and their source context.
#derive(Debug, ToJson, FromJson)
pub(all) struct RetentionTapTable {
  binding : RetentionArtifactBinding
  file : @sandbox.ScratchEntry
  plan_count : Int32?
  test_count : Int32
  status_counts : Map[String, Int32]
  row_count : Int32
  failures_only : Bool
  skip_reason : String
  bailout : String?
  bailout_line : Int32?
  candidate_fingerprint : String
  candidate_size_bytes : Int32
  csv : String
}

///|
/// Convert retained flat TAP output without rerunning its producer.
pub async fn tabulate_retained_tap(
  binding : RetentionArtifactBinding,
  path : String,
  config : ExecutorConfig,
  failures_only~ : Bool = false,
) -> RetentionTapTable {
  let record = bound_artifact_record(binding, config)
  guard record.reviewable_files
    .filter(file => file.relative_path == path)
    .get(0)
    is Some(file) &&
    file.size_bytes <= 1048576L else {
    fail("TAP requires a retained file of at most 1 MiB")
  }
  let report = @tap.parse(
    @utf8.decode(export_retained_artifact(binding, path, config)),
  )
  let output = StringBuilder()
  let mut output_size = 0
  let write = fn(cells : Array[String]) -> Unit raise {
    let row = enriched_csv_record(cells)
    output_size += @utf8.encode(row).length()
    guard output_size <= 1048576 else { fail("TAP CSV exceeds 1 MiB") }
    output.write_string(row)
  }
  write([
    "test_number", "report_line", "status", "description", "directive", "reason",
    "diagnostics",
  ])
  let counts : Map[String, Int32] = {
    "passed": 0,
    "failed": 0,
    "skipped": 0,
    "todo": 0,
    "unexpected-pass": 0,
  }
  let mut row_count = 0
  for point in report.points {
    counts[point.status] = counts[point.status] + 1
    if !failures_only || point.status == "failed" {
      write([
        point.number.to_string(),
        point.report_line.to_string(),
        point.status,
        point.description,
        point.directive,
        point.reason,
        point.diagnostics.join("\n"),
      ])
      row_count += 1
    }
  }
  guard bound_artifact_record(binding, config) == record else {
    fail("retention changed during TAP projection")
  }
  let csv = output.to_string()
  let bytes = @utf8.encode(csv)
  let table : RetentionTapTable = {
    binding,
    file,
    plan_count: report.plan,
    test_count: report.points.length(),
    status_counts: counts,
    row_count,
    failures_only,
    skip_reason: report.skip_reason,
    bailout: report.bailout,
    bailout_line: report.bailout_line,
    candidate_fingerprint: @crypto.bytes_to_hex_string(@crypto.sha256(bytes)),
    candidate_size_bytes: bytes.length(),
    csv,
  }
  guard @utf8.encode(table.context().stringify()).length() + 1 <=
    config.limits.max_protocol_bytes else {
    fail("TAP context exceeds protocol budget")
  }
  table
}

///|
pub fn RetentionTapTable::context(self : RetentionTapTable) -> Json {
  {
    "derived_candidate": true,
    "derivation": "moonfort-tap-tests-csv-v1",
    "binding": self.binding.to_json(),
    "source_file": self.file.to_json(),
    "plan_count": match self.plan_count {
      Some(value) => ToJson::to_json(value)
      None => Json::null()
    },
    "test_count": ToJson::to_json(self.test_count),
    "status_counts": ToJson::to_json(self.status_counts),
    "row_count": ToJson::to_json(self.row_count),
    "failures_only": ToJson::to_json(self.failures_only),
    "skip_reason": ToJson::to_json(self.skip_reason),
    "bailout": match self.bailout {
      Some(value) => ToJson::to_json(value)
      None => Json::null()
    },
    "bailout_line": match self.bailout_line {
      Some(value) => ToJson::to_json(value)
      None => Json::null()
    },
    "plan_satisfied": ToJson::to_json(
      self.plan_count == Some(self.test_count) && self.bailout is None,
    ),
    "row_semantics": "top-level test points in original order; failures filter selects only failed status",
    "report_line_semantics": "one-based physical test line in original report",
    "diagnostic_semantics": "following comments and indented YAML blocks are opaque text; preamble and post-plan comments omitted",
    "candidate_fingerprint": ToJson::to_json(self.candidate_fingerprint),
    "candidate_size_bytes": ToJson::to_json(self.candidate_size_bytes),
  }
}

///|
pub extend RetentionTapTable with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend RetentionTapTable with ToJson::{to_json}

///|
pub extend RetentionTapTable with @moonbitlang/core/json.FromJson::{from_json}
