///|
fn hash(text : String) -> String {
  @base64.encode(Bytes::from_array(@crypto.sha256(@utf8.encode(text))))
}

///|
fn bundle_author(code : String) -> String raise {
  let script = @fs.read_file_to_string("_build/js/release/build/grant/grant.js")
  guard !script.to_lower().contains("</script") else {
    fail("Invalid script terminator")
  }
  let style = @fs.read_file_to_string("author/style.css")
  let page = @fs.read_file_to_string("author/template.html")
    .replace_all(old="__SCRIPT_HASH__", new=hash(script))
    .replace_all(old="__STYLE_HASH__", new=hash(style))
    .replace_all(old="__STYLE__", new=style)
    .replace_all(old="__SCRIPT__", new=script)
  let marker = "\"__MOONFORT_PAGE__\""
  guard code.contains(marker) else { fail("Missing generated page slot") }
  code.replace_all(old=marker, new=Json::string(page).stringify())
}

///|
fn main {
  let check = @env.args().contains("--check")
  try {
    for
      (pkg, path) in [
        ("workbench", "../sqlite_workbench/app.js"),
        ("author", "../grant-request-form.mjs"),
        ("grant_test", "../../tests/grant-request-form.cjs"),
        ("workbench_test", "../../scripts/test-sqlite-workbench-ui.cjs"),
      ] {
      let code = @fs.read_file_to_string(
        "_build/js/release/build/" + pkg + "/" + pkg + ".js",
      )
      let code = if pkg == "author" { bundle_author(code) } else { code }
      let generated = "// Generated from MoonBit in tools/browser/" +
        pkg +
        ". See tools/browser/README.md.\n" +
        code
      if check {
        guard @fs.read_file_to_string(path) == generated else {
          fail("Stale asset " + path)
        }
      } else {
        @fs.write_string_to_file(path, generated)
      }
    }
  } catch {
    e => {
      println(e)
      @env.exit(1)
    }
  }
}
