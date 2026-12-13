///|
/// Keep opaque suite names separate for the portable comparison. Joining
/// names with a display delimiter would collapse distinct identities.
pub fn observations(text : String) -> Array[Json] raise {
  let root = parse_xml(text, review=true)
  guard root.name == "testsuite" || root.name == "testsuites" else {
    fail("JUnit root must be testsuites or testsuite")
  }
  let rows : Array[Json] = []
  fn visit(suite : XmlElement, path : Array[String]) -> Unit raise {
    let names = if suite.name == "testsuite" {
      path + [suite.attrs.get("name").unwrap_or("")]
    } else {
      path
    }
    for node in suite.children {
      match node.name {
        "testsuite" => visit(node, names)
        "testcase" if suite.name == "testsuite" => {
          guard rows.length() < 10000 else {
            fail("JUnit exceeds 10000 testcases")
          }
          guard node.attrs.get("name") is Some(name) else {
            fail("testcase requires a name")
          }
          let attrs = fn(key : String) { node.attrs.get(key).unwrap_or("") }
          let status = attrs("status")
          let result = attrs("result")
          guard ["", "run", "notrun"].contains(status) &&
            ["", "completed", "suppressed", "skipped"].contains(result) else {
            fail("unsupported testcase status/result")
          }
          guard !(status == "notrun" && result == "completed") else {
            fail("contradictory testcase status/result")
          }
          let diagnostics : Array[Json] = []
          let kinds = Set([])
          for item in node.children {
            match item.name {
              "failure" | "error" | "skipped" => {
                guard item.children.is_empty() else {
                  fail("nested testcase outcome")
                }
                kinds.insert(item.name)
                diagnostics.push({
                  "kind": item.name,
                  "type": item.attrs.get("type").unwrap_or(""),
                  "message": item.attrs.get("message").unwrap_or(""),
                  "text": item.text,
                })
              }
              "properties" | "system-out" | "system-err" => junit_metadata(item)
              _ => fail("unsupported JUnit element: " + item.name)
            }
          }
          let skipped = kinds.contains("skipped") ||
            status == "notrun" ||
            result == "suppressed" ||
            result == "skipped"
          guard !(skipped &&
            (kinds.contains("error") || kinds.contains("failure"))) else {
            fail("contradictory skipped/failing testcase")
          }
          let outcome = if skipped {
            "skipped"
          } else if kinds.contains("error") {
            "error"
          } else if kinds.contains("failure") {
            "failed"
          } else {
            "passed"
          }
          rows.push({
            "suite_path": names,
            "classname": attrs("classname"),
            "name": name,
            "source_line": node.line,
            "test_index": rows.length() + 1,
            "time": attrs("time"),
            "file": attrs("file"),
            "line": attrs("line"),
            "status": status,
            "result": result,
            "diagnostics": diagnostics,
            "outcome": outcome,
          })
        }
        "properties" | "system-out" | "system-err" if suite.name == "testsuite" =>
          junit_metadata(node)
        _ => fail("unsupported JUnit element: " + node.name)
      }
    }
  }
  visit(root, [])
  rows
}
