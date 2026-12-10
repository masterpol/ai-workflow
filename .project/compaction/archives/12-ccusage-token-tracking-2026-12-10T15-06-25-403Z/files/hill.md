# Hill chart: 12-ccusage-token-tracking (Track A)

**Initialized**: 2026-12-09

## Positions

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S1 | done | 2026-12-09 | token-tool 21/21, doctor 165/165, invariants 8/8, upgrade 3+3, project-state 63/63, bundle-sync green; real install + verify exit 0 on the Mac (darwin-arm64, 8 files); gate approved 2026-12-09 |
| S2 | done | 2026-12-09 | analysis note + 3 fixtures; Claude ids match 32/32 hook sessions; offline runs exit 0 under network-deny sandbox; gate approved 2026-12-09 |
| S3 | done | 2026-12-09 | token-tool 37/37, invariants 8/8, doctor 165/165; parser on real S2 output: 0 rows dropped, no path leak; gate approved 2026-12-09 |
| S4 | done | 2026-12-09 | session-ledger 9/9, workflow-capture 30/30, opencode-plugin 16/16 re-run on coordinator branch; gate approved 2026-12-09 |
| S5 | done | 2026-12-09 | token-tool 45/45 (incl. real archify validate), invariants 8/8, project-state 63/63; live report exit 0, Archify validate + deliver exit 0 (0 errors, 0 warnings), outputs git-ignored, no home path in the page; gate approved 2026-12-09 |
| S6 | done | 2026-12-09 | docs grep exit 0; workflow-doctor exit 0 (READY WITH WARNINGS: pre-existing bundle-sync.test node:util); docs-links 0 broken; setup-validator 25 checks pass |

**Audit cycle 1 (2026-12-09):** 0 must-fix after verification (3 canaries caught); 6 should-fix fixed with red-then-green tests, 5 deferred to `_followups.md`. Record: `audit.md` (record-check ok). Awaiting the audit gate.

## Track B positions (initialized 2026-12-10)

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| B1 | done | 2026-12-10 | 0e49016; capture, plugin, orca-start, skill-defaults, doctor tests 349/350 (the 1 failure is the readme-pro worktree boundary, see log) |
| B2 | done | 2026-12-10 | fff5f55; 4,152 lines removed; metrics suites 128/128, flow-report 22/22 |
| B3 | done | 2026-12-10 | f6e410c; flow, migrate, bundle-sync, doctor, metrics suites 402/402; live flow-report exit 0 |
| B4 | done | 2026-12-10 | 1688281; docs-links 29 files 0 broken; old metrics files moved to .project/metrics/_retired-2026-12-10/ |

## Hill positions reference

- `uphill 0%` — not started
- `uphill 25%` — exploring code, reading constraints
- `uphill 75%` — approach decided, key unknowns resolved
- `over the hill` — about to execute
- `downhill 25%` — implementing
- `downhill 75%` — implemented, verifying exit criteria
- `done` — all exit criteria evidenced

## Stuck-uphill watch

(Auto-populated if a scope sits at the same uphill position across 3 session updates.)
