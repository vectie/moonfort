///|
test "CSV quotes, empty strings and read-only ephemeral SQLite" {
  let db = database(b"name,note\r\nAlice,\"x\ny\"\r\nBob,\r\n", csv=true)
  defer close(db.reader)
  assert_eq(db.query("SELECT c1,c2 FROM csv_data ORDER BY rowid"), [
    [Text("Alice"), Text("x\ny")],
    [Text("Bob"), Text("")],
  ])
  assert_true(
    try {
      ignore(db.query("DELETE FROM csv_data"))
      false
    } catch {
      _ => true
    },
  )
  assert_true(
    try {
      ignore(db.query("SELECT 1; SELECT 2"))
      false
    } catch {
      _ => true
    },
  )
}
