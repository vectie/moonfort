# MoonFort Product Contract

## Component Class and Maturity

- **Repository**: `vectie/moonfort` (`moon.mod` version `0.1.1`, preferred target `native`)
- **Component class**: Security-critical execution-sandbox boundary and retained-artifact verification toolkit for MoonSuite
- **Maturity**: Active pre-production boundary (`In progress` against [docs/COMPLETION_AUDIT.md](COMPLETION_AUDIT.md))
  - The executor v3 approval-ID-only contract, immutable approval manifests, path-race-safe native promotion (`sandbox/secure_fs.c`), no-silent-fallback probing, signed command-output retention, and local macOS/Linux (`sandbox-exec` and `bubblewrap`) positive execution proofs are complete.
  - Full production-complete claims for untrusted arbitrary code remain gated on live AEN/Firecracker microVM deployment proof, independent in-guest attestation of all requested limits and mounts, and completion of remaining MoonClaw typed agent routes.

## Owned Responsibilities

MoonFort owns the execution boundary, approval consumption, isolated execution, bounded output/artifact retention, and explicit reviewed promotion for MoonSuite workloads:

1. **Backend-neutral sandbox contract (`sandbox/`)**: Profiles, immutable approval/command digests, pre-tokenized `Exec` command preflight, explicit opt-in shell compatibility, receipts, lifecycle operations (`start`, `exec`, `stop`, `reset`, `snapshot`), private workspace materialization, non-symlink-following scratch inventory/diff, and native fd-pinned atomic promotion.
2. **Executor authority and grant lifecycle (`executor/`, `cmd/executor`, `cmd/grant-publisher`)**: Bounded IPC, trusted workspace/tool/backend registries, single-use grant consumption by opaque v3 approval ID, native ownership and permission checks on configs/registries/executables/grant stores, private scratch management, and TTL-bound opaque retention.
3. **Supervised local backends (`sandbox/`, `cmd/local-supervisor`)**: Behavioral availability probing, macOS `(deny default)` `sandbox-exec` isolation, Linux `bubblewrap` user/mount/PID/network namespace isolation, rlimits, monotonic deadlines, merged output caps, session/process-group descendant cleanup, and explicit disclosure of unverified shared-kernel limits.
4. **AEN/Firecracker microVM adapter and provisioner (`aen_backend/`, `aen_guest/`, `aen_provisioner_service/`, `cmd/aen-provisioner`, `cmd/aen-canary`)**: Bounded HTTP/Connect transport, authenticated content-addressed workspace OCI provisioning, stock AEN cold-start with immutable executor images and read-only workspace drives, fixed in-guest attestation and supervision, bounded regular-file export, and verified lease/VM cleanup.
5. **Signed command-output retrieval (`cmd/read-command-output`, `cmd/read-live-output`)**: Executor-private artifact spooling when output hits the hard ceiling or exceeds the model budget, HMAC-bound opaque references, and bounded resumable JSON paging or single-pass `--export` verification.
6. **Digest-bound promotion and recovery inspection (`cmd/promote-retention`, `cmd/inspect-promotion-recovery`)**: Single-file v4 reviewed promotion with fingerprint and ancestry revalidation, durable/non-apply/recovery-required outcome classification, and read-only evidence inspection for locked `.promoting` claims.
7. **Offline retained-artifact inspection (`cmd/browse-retention`, `cmd/compare-retention`, `cmd/diff-retention`, `cmd/compare-retained-csv`, `tools/`)**: Read-only browsing, search, diff, ZIP review bundles, CSV/JSON/JSONL/JUnit/TAP/SARIF projection and local candidate drafting, portable LCOV coverage review, portable SQLite review/query/summary/relations/crosstab/comparison/workbench tools, and offline grant request authoring and rehearsal.
8. **Execution-boundary CI guard (`scripts/audit-moonclaw-execution-boundary.sh`)**: Static verification that first-party MoonClaw production packages do not introduce unauthorized raw process execution.

## Excluded Responsibilities

MoonFort explicitly does not own the following concerns:

1. **Workspace virtual filesystem semantics**: MoonDesk VFS defines and confines workspace paths. MoonFort consumes materialized snapshots and enforces OS/VM execution boundaries.
2. **Unsandboxed host execution fallback**: Neither the local backend nor the AEN backend falls back to direct host process execution when isolation is unavailable or unverifiable.
3. **Bulk write-back to canonical workspaces**: Canonical MoonBook files are never bulk-copied back from scratch. Every write-back requires an explicit single-file reviewed promotion transaction.
4. **Automatic repair of uncertain promotion claims**: Locked `.promoting` claims require manual recovery after read-only inspection (`cmd/inspect-promotion-recovery`). Automatic retry or repair is intentionally excluded.
5. **Grant approval policy UI or remote deployment orchestration**: Offline request forms and grant rehearsal do not approve, publish, or execute grants. External AEN infrastructure provisioning and live microVM hosting remain outside this repository.
6. **Code-equivalence proof or static-analysis execution**: Retained SARIF, JUnit, TAP, LCOV, and SQLite tools inspect existing artifacts offline. They do not run tests, compute effective vulnerability severity, or prove semantic equivalence.

