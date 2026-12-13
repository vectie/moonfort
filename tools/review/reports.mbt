///|
struct Comparison {
  rows : Array[Json]
  counts : Map[String, Int32]
  before : Json
  after : Json
  meaning : String
}

///|
#derive(Hash, Eq, Compare)
struct Identity {
  suite : Array[String]
  classname : String
  name : String
}

///|
fn group_cases(cases : Array[Json]) -> Map[Identity, Array[Json]] raise {
  let groups : Map[Identity, Array[Json]] = Map([])
  for entry in cases {
    let suite = fields(entry, "suite_path").map(str)
    let key : Identity = {
      suite,
      classname: text(entry, "classname"),
      name: text(entry, "name"),
    }
    if !groups.contains(key) {
      groups[key] = []
    }
    groups[key].push(entry)
  }
  groups
}

///|
fn junit_compare(a : Bytes, b : Bytes, changes : Bool) -> Comparison raise {
  let old = @junit.observations(@utf8.decode(a))
  let new_data = @junit.observations(@utf8.decode(b))
  let previous = group_cases(old)
  let current = group_cases(new_data)
  let keys = Set::from_array(
      previous.keys().to_array() + current.keys().to_array(),
    )
    .iter()
    .to_array()
  keys.mut_view().sort_by(compare_id)
  let counts = Map([])
  let rows : Array[Json] = []
  for key in keys {
    let before = previous.get(key).unwrap_or([])
    let after = current.get(key).unwrap_or([])
    let status = if before.length() > 1 || after.length() > 1 {
      "ambiguous-identity"
    } else if before.is_empty() {
      "added"
    } else if after.is_empty() {
      "removed"
    } else if get(before[0], "outcome") != get(after[0], "outcome") {
      "changed-outcome"
    } else if ["time", "file", "line", "status", "result", "diagnostics"].any(name => {
        get(before[0], name) != get(after[0], name)
      }) {
      "changed-details"
    } else {
      "unchanged"
    }
    counts[status] = counts.get(status).unwrap_or(0) + 1
    if !changes || status != "unchanged" {
      rows.push({
        "suite_path": key.suite,
        "classname": key.classname,
        "name": key.name,
        "status": status,
        "before": before,
        "after": after,
      })
    }
  }
  {
    rows,
    counts,
    before: { "testcase_count": old.length() },
    after: { "testcase_count": new_data.length() },
    meaning: "Reported outcomes matched by exact nested suite names, classname and name; duplicate identities are unpaired. Not execution, regression proof, acceptance or promotion.",
  }
}

///|
fn report_csv(kind : String, rows : Array[Json]) -> String raise {
  let out = StringBuilder()
  let coverage = kind == "coverage"
  let headings = if coverage {
    ["source_path", "source_line", "status", "comparison_basis"]
  } else {
    ["suite_path_json", "classname", "name", "status"]
  }
  out.write_string(csv_line(headings + ["before_json", "after_json"]))
  for row in rows {
    let values = if coverage {
      [
        text(row, "source_path"),
        field(row, "source_line").stringify(),
        text(row, "status"),
        text(row, "comparison_basis"),
      ]
    } else {
      [
        spaced(field(row, "suite_path")),
        text(row, "classname"),
        text(row, "name"),
        text(row, "status"),
      ]
    }
    for key in ["before", "after"] {
      let data = field(row, key)
      values.push(if coverage { data.stringify() } else { spaced(data) })
    }
    out.write_string(csv_line(values))
  }
  out.to_string()
}

///|
fn reports(kind : String, args : Args) -> Output raise {
  args.check(2, ["--report", "--after-report", "--changes-only", "--format"])
  let path = args.need("--report")
  let changes = args.options.contains("--changes-only")
  let old = bundle(args.positionals[0], path)
  let next = bundle(
    args.positionals[1],
    args.options.get("--after-report").unwrap_or(path),
  )
  let result = if kind == "coverage" {
    coverage_compare(old.data, next.data, changes)
  } else {
    junit_compare(old.data, next.data, changes)
  }
  let context : Json = {
    "schema": "moonfort." + kind + "-review.v1",
    "before": merge(old.source, result.before),
    "after": merge(next.source, result.after),
    "status_counts": result.counts,
    "row_count": result.rows.length(),
    "changes_only": changes,
    "meaning": result.meaning,
  }
  let body = if args.csv() {
    report_csv(kind, result.rows)
  } else {
    pretty(merge(context, { "rows": result.rows }))
  }
  { context, body, }
}

///|
fn compare_id(a : Identity, b : Identity) -> Int32 {
  for i in 0..<a.suite.length().min(b.suite.length()) {
    let c = lex(a.suite[i], b.suite[i])
    if c != 0 {
      return c
    }
  }
  if a.suite.length() != b.suite.length() {
    return a.suite.length().compare(b.suite.length())
  }
  if a.classname != b.classname {
    return lex(a.classname, b.classname)
  }
  lex(a.name, b.name)
}
