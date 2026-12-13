# Retained CSV SQL workbench (R801)

Build the [native review tool](../tools/review/README.md) from the repository root before running these examples.

```sh
moon build tools/review --target native
review="$PWD/_build/native/debug/build/tools/review/review.exe"
```

MoonFort is the retained-artifact reviewer. This extends MOONFORT-W04's output
inspection lane: inspect a retained CSV with the existing SQL workbench before
any separate promotion decision. It does not complete W04's broader acceptance
requirements or authorize execution or promotion.

## Open and explore

Use SQLite 3.37+ and the existing retained review ZIP format:

```
"$review" workbench retained-review.zip --csv reports/results.csv
```

The argument is the exact artifact path from the ZIP's manifest, not a host file.
Open the printed loopback URL. The workbench shows a CSV column mapping and an
initial `SELECT * FROM csv_data ORDER BY rowid` query. Press **Run read-only query**,
or browse `csv_data` with the existing table filters and pagination.

One CSV becomes one in-memory table. Columns are `c1`, `c2`, etc. in source order.
The original header for every position is displayed, including repeated and empty
headers. Every field is TEXT, preserving leading zeros, whitespace, quoted commas,
embedded newlines, Unicode and empty strings. `rowid` is the 1-based data-record
position (excluding the header), not the physical line number for multiline data.

For a CSV whose first three columns are category, amount, and units:

```sql
SELECT c1 AS category,
       SUM(CAST(c2 AS INTEGER)) AS total_amount,
       SUM(CAST(c3 AS INTEGER)) AS total_units,
       SUM(CASE WHEN c2 = '001' THEN 1 ELSE 0 END) AS exact_001_count
FROM csv_data
GROUP BY c1
ORDER BY c1
```

Use TEXT parameters for exact CSV matches. Numeric conversion is explicit and
uses SQLite semantics: invalid integer text casts to zero and fractional text
casts to INTEGER by truncation, so inspect the source values before casting.
Numeric-band exploration excludes CSV TEXT unless a SQL query explicitly casts it.

**Download displayed rows CSV** exports the successful query result.
**Download displayed rows typed JSON** also retains source identity, mapping and
types. SQL worksheets can be saved/reopened using the existing controls. No query
runs merely because a worksheet is reopened.

## Supported input and limits

- UTF-8, optional initial UTF-8 BOM, comma-separated, first record is the header
- Standard CSV quoting, LF or CRLF, quoted embedded line endings
- 1–128 columns; all data records must have exactly the header width
- Existing retained-artifact size limit: 1 MiB; each CSV field may contain up to 131072 characters
- Header-only CSV is a valid empty table; empty files or ragged records are refused
- One selected CSV only; no delimiter guessing, headerless mode or cross-file join
- Existing SQL authorizer, query runtime/result bounds and displayed-export scope apply

The original ZIP and CSV bytes are never rewritten or extracted. Session and
worksheet fingerprints identify the original CSV bytes and retained bundle, not
a generated SQLite file. The table exists only in memory. Existing `--database`
SQLite mode is unchanged.

## Validation

`moon test tools/review --target native` covers real loopback HTTP, exact CSV strings,
duplicate/empty header mapping, header-only input, CASE and multiple numeric sums,
original-byte preservation, and production JavaScript displayed CSV/JSON export.
The existing SQLite workbench tests run in the same suite. The separate custom-SQL
regression suite verifies the existing reader. UI execution uses a minimal DOM,
not a full browser or layout qualification. No deployment, live
provider, microVM or promotion validation is claimed.
