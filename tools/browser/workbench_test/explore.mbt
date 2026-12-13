///|
async fn members(b : Browser, index : Int32, column : Int32) -> Unit {
  fire(child(child(child(table(b), index), column), 0))
}

///|
async fn explore(s : Session) -> Unit {
  let b = s.ui
  choose(b, "categories")
  b.input("rowAxis", "category")
  b.input("columnAxis", "channel")
  ignore(filter(b, "included", "integer", "1"))
  b.click("crosstab")
  b.require_text("status", "6 matching rows")
  assert_true(b.disabled("downloadCsv") && b.disabled("downloadJson"))
  let n = b.downloads.length()
  b.click("downloadJson")
  assert_eq(b.downloads.length(), n)
  let matrix = snapshot(b)
  assert_eq(matrix[0], ["category / channel", "text: A", "text: B", "Total"])
  assert_eq(matrix.last().unwrap(), ["Total", "5", "1", "6"])
  assert_true(b.disabled("next") && b.disabled("previous"))
  for
    (key, column, ids) in [
      ("null: NULL", 1, ["1", "7"]),
      ("text: NULL", 1, ["2"]),
      ("integer: 7", 1, ["3"]),
      ("text: 7", 1, ["4"]),
      ("text: NULL", 2, []),
    ] {
    let i = matrix.map(r => r[0]).search(key).unwrap()
    members(b, i, column)
    assert_eq(
      snapshot(b)[1:].to_owned().map(r => r[0]),
      ids.map(x => "integer: " + x),
    )
    b.require_text("status", "exact member rows")
    assert_true(b.disabled("next") && b.disabled("previous"))
    let record = saved(b)
    assert_eq(array(record, "rows").length(), ids.length())
    assert_true(
      get(record, "cells") == null &&
      field(record, "cell_label") != "" &&
      field(record, "scope").contains("member selection"),
    )
    if ids.is_empty() {
      assert_eq(displayed(b, format="csv").split("\r\n").count(), 2)
    }
    b.click("back")
    b.require_text("status", "6 matching rows")
  }
  b.click("back")
  b.require_text("status", "<img onerror=alert(1)>")
  choose(b, "categories")
  b.input("rowAxis", "category")
  b.input("columnAxis", "category")
  b.click("crosstab")
  b.require_text("status", "distinct stored columns")
  choose(b, "measurements")
  b.input("numericColumn", "latency")
  let row = filter(b, "included", "integer", "1")
  let box = child(child(row, 2), 1)
  clear(b.el("boundaries"))
  for
    (kind, v) in [
      ("integer", "0"),
      ("real", "1.5"),
      ("integer", "10"),
      ("integer", "9007199254740992"),
      ("integer", "9007199254740993"),
    ] {
    b.click("addBoundary")
    let typed = child(children(b.el("boundaries")).last().unwrap(), 0)
    set(child(typed, 0), "value", kind)
    set(child(typed, 1), "value", v)
  }
  b.click("addBoundary")
  fire(child(children(b.el("boundaries")).last().unwrap(), 1))
  assert_eq(children(b.el("boundaries")).length(), 5)
  b.click("histogram")
  b.require_text("status", "11 matching rows · 8 numeric · 3 excluded")
  assert_true(b.disabled("downloadCsv") && b.disabled("downloadJson"))
  let original = snapshot(b)
  assert_eq(original[1:10].to_owned().map(r => r[1]), [
    "1", "1", "1", "3", "1", "1", "1", "1", "1",
  ])
  assert_true(
    original[5][0].contains("9007199254740992") &&
    original[5][0].contains("9007199254740993"),
  )
  assert_eq(original[10], ["Total matching rows", "11"])
  for
    i, ids in [
      ["1"],
      ["2"],
      ["3"],
      ["4", "5", "12"],
      ["11"],
      ["9"],
      ["6"],
      ["7"],
      ["8"],
    ] {
    members(b, i + 1, 1)
    let data = snapshot(b)
    assert_eq(data[0], ["id", "latency", "included", "note"])
    assert_eq(data[1:].to_owned().map(r => r[0]), ids.map(x => "integer: " + x))
    assert_true(data[1:].to_owned().every(r => r[2] == "integer: 1"))
    if i == 5 {
      assert_eq(data[1][1], "integer: 9007199254740993")
      assert_eq(data[1][3], "text: large exact")
    }
    b.require_text("status", "exact member rows")
    b.click("back")
    assert_eq(snapshot(b), original)
  }
  let lower = child(child(child(b.el("boundaries"), 0), 0), 1)
  set(lower, "value", "100")
  set(box, "value", "0")
  members(b, 1, 1)
  b.click("back")
  assert_eq(snapshot(b), original)
  b.click("histogram")
  b.require_text("status", "strictly increasing")
  assert_eq(snapshot(b), original)
  set(lower, "value", "0")
  set(box, "value", "1")
  let pending = s.hold("histogram")
  members(b, 6, 1)
  let status = b.content("status")
  s.release(pending)
  let result = saved(b)
  assert_eq(
    field(array(array(result, "rows")[0], "values")[1], "value"),
    "9007199254740993",
  )
  assert_true(get(result, "bands") == null && get(result, "excluded") == null)
  assert_eq(b.content("status"), status)
  b.click("back")
  assert_eq(snapshot(b), original)
  s.stale = true
  b.click("histogram")
  s.stale = false
  b.require_text("status", "Stale response refused")
  assert_eq(snapshot(b), original)
  set(child(row, 0), "value", "id")
  set(box, "value", "999")
  b.click("histogram")
  b.require_text("status", "0 matching rows")
  assert_true(snapshot(b)[1:10].to_owned().every(r => r[1] == "0"))
  members(b, 1, 1)
  b.require_text("status", "0 exact member rows")
  b.click("back")
  b.click("back")
  assert_eq(snapshot(b), original)
  for id in ["histogram", "browse"] {
    let pending = s.hold(id)
    b.click("back")
    let prev = b.content("status")
    s.release(pending)
    assert_eq(b.content("status"), prev)
  }
  choose(b, "samples")
  b.click("browse")
  let stable = displayed(b)
  choose(b, "parents")
  assert_eq(displayed(b), stable)
  let pending = s.hold("browse")
  assert_eq(displayed(b), stable)
  s.release(pending)
  let last = displayed(b)
  b.input("sql", "DELETE FROM parents")
  b.click("query")
  b.require_text("status", "refused")
  assert_eq(displayed(b), last)
}