## Current Capability Matrix

| Capability | Primary Entrypoints / Packages | Current Status |
|---|---|---|
| Approval-ID-only v3 executor boundary | `executor/`, `cmd/executor`, `cmd/grant-publisher` | Complete |
| Immutable approval & command digests | `sandbox/`, `executor/` | Complete |
| Supervised local macOS (`sandbox-exec`) backend | `sandbox/`, `cmd/local-supervisor` | Complete (explicit `Degraded` opt-in) |
| Supervised local Linux (`bubblewrap`) backend | `sandbox/`, `cmd/local-supervisor` | Complete on Ubuntu 22.04 (explicit `Degraded` opt-in) |
| AEN/Firecracker adapter, guest helper, provisioner, canary | `aen_backend/`, `aen_guest/`, `aen_provisioner_service/`, `cmd/aen-provisioner`, `cmd/aen-canary` | Implemented, live AEN deployment proof required |
| Signed complete command-output spool and retrieval | `executor/`, `cmd/read-command-output`, `cmd/read-live-output` | Complete at executor contract, live AEN proof required |
| Single-file v4 reviewed promotion & recovery inspection | `sandbox/secure_fs.c`, `cmd/promote-retention`, `cmd/inspect-promotion-recovery` | Complete |
| Retained artifact browsing, search, diff, and ZIP bundles | `cmd/browse-retention`, `cmd/compare-retention`, `cmd/diff-retention` | Complete |
| Retained CSV, JSON, JSONL, JUnit, TAP, SARIF inspection & drafts | `cmd/browse-retention`, `cmd/compare-retained-csv` | Complete |
| Portable LCOV coverage and SQLite review workbench | `tools/coverage_review.py`, `tools/sqlite_review.py`, `tools/sqlite_workbench.py` | Complete |
| Offline grant request authoring and grant rehearsal | `tools/grant-request-form.mjs`, `tests/grant-rehearsal-cli.mjs` | Complete |
| MoonClaw execution-boundary static guard | `scripts/audit-moonclaw-execution-boundary.sh` | Complete |

## Quick Start and Verification Commands

All commands below run from the repository root (`/Volumes/Vectie/Codespace/moonfort`):

```bash
# Type-check all MoonBit packages
moon check

# Run the MoonBit test suite
moon test

# Print the contract surface for integration checks
moon run cmd/main

# Verify the execution-boundary static guard test suite
bash tests/execution-boundary-guard-test.sh

# Run portable Python review tool tests (examples)
python3 scripts/test-coverage-review.py
python3 scripts/test-sqlite-review.py
python3 scripts/test-sqlite-workbench.py
```

For real-host local backend evidence and AEN hostile canary procedures, follow [docs/LOCAL_BACKEND_EVIDENCE.md](LOCAL_BACKEND_EVIDENCE.md) and [docs/AEN_HOSTILE_CANARY.md](AEN_HOSTILE_CANARY.md).

## Boundaries and Limitations

- **Shared-kernel local backend limits**: Both `sandbox-exec` (macOS) and `bubblewrap` (Linux) share the host kernel. Local runs always report `Degraded`, require explicit opt-in, and are not production-grade arbitrary-code sandboxes. Receipts disclose unverified aggregate CPU/memory, hard disk/process, and inode quotas.
- **Linux host compatibility**: Baseline `bubblewrap` on Ubuntu 22.04 discloses `nested-user-namespaces` as unverified. Ubuntu 24.04 AppArmor user-namespace restrictions cause the local backend to refuse closed.
- **macOS detached descendants and address space**: Descendants that call `setsid` cannot hang the supervisor, causing the run to become `Refused` with unverified cleanup. When the native launcher already exceeds a requested virtual-memory ceiling, macOS receipts mark per-process address space as unverified.
- **AEN production gate**: Strict default mode selects the AEN microVM backend and refuses execution unless the live deployment independently attests every requested limit, mount, and network property. Unit tests and fake transports do not satisfy the release gate in [docs/COMPLETION_AUDIT.md](COMPLETION_AUDIT.md).
- **Artifact export caps**: AEN regular-file export caps each file at 8 MiB under one profile-derived post-run deadline. Symlinks, special files, directories, and removals cannot be exported as artifacts.
- **Read-only inspection vs. promotion**: Exporting CSV, JSON, SQLite snapshots, or review ZIP bundles produces local review candidates only. None of these commands execute workloads or modify canonical workspaces.
