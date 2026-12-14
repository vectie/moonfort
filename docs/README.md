# MoonFort Documentation Index

Start here to navigate MoonFort contracts, architecture notes, deployment guides, and offline review manuals.

## Entry Points

- [README (English)](../README.md): Repository overview, capability highlights, and quick usage pointers.
- [README (中文)](../README_CN.md): Chinese repository overview and workflow summary.
- [Product Contract](PRODUCT_CONTRACT.md): Owned and excluded responsibilities, maturity matrix, and verification commands.
- [Architecture](ARCHITECTURE.md): Package layout, execution and data flow, trust boundaries, and CLI interfaces.
- [Engineering Handoff](project/HANDOFF.md): Build/test commands, environment variables, and active operational notes.
- [Chronological Handoff Log](../HANDOFF.md): Dated deployment records, root-cause investigations, and release notes.

## Core Design and Release Gates

| Document | Focus |
|---|---|
| [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) | Security decision record, backend comparisons, and implementation phases |
| [COMPLETION_AUDIT.md](COMPLETION_AUDIT.md) | Requirement-by-requirement release gate and adversarial evidence criteria |
| [EXECUTION_BOUNDARY_GUARD.md](EXECUTION_BOUNDARY_GUARD.md) | CI static guard blocking raw process execution in MoonClaw production packages |
| [LOCAL_BACKEND_EVIDENCE.md](LOCAL_BACKEND_EVIDENCE.md) | Real-host verification procedures for macOS `sandbox-exec` and Linux `bubblewrap` |

## Executor, Grants, and Promotion

| Document | Focus |
|---|---|
| [EXECUTOR_CONFIG.md](EXECUTOR_CONFIG.md) | Trusted registries, limits, macOS toolchain roots, and executor configuration |
| [MOONCLAW_INTEGRATION.md](MOONCLAW_INTEGRATION.md) | Approval-ID-only v3 JSON contract between MoonClaw and MoonFort |
| [GRANT_REQUEST_AUTHORING.md](GRANT_REQUEST_AUTHORING.md) | Offline form workflow for drafting bounded v3 command requests |
| [GRANT_REHEARSAL.md](GRANT_REHEARSAL.md) | Pre-publication policy check and scope review for candidate grants |
| [COMMAND_OUTPUT_RETRIEVAL.md](COMMAND_OUTPUT_RETRIEVAL.md) | Signed command-output spooling, resumable paging, and `--export` verification |
| [PROMOTION_RECOVERY_INSPECTION.md](PROMOTION_RECOVERY_INSPECTION.md) | Read-only operator evidence contract for locked `.promoting` claims |
| [CROSS_REPO_PROMOTION_EVIDENCE.md](CROSS_REPO_PROMOTION_EVIDENCE.md) | Cross-repository verification records for reviewed single-file promotion |

## AEN and Firecracker MicroVM Deployment

| Document | Focus |
|---|---|
| [AEN_PROVISIONER_CONTRACT.md](AEN_PROVISIONER_CONTRACT.md) | Trusted workspace OCI provisioner and immutable guest-helper contract |
| [AEN_PROVISIONER_DEPLOYMENT.md](AEN_PROVISIONER_DEPLOYMENT.md) | Provisioner service deployment layout, credentials, and operational checks |
| [AEN_HOSTILE_CANARY.md](AEN_HOSTILE_CANARY.md) | Live microVM hostile-probe canary workflow and acceptance checks |
| [AEN_PROVISIONER_CONFIG.schema.json](AEN_PROVISIONER_CONFIG.schema.json) | JSON Schema for AEN provisioner configuration |
| [AEN_CANARY_CONFIG.schema.json](AEN_CANARY_CONFIG.schema.json) | JSON Schema for AEN hostile canary configuration |

## Retained Artifact Browsing, Search, and Diff

| Document | Focus |
|---|---|
| [RETAINED_ARTIFACT_BROWSER.md](RETAINED_ARTIFACT_BROWSER.md) | Listing, filtering, previewing, and exporting retained files via `cmd/browse-retention` |
| [RETAINED_RUN_COMPARISON.md](RETAINED_RUN_COMPARISON.md) | Read-only inventory comparison between two retained runs via `cmd/compare-retention` |
| [RETAINED_RUN_SEARCH.md](RETAINED_RUN_SEARCH.md) | Cross-file search across retained run artifacts with resumable pages |
| [RETAINED_TEXT_SEARCH.md](RETAINED_TEXT_SEARCH.md) | Single-file verified text search with line-numbered excerpts |
| [RETAINED_TEXT_DIFF.md](RETAINED_TEXT_DIFF.md) | Unified diff export between retained runs via `cmd/diff-retention` |
| [RETAINED_TEXT_EDITING.md](RETAINED_TEXT_EDITING.md) | Local recipe-based text candidate drafting without mutating retained bytes |
| [RETAINED_REVIEW_BUNDLE.md](RETAINED_REVIEW_BUNDLE.md) | Receipt-bound ZIP review bundle export for multi-file offline inspection |

## Retained Structured Data and Reports

