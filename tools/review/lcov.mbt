///|
struct Observation {
  record : Int32
  report_line : Int32
  test_name : String
  hits : Int32
  checksum : String?
}

///|
struct Coverage {
  groups : Map[(String, Int32), Array[Observation]]
  stats : Json
}

///|
fn digits(s : String) -> Int32 raise {
  require(
    !s.is_empty() && s.iter().all(c => c >= '0' && c <= '9'),
    "invalid LCOV number",
  )
  @string.parse_int(s)
}

///|
fn lcov(data : Bytes) -> Coverage raise {
  let source = @utf8.decode(data).replace_all(old="\r\n", new="\n")
  require(
    !source.contains("\u0000") && !source.contains("\r"),
    "LCOV requires LF or CRLF text without NUL",
  )
  let lines = source.split("\n").to_array()
  if lines.last() == Some("") {
    ignore(lines.pop())
  }
  let mut path = ""
  let mut test_name = ""
  let mut pending = false
  let mut records = 0
  let mut count = 0
  let groups : Map[(String, Int32), Array[Observation]] = Map([])
  let observations : Map[Int32, Observation] = Map([])
  let counters : Map[String, Int32] = Map([])
  for i, line in lines {
    require(
      !line.is_empty() && line.iter().count() <= 16384,
      "empty or oversized LCOV line",
    )
    if line == "end_of_record" {
      require(path != "", "unexpected record terminator")
      let hits = observations.values().filter(o => o.hits > 0).count()
      for (key, n) in [("LF", observations.length()), ("LH", hits)] {
        require(
          counters.get(key).unwrap_or(n) == n,
          "LCOV " + key + " counter mismatch",
        )
      }
      for number, observation in observations {
        let key = (path, number)
        if !groups.contains(key) {
          groups[key] = []
        }
        groups[key].push(observation)
      }
      observations.clear()
      counters.clear()
      path = ""
      test_name = ""
      pending = false
      continue
    }
    guard line.find(":") is Some(at) else {
      refuse("unknown or misplaced LCOV record")
    }
    let tag = line[:at].to_owned()
    let value = line[at + 1:].to_owned()
    match tag {
      "TN" => {
        require(path == "" && !pending, "misplaced TN")
        test_name = value
        pending = true
      }
      "SF" => {
        require(value != "" && path == "", "misplaced or empty SF")
        records += 1
        require(records <= 1000, "LCOV exceeds 1000 records")
        path = value
      }
      _ if path == "" => refuse("unknown or misplaced LCOV record")
      "DA" => {
        let parts = value.split(",").map(s => s.to_owned()).to_array()
        require(
          parts.length() == 2 || parts.length() == 3,
          "invalid DA observation",
        )
        let number = digits(parts[0])
        let hits = digits(parts[1])
        require(
          number > 0 && !observations.contains(number),
          "invalid or duplicate DA source line",
        )
        let checksum = parts.get(2)
        require(checksum != Some(""), "empty DA checksum")
        count += 1
        require(count <= 10000, "LCOV exceeds 10000 line observations")
        observations[number] = {
          record: records,
          report_line: i + 1,
          test_name,
          hits,
          checksum,
        }
      }
      "LF" | "LH" => {
        require(!counters.contains(tag), "duplicate LCOV counter")
        counters[tag] = digits(value)
      }
      "FN" | "FNDA" | "FNF" | "FNH" | "BRDA" | "BRF" | "BRH" => ()
      _ => refuse("unsupported LCOV tag: " + tag)
    }
  }
  require(
    path == "" && !pending && records > 0,
    "incomplete or empty LCOV report",
  )
  {
    groups,
    stats: {
      "record_count": records,
      "line_observation_count": count,
      "coordinate_count": groups.length(),
    },
  }
}

///|
#derive(ToJson)
struct Aggregate {
  covered : Bool
  reported_hits_sum : Double
  checksums : Array[String]
  missing_checksum_count : Int32
  observations : Array[Observation]
}

///|
fn aggregate(observations : Array[Observation]) -> Aggregate {
  let values = Set([])
  let mut sum = 0.0
  let mut missing = 0
  for o in observations {
    sum += o.hits.to_double()
    match o.checksum {
      Some(s) => values.insert(s)
      None => missing += 1
    }
  }
  let checksums = values.iter().to_array()
  checksums.mut_view().sort_by(lex)
  {
    covered: sum > 0.0,
    reported_hits_sum: sum,
    checksums,
    missing_checksum_count: missing,
    observations,
  }
}

///|
fn Aggregate::json(self : Aggregate) -> Json {
  if self.observations.is_empty() {
    null
  } else {
    ToJson::to_json(self)
  }
}

///|
fn coverage_delta(a : Aggregate, b : Aggregate) -> (String, String) {
  if a.checksums.length() > 1 || b.checksums.length() > 1 {
    return ("checksum-conflict", "inconsistent-reported-source")
  }
  let both = !a.checksums.is_empty() && !b.checksums.is_empty()
  if both && a.checksums != b.checksums {
    return ("source-changed", "different-reported-checksum")
  }
  let basis = if both &&
    a.missing_checksum_count == 0 &&
    b.missing_checksum_count == 0 {
    "same-reported-checksum"
  } else {
    "coordinate-only"
  }
  let status = if a.observations.is_empty() {
    if b.covered {
      "added-covered"
    } else {
      "added-uncovered"
    }
  } else if b.observations.is_empty() {
    if a.covered {
      "removed-covered"
    } else {
      "removed-uncovered"
    }
  } else if a.covered && !b.covered {
    "covered-to-uncovered"
  } else if !a.covered && b.covered {
    "uncovered-to-covered"
  } else if b.covered {
    "still-covered"
  } else {
    "still-uncovered"
  }
  (status, basis)
}

///|
fn coverage_compare(a : Bytes, b : Bytes, changes : Bool) -> Comparison raise {
  let old = lcov(a)
  let new_data = lcov(b)
  let keys = Set::from_array(
      old.groups.keys().to_array() + new_data.groups.keys().to_array(),
    )
    .iter()
    .to_array()
  keys
  .mut_view()
  .sort_by(fn(a, b) {
    if a.0 == b.0 {
      a.1.compare(b.1)
    } else {
      lex(a.0, b.0)
    }
  })
  let rows : Array[Json] = []
  let counts = Map([])
  for key in keys {
    let before = aggregate(old.groups.get(key).unwrap_or([]))
    let after = aggregate(new_data.groups.get(key).unwrap_or([]))
    let (status, basis) = coverage_delta(before, after)
    counts[status] = counts.get(status).unwrap_or(0) + 1
    if !changes || !status.has_prefix("still-") {
      rows.push({
        "source_path": key.0,
        "source_line": key.1,
        "status": status,
        "comparison_basis": basis,
        "before": before.json(),
        "after": after.json(),
      })
    }
  }
  {
    rows,
    counts,
    before: old.stats,
    after: new_data.stats,
    meaning: "Reported line observations at opaque path/line coordinates; not code-equivalent regression proof, test execution, acceptance, or promotion.",
  }
}

///|
impl ToJson for Observation with fn to_json(self) {
  {
    "record": self.record,
    "report_line": self.report_line,
    "test_name": self.test_name,
    "hits": self.hits,
    "checksum": self.checksum.map(Json::string).unwrap_or(null),
  }
}
