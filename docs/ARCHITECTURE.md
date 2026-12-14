# MoonFort Architecture

MoonFort (`vectie/moonfort`, MoonBit native target) enforces the execution boundary for MoonSuite workloads. MoonBook holds canonical workspace files, and MoonDesk VFS confines path semantics. MoonFort controls what a spawned process or microVM may read, write, execute, connect to, and consume, then returns structured receipts and retained scratch artifacts for explicit human review.

For product scope and release gates, read [PRODUCT_CONTRACT.md](PRODUCT_CONTRACT.md), [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md), and [COMPLETION_AUDIT.md](COMPLETION_AUDIT.md).

## Architectural Principles

- **Fail-closed enforcement**: Every execution receipt records `Enforced`, `Degraded`, or `Refused`. Neither local OS backends nor the AEN microVM adapter fall back to unsandboxed host execution when isolation is missing or unverifiable.
- **Approval-ID-only execution**: The v3 executor accepts only an opaque approval ID. It atomically consumes a single-use grant and resolves workspace roots, tool bindings, credentials, and deployment ceilings exclusively from executor-owned configuration.
- **No bulk write-back**: Workloads run against a private read-only workspace snapshot plus a disjoint writable scratch area. Canonical workspace updates require an explicit single-file v4 promotion transaction that revalidates fingerprints and directory ancestry.
- **Read-only offline inspection**: Retained output retrieval, diffing, ZIP review bundles, and portable SQLite/LCOV/JUnit tools operate offline on retained copies. None of these tools execute workloads or modify canonical workspaces.

## Module and Package Structure

### Core Sandbox Contract and Local Backends (`sandbox/`)

`sandbox/` defines backend-neutral policy, receipt, and filesystem primitives alongside the supervised local backends:

- **Policy and command preflight**: `profile.mbt`, `digest.mbt`, `command_contract.mbt`, and `command_preflight.mbt` model immutable profile/command digests, default pre-tokenized `Exec` invocations, and explicit opt-in `Shell` compatibility checks.
- **Lifecycle and workspace snapshots**: `lifecycle.mbt`, `receipt.mbt`, `workspace_snapshot.mbt`, `scratch_inventory.mbt`, and `scratch_diff.mbt` handle `start`/`exec`/`stop`/`reset`/`snapshot`, private workspace materialization, and non-symlink-following scratch diffing.
- **Native filesystem safety**: `secure_fs.c` and `secure_fs.mbt` implement fd-pinned ownership, permission, and atomic single-file promotion checks (`artifact_promotion.mbt`, `artifact_read.mbt`).
- **Supervised local backends**: `local_backend.mbt`, `local_linux_backend.mbt`, `local_platform.c`, and `local_platform.mbt` run behavioral availability probes and launch isolated workloads under macOS `(deny default)` `sandbox-exec` or Linux `bubblewrap` namespaces. Local runs always report `Degraded` and disclose unverified shared-kernel limits.

### Executor Authority and Retained Inspection (`executor/`)

`executor/` owns the trust boundary between callers and execution backends:

- **Grant and run orchestration**: `store.mbt`, `validation.mbt`, `digest.mbt`, `execution.mbt`, `grant_rehearsal.mbt`, and `secure_fs.c` verify path ownership/permissions on configs, registries, executables, and grant stores before consuming single-use grants.
- **Signed output spooling**: `output_artifact.mbt`, `retained_command_output.mbt`, `command_output_read.mbt`, and `live_output.mbt` keep small outputs inline and spill oversized outputs into an executor-private spool behind HMAC-bound opaque references.
- **Promotion recovery**: `recovery_inspection.mbt` inspects locked `.promoting` claims read-only without automatic repair.
- **Retained artifact processors**: `retention_*.mbt` modules implement read-only browsing, search, diff, ZIP bundling, and structured projection/drafting for CSV, JSON, JSONL, HAR, JUnit, TAP, SARIF, and LCOV artifacts.

### AEN / Firecracker MicroVM Stack (`aen_backend/`, `aen_guest/`, `aen_provisioner_service/`)

Strict production isolation targets Firecracker microVMs managed through AEN:

- **`aen_backend/`**: Implements bounded HTTP/Connect transport (`http_transport.mbt`, `connect_codec.mbt`), authenticated content-addressed workspace provisioning (`provisioner.mbt`), immutable executor image cold-start (`backend.mbt`, `exec.mbt`), in-guest attestation verification (`guest_attestation.mbt`), bounded 8 MiB regular-file export (`export.mbt`, `diff_manifest.mbt`), and verified lease/VM cleanup.
- **`aen_guest/`**: Contains the C guest binaries (`guest_attester.c`, `guest_supervisor.c`, `runtime.c`) and adversarial proof fixtures (`hostile_fixture.c`, `network_fixture.c`, `network_proof.c`, `symlink_proof.c`) baked into the immutable guest rootfs.
- **`aen_provisioner_service/`**: Runs the trusted workspace OCI snapshot provisioner (`service.mbt`, `validation.mbt`, `secure_snapshot.c`) documented in [AEN_PROVISIONER_CONTRACT.md](AEN_PROVISIONER_CONTRACT.md).