| Document | Focus |
|---|---|
| [RETAINED_CSV_TABLES.md](RETAINED_CSV_TABLES.md) | Column selection, exact filtering, and logical-row paging for retained CSV |
| [RETAINED_CSV_COMPARISON.md](RETAINED_CSV_COMPARISON.md) | Key-column comparison between retained CSV revisions via `cmd/compare-retained-csv` |
| [RETAINED_CSV_SUMMARIES.md](RETAINED_CSV_SUMMARIES.md) | Grouped key counts with source-row drillback |
| [RETAINED_CSV_AGGREGATES.md](RETAINED_CSV_AGGREGATES.md) | Numeric aggregations over retained CSV columns |
| [RETAINED_CSV_ENRICHMENT.md](RETAINED_CSV_ENRICHMENT.md) | Left-joining retained CSV against a local lookup file |
| [RETAINED_CSV_STACKS.md](RETAINED_CSV_STACKS.md) | Consolidating schema-matched CSV shards via a fingerprint-bound manifest |
| [RETAINED_CSV_DRAFTS.md](RETAINED_CSV_DRAFTS.md) | Sequential cell/row edits into a local CSV review candidate |
| [RETAINED_CSV_SQL.md](RETAINED_CSV_SQL.md) | Read-only SQL projection and filtering over retained CSV artifacts |
| [RETAINED_JSON_EXPLORER.md](RETAINED_JSON_EXPLORER.md) | Object/array navigation and typed subtree extraction |
| [RETAINED_JSON_CSV.md](RETAINED_JSON_CSV.md) | Projecting retained JSON arrays into CSV columns |
| [RETAINED_JSON_DRAFTS.md](RETAINED_JSON_DRAFTS.md) | Applying local JSON edit recipes into separate candidate files |
| [RETAINED_JSONL_CSV.md](RETAINED_JSONL_CSV.md) | Converting retained JSONL/NDJSON logs to CSV with source-line drillback |
| [RETAINED_EVENT_TIMELINES.md](RETAINED_EVENT_TIMELINES.md) | Merging multiple retained JSONL logs into one UTC chronological timeline |
| [RETAINED_HAR_REQUESTS.md](RETAINED_HAR_REQUESTS.md) | Inspecting retained HAR HTTP traces offline |
| [HAR_SOURCE_API_MIGRATION.md](HAR_SOURCE_API_MIGRATION.md) | Migration notes for HAR source API callers |
| [RETAINED_JUNIT_REPORTS.md](RETAINED_JUNIT_REPORTS.md) | Converting retained JUnit XML into testcase CSV with line provenance |
| [RETAINED_TAP_REPORTS.md](RETAINED_TAP_REPORTS.md) | Parsing retained TAP test output into structured CSV |
| [RETAINED_SARIF_REPORTS.md](RETAINED_SARIF_REPORTS.md) | Exporting receipt-bound SARIF 2.1.0 findings with JSON Pointer drillback |
| [RETAINED_LCOV_LINES.md](RETAINED_LCOV_LINES.md) | Inspecting retained LCOV line-coverage records |

## Portable Review CLI and SQLite Workbench

| Document | Focus |
|---|---|
| [PORTABLE_COVERAGE_REVIEW.md](PORTABLE_COVERAGE_REVIEW.md) | Comparing LCOV coverage across two retained review ZIPs |
| [PORTABLE_JUNIT_REVIEW.md](PORTABLE_JUNIT_REVIEW.md) | Reviewing JUnit XML changes across retained review ZIPs |
| [PORTABLE_SQLITE_REVIEW.md](PORTABLE_SQLITE_REVIEW.md) | Exploring SQLite tables inside a retained review ZIP |
| [PORTABLE_SQLITE_QUERY.md](PORTABLE_SQLITE_QUERY.md) | Bounded read-only SQLite query limits and execution rules |
| [PORTABLE_SQLITE_SUMMARIES.md](PORTABLE_SQLITE_SUMMARIES.md) | Grouped numeric summaries and source-row drillback in SQLite |
| [PORTABLE_SQLITE_RELATIONS.md](PORTABLE_SQLITE_RELATIONS.md) | Following outgoing foreign-key references from a retained row |
| [PORTABLE_SQLITE_REFERENCING.md](PORTABLE_SQLITE_REFERENCING.md) | Finding incoming child records that reference a retained parent row |
| [PORTABLE_SQLITE_COMPARISON.md](PORTABLE_SQLITE_COMPARISON.md) | Comparing two SQLite snapshots by typed business key |
| [PORTABLE_SQLITE_SCHEMA_COMPARISON.md](PORTABLE_SQLITE_SCHEMA_COMPARISON.md) | Comparing SQLite table and index schemas across review ZIPs |
| [PORTABLE_SQLITE_CROSSTAB.md](PORTABLE_SQLITE_CROSSTAB.md) | Crossing two SQLite category columns and inspecting cell members |
| [PORTABLE_SQLITE_HISTOGRAM.md](PORTABLE_SQLITE_HISTOGRAM.md) | Computing numeric histograms over retained SQLite columns |
| [PORTABLE_SQLITE_WORKBENCH.md](PORTABLE_SQLITE_WORKBENCH.md) | Local browser workbench for inspecting and exporting retained SQLite or CSV records |
| [SQLITE_TYPED_FILTERS.md](SQLITE_TYPED_FILTERS.md) | Exact typed filter syntax and comparison rules for portable SQLite recipes |
