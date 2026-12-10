# Run: 13-archify-local-reports track A (2026-12-10)

Shipped 2.76.0. Reconciliation: `pitches/13-archify-local-reports/SHIPPED-A.md`. The pitch has no `log.md` and stays open for
Track B. The full log snapshot is written once, at the umbrella's final ship.

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S0 | done | 2026-12-10 | spike: real and empty drafts validate |
| S1 | done | 2026-12-10 | shared `archify-draft.mts` module |
| S2 | done | 2026-12-10 | token report on the module |
| S3 | done | 2026-12-10 | /state writer on the module |
| S4 | done | 2026-12-10 | workflow-usage as an Archify page |
| S5 | done | 2026-12-10 | workflow-metrics doc |

Audit: 1 cycle (`audit.md`). Native subagents on scratch copies; every canary was caught, including the narrow security retry.
Build and audit used in-session subagents, not Orca workers. Verification ran in a clean clone because this shared checkout
holds another thread's worktree, which the runtime-boundary and invariants scans read.
