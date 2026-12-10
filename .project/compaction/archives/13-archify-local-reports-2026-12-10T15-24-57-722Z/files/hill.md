# Hill chart: 13-archify-local-reports (Track A)

**Initialized**: 2026-12-09

## Positions

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S0 | done | 2026-12-09 | validate ok 0/0 on real and empty store; note in .project/analysis |
| S1 | done | 2026-12-09 | 0aaa760; archify-draft 23/23, invariants 8/8 (clean clone), project-state 63/63, token-tool+facts-gather 87 pass 0 fail |
| S2 | done | 2026-12-10 | 5ecc07e; token-tool 47/47 (Archify present), live report + validate 0/0 + deliver ok, marker back to one hash |
| S3 | done | 2026-12-10 | 86a7c50; facts-gather+pages+ci+deploy, archify-draft, token-tool: 144/144; live --pages exit 0, 4 drafts validate 0/0 |
| S4 | done | 2026-12-10 | 39397fb; workflow-metrics-report+cli 25/25 (incl. real Archify validate of full and empty drafts), with archify-draft+token-tool 95/95; live report exit 0, validate 0/0, deliver ok |
| S5 | done | 2026-12-10 | 9e671d1; docs-links 0 broken; pre-ship-verify exit 0 in a clean clone (3208 tests, 3194 pass, 0 fail, 14 skipped: Archify-dependent, run here instead) |
| Audit 1 | done | 2026-12-10 | 2a50dee; 0 must-fix (4 canaries caught), 5 should-fix + 2 nits fixed, 2 should-fix deferred; pre-ship-verify exit 0 in a clean clone (3209 tests, 3195 pass, 0 fail) |

## Track B positions

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| T1 | done | 2026-12-10 | exit criteria met |
| T2 | done | 2026-12-10 | exit criteria met |
| T3 | done | 2026-12-10 | exit criteria met |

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
