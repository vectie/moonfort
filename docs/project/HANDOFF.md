# MoonFort Engineering Handoff

This guide summarizes repository entry points, verification commands, and operational pitfalls for engineers working in `vectie/moonfort`. For dated deployment logs, incident postmortems, and sibling MoonDesk report links, read the chronological root log in [../../HANDOFF.md](../../HANDOFF.md).

## Starting Points

- **Module definition**: [../../moon.mod](../../moon.mod) (`vectie/moonfort`, preferred target `native`).
- **Documentation index**: [../README.md](../README.md).
- **Contract and release gate**: [../PRODUCT_CONTRACT.md](../PRODUCT_CONTRACT.md) and [../COMPLETION_AUDIT.md](../COMPLETION_AUDIT.md).
- **Architecture overview**: [../ARCHITECTURE.md](../ARCHITECTURE.md).
- **Runtime configuration**: [../EXECUTOR_CONFIG.md](../EXECUTOR_CONFIG.md) and [../MOONCLAW_INTEGRATION.md](../MOONCLAW_INTEGRATION.md).

## Build and Verification Commands

Run commands from the repository root (`/Volumes/Vectie/Codespace/moonfort`).

### Standard MoonBit Suite

```bash
# Type-check all packages
moon check

# Run unit and integration tests
moon test

# Update generated .mbti interfaces and format code
moon info && moon fmt

# Print contract surface for integration checks
moon run cmd/main
```

### Required Local E2E Suite

Full native E2E coverage requires compiled helper CLIs exported via environment variables plus `MOONFORT_REQUIRE_LOCAL_E2E=1`:

```bash
moon build --release --target native \
  cmd/browse-retention cmd/compare-retention cmd/diff-retention cmd/compare-retained-csv

bin_dir="$PWD/_build/native/release/build/cmd"
export MOONFORT_ARTIFACT_READER_CLI="$bin_dir/browse-retention/browse-retention.exe"
export MOONFORT_COMPARISON_CLI="$bin_dir/compare-retention/compare-retention.exe"
export MOONFORT_TEXT_DIFF_CLI="$bin_dir/diff-retention/diff-retention.exe"
export MOONFORT_CSV_COMPARE_CLI="$bin_dir/compare-retained-csv/compare-retained-csv.exe"
export MOONFORT_REQUIRE_LOCAL_E2E=1

moon test --target native
```

### Execution-Boundary Guard and Portable Review Suite

Building `tools/review` requires a C compiler and host SQLite 3.37+ with headers and deserialize support. UI tests require Node 20+.

```bash
# Static guard test suite for MoonClaw execution boundaries
bash tests/execution-boundary-guard-test.sh

# Build and test native portable review CLI
moon build tools/review --target native
moon test tools/review internal/junit --target native --deny-warn

review="$PWD/_build/native/debug/build/tools/review/review.exe"
evidence=$(mktemp -d)
moon run scripts/test-portable-reviews.mbtx --target native -- "$review" "$PWD/tools/review/fixtures" "$evidence/reviews"
moon run scripts/test-sqlite-summary.mbtx --target native -- "$PWD" "$evidence/summary"

# Retained TAP, grant rehearsal, and grant request form checks
moon build cmd/browse-retention cmd/grant-publisher --target native
commands="$PWD/_build/native/debug/build/cmd"
moon run scripts/test-retained-tap.mbtx --target native -- "$commands/browse-retention/browse-retention.exe" "$evidence/tap"
moon run tests/grant-rehearsal-cli.mbtx --target native -- "$commands/grant-publisher/grant-publisher.exe" "$evidence/rehearsal"
node tests/grant-request-form.cjs "$commands/grant-publisher/grant-publisher.exe"
```

## Operational and Development Notes

- **Local backend guarantees**: Both macOS `sandbox-exec` and Linux `bubblewrap` share the host kernel. Local runs always report `Degraded`, require explicit opt-in, and never fall back to direct host execution. Ubuntu 24.04 AppArmor user-namespace restrictions cause Linux local runs to refuse closed.
- **macOS CLT root selection**: On macOS hosts where `/Applications` fails admin-writable ownership checks, register `/Library/Developer/CommandLineTools` in the operator-owned read-root list. Avoid loosening generic executable ownership checks or changing system `xcode-select`.
- **Release binaries for live runs**: Debug builds incur heavy SHA-256 hashing overhead during workspace inventory and retention. Deploy release binaries for live MoonClaw or MoonDesk workloads, and check host disk free space before running repeated full-snapshot exercises.
- **Retention footprint**: `retain_scratch` keeps only verified manifest files and their ancestor directories, discarding unlisted caches before publishing the record.
- **Portable review and browser assets**: Keep the SQLite compile-option check when disabling extensions because some Apple SQLite builds omit extension loading. Browser assets live in the isolated `tools/browser` module and must be regenerated before rebuilding `tools/review`, which embeds the compiled app as text.
- **Scoped formatting diffs**: Newer `moon fmt` releases may migrate legacy `Int` or optional-argument spellings in untouched files. Inspect `git diff` after formatting so unrelated syntax migrations stay out of scoped commits.
- **Live AEN release gate**: Package tests and mock transports do not satisfy the production gate in [../COMPLETION_AUDIT.md](../COMPLETION_AUDIT.md). Real microVM deployment proof requires following [../AEN_PROVISIONER_DEPLOYMENT.md](../AEN_PROVISIONER_DEPLOYMENT.md) and [../AEN_HOSTILE_CANARY.md](../AEN_HOSTILE_CANARY.md).