### Internal Shared Libraries (`internal/`)

`internal/` holds shared parsing and supervision helpers (`junit/`, `tap/`, `text_diff/`, `local_supervisor/`) used across `executor/`, `cmd/`, and `tools/`.

### CLI Entrypoints (`cmd/`)

Each binary under `cmd/` exposes one narrow operational surface:

| Binary | Responsibility |
|---|---|
| `cmd/executor` | One-shot v3 approval-ID-only JSON execution boundary for MoonClaw |
| `cmd/grant-publisher` | Validated grant publication and rehearsal boundary for the approval store |
| `cmd/local-supervisor` | Native session/process-group supervisor for local macOS and Linux runs |
| `cmd/aen-provisioner` | Trusted workspace OCI snapshot provisioner daemon/CLI |
| `cmd/aen-canary` | Hostile probe runner verifying live AEN microVM enforcement |
| `cmd/read-command-output` | Resumable JSON paging or verified `--export` of signed command output |
| `cmd/read-live-output` | Signed live-output reader for active local executions |
| `cmd/promote-retention` | Single-file v4 digest-bound promotion into a canonical workspace |
| `cmd/inspect-promotion-recovery` | Read-only evidence collector for locked `.promoting` claims |
| `cmd/browse-retention` | Interactive/CLI inspection, search, bundling, and structured export of retained files |
| `cmd/compare-retention` | Read-only inventory diff between two retained runs |
| `cmd/diff-retention` | Verified unified text diff between two retained runs |
| `cmd/compare-retained-csv` | Key-column diff between retained CSV revisions |
| `cmd/main` | Prints the contract surface for integration checks |

### Offline Review and Authoring Tools (`tools/`)

- **`tools/review`**: Native MoonBit CLI linking host SQLite 3.37+ (with deserialize support) to inspect version-1 review ZIPs offline (`coverage`, `junit`, `sqlite`, `workbench`).
- **`tools/browser`** and **`tools/sqlite_workbench`**: Isolated browser UI sources compiled and embedded into `tools/review` as loopback workbench assets.
- **`tools/grant-request-form.mjs`**: Offline generator for bounded v3 command request forms.

## Execution and Data Flow

```text
Operator / MoonClaw
  │  1. Rehearse & publish single-use grant
  ▼
cmd/grant-publisher ──► Executor-owned Grant Store
                              │
  2. Pass opaque approval ID  │  3. Atomic grant consumption + config lookup
                              ▼
                        cmd/executor
                         │        │
        AllowDegraded    │        │ Strict default
        explicit opt-in  │        │
                         ▼        ▼
          Local OS Supervisor    AEN MicroVM Adapter
          (sandbox-exec / bwrap) (aen_provisioner + aen_guest)
                         │        │
                         └────┬───┘
                              │  4. Receipt + signed output spool + retained manifest files
                              ▼
                  Executor-Private Retention
                    │         │          │
                    │         │          └─► cmd/read-command-output (signed paging/export)
                    │         └─► cmd/browse-retention / tools/review (offline inspection)
                    ▼
           cmd/promote-retention (v4 single-file fd-pinned rename)
                    │
                    ▼
           Canonical MoonBook Workspace
```

## Key Security Boundaries

1. **Caller-to-executor boundary**: `cmd/executor` rejects caller-supplied profiles, backend configs, and host paths. Only executor-owned registries resolve executable paths and workspace roots ([EXECUTOR_CONFIG.md](EXECUTOR_CONFIG.md), [MOONCLAW_INTEGRATION.md](MOONCLAW_INTEGRATION.md)).
2. **Host-to-sandbox boundary**: Local runs canonicalize roots immediately before launch, verify confinement via behavioral probes, isolate writes to disjoint scratch, and terminate same-session descendants. AEN runs cold-start an immutable executor image with a read-only workspace drive and require independent in-guest attestation of mounts, limits, and network rules.
3. **Retention-to-canonical boundary**: `retain_scratch` preserves only verified manifest files and ancestor directories. Promotion rechecks source digests and target ancestry via native `openat`/`fstatat` descriptors in `sandbox/secure_fs.c`, refusing uncertain claims until manual operator inspection via `cmd/inspect-promotion-recovery`.
4. **Repository static guard**: `scripts/audit-moonclaw-execution-boundary.sh` enforces that first-party MoonClaw production packages cannot call raw process APIs directly ([EXECUTION_BOUNDARY_GUARD.md](EXECUTION_BOUNDARY_GUARD.md)).
