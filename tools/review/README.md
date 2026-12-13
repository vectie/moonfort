# Portable review

The native MoonBit CLI inspects existing version-1 review ZIPs. The C binding
in `sqlite.c` links the host SQLite library. Building requires MoonBit, a C
compiler, and SQLite 3.37 or later with headers and deserialize support.
Run these commands from the repository root.

```sh
moon build tools/review --target native
review="$PWD/_build/native/debug/build/tools/review/review.exe"
"$review" --help
"$review" coverage before.zip after.zip --report reports/coverage.info
"$review" junit before.zip after.zip --report reports/tests.xml
"$review" sqlite retained.zip --database results/review.sqlite schema
"$review" workbench retained.zip --database results/review.sqlite
"$review" workbench retained.zip --csv reports/results.csv
```

Use fresh paths for CLI output and context. The command writes the candidate
to standard output and its provenance to standard error. Check the exit code
before using either file. The workbench prints a private loopback URL and pins
one copy of the chosen artifact until you stop the process. The browser assets
are embedded at build time. See [the workbench guide](../../docs/PORTABLE_SQLITE_WORKBENCH.md),
[typed filters](../../docs/SQLITE_TYPED_FILTERS.md) and
[query limits](../../docs/PORTABLE_SQLITE_QUERY.md).

## Synthetic verification

The UI tests require Node 20 or later. They use local ephemeral loopback
servers and a minimal DOM. The command tests require new private output
directories. Choose a writable parent directory for `evidence`.

```sh
moon test tools/review internal/junit --target native --deny-warn
evidence=$(mktemp -d)
moon run scripts/test-portable-reviews.mbtx --target native -- "$review" "$PWD/tools/review/fixtures" "$evidence/reviews"
moon run scripts/test-sqlite-summary.mbtx --target native -- "$PWD" "$evidence/summary"
moon build cmd/browse-retention cmd/grant-publisher --target native
commands="$PWD/_build/native/debug/build/cmd"
moon run scripts/test-retained-tap.mbtx --target native -- "$commands/browse-retention/browse-retention.exe" "$evidence/tap"
moon run tests/grant-rehearsal-cli.mbtx --target native -- "$commands/grant-publisher/grant-publisher.exe" "$evidence/rehearsal"
node tests/grant-request-form.cjs "$commands/grant-publisher/grant-publisher.exe"
```

The replay corpus contains 392 CLI calls captured from the product's synthetic
LCOV, JUnit and SQLite suites. Each line of `fixtures/reviews.jsonl` gives a
suite, case, argument list, input argument indexes, expected success and the
SHA-256 keys for stdout and stderr. The gzip file expands to one SHA-256 hex key,
one space and a base64 payload per line. Identical inputs and outputs share
one key. Use synthetic data only and add a reviewed vector plus any missing
payloads when extending the corpus. Pass suite names after the evidence
directory to run a subset, such as `sqlite-filters` or `junit-review`.

The runner verifies the fixture hashes, exit status, unchanged inputs and
absence of candidate bytes on refusal. It compares CSV bytes exactly and JSON
values structurally, allowing the host SQLite version to vary. It independently
recomputes the output hash and size. Numbered command, stdout and stderr files
remain in the chosen directory. Workbench ZIPs cover an ordinary sample,
another receipt over the same database, changed data and a CSV sample.
