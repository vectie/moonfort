///|
let usage =
  #|Usage: review coverage BEFORE.zip AFTER.zip --report PATH [--after-report PATH] [--changes-only] [--format json|csv]
  #|       review junit BEFORE.zip AFTER.zip --report PATH [--after-report PATH] [--changes-only] [--format json|csv]
  #|       review sqlite BUNDLE.zip --database PATH OPERATION [OPTIONS]
  #|       review workbench BUNDLE.zip (--database PATH | --csv PATH) [--port NUMBER]
  #|SQLite operations include schema, rows, related, referencing, summarize, group-rows,
  #|compare, compare-schema, histogram, crosstab and query.
  #|Read-only local review. CLI candidate bytes go to stdout and provenance goes to stderr.

///|
async fn main {
  let argv = @env.args()
  if argv.length() < 2 || argv.contains("--help") {
    @stdio.stdout.write(usage + "\n")
    return
  }
  let label = match argv[1] {
    "coverage" => "Coverage"
    "junit" => "JUnit"
    _ => "SQLite"
  }
  try {
    let args = parse_args(argv[2:].to_owned())
    if argv[1] == "workbench" {
      serve(args)
      return
    }
    let result = match argv[1] {
      "coverage" | "junit" => reports(argv[1], args)
      "sqlite" => sqlite_output(args)
      _ => raise InvalidArguments("unknown review command")
    }
    let sidecar = result.sidecar()
    @stdio.stdout.write(result.body)
    @stdio.stderr.write(sidecar)
  } catch {
    InvalidArguments(reason) => {
      @stdio.stderr.write("Invalid arguments: " + reason + "\n" + usage + "\n")
      @env.exit(2)
    }
    e => {
      @stdio.stderr.write(label + " review refused: " + e.to_string() + "\n")
      @env.exit(1)
    }
  }
}
