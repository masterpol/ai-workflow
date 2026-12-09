# Audit cycle 2 — 09b-manage-mcp track A1 (2026-12-08)

Scope: the cycle-1 fixes only (writer temp identity and cleanup, permission bits, renderer, strict access-row keys, legacy
forbidden ids, lock hint) and the tests added for them. Orca off (`orca=normal`); native subagents on scratch copies made by
`review-bench prepare` (83 files each). Planted defect in every copy: the temp cleanup ignored its ownership check
(`if (now !== null)` instead of `if (ours)`, `ai-framework/scripts/runtime/config.mts:1024`). All three reviewers reported it
at that line; `canary-check` returned caught: true for each.

Dispatched: code (2, independent: yes) | security (4, independent: yes) | test (5, independent: yes) | ux, eval, i18n (n/a)

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent, not shown cycle-1 reports; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the changes it lists are the coordinator's own fixes made after the reviewers reported (config.mts, mcp.test.mts), the report files under critique-out/09b-a1-audit2 and macOS .DS_Store files
prompt-sha256: 913b353e42f03dbda9559efd3d9725c08de36a6147dc696d7ea8d71744a3f356
cross-file interactions: reviewed (migrate to writer, merge to access validator, tests to writer)
canary: caught
Report: `audit-reports/a1-cycle-2/code.md`.

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent, not shown cycle-1 reports; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches (same changes as above); the reviewer reported writing one log file beside its allowed scratch folder and deleting it, outside the repo
prompt-sha256: b40a0c65f6ff38db5b6d3f80062bd69440228454d7141f58dbb83b4ba2e84712
cross-file interactions: reviewed (renderer, forbidden ids, lock code flow, access-row validator shared with the doctor)
canary: caught
Report: `audit-reports/a1-cycle-2/security.md`. Checklist (a)–(e) walked with probes.

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent, not shown cycle-1 reports; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches (same changes as above)
prompt-sha256: 7b8b82d1c013c47327ae2d9258e5c96d7b6b06b85f2fc74a574f88d283c3c33f
cross-file interactions: reviewed (migrate and render to writer, renderer parity, merge to access validator)
canary: caught
Report: `audit-reports/a1-cycle-2/tests.md`. Mutation pass by the reviewer.

## Findings

The canary findings (one per reviewer) are the planted defect and are not listed.

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| S1 | code, security | ai-framework/scripts/runtime/config.mts:995 | should-fix | `fstat` failing right after open left the empty temp | yes (security probe; author test) | fixed: removes only an empty single-link regular file, then refuses |
| S2 | security | ai-framework/scripts/runtime/config.mts:1030 | nit | a chmod of the toon during the write was undone | yes (probe) | fixed: mode added to the toon recheck |
| S3 | tests | ai-framework/scripts/mcp.test.mts:1456 | should-fix | ownership test did not pin each half of the check | yes (mutants) | fixed: failure-before-write swap test (identity) and in-place edit assertion (version); symlink swap test |
| S4 | tests | ai-framework/scripts/mcp.test.mts:1637 | should-fix | nested `declared`/`probe` keys and unknown `fix` untested | yes (mutants) | fixed |
| S5 | tests | ai-framework/scripts/mcp.mts:690 | should-fix | lock hint untested | yes (mutant) | fixed: exact text and `--json` code |
| S6 | tests | ai-framework/scripts/mcp.test.mts:1637 | should-fix | older `checkedAt` not asserted when rows are kept | yes | fixed |
| N1 | tests | ai-framework/scripts/mcp.test.mts:1511 | nit | mixed line-ending test accepts two codes | yes | acknowledged: a mixed file can fail to load first; both codes leave it untouched, and `patchMcpBlock` is asserted exactly |
| N2 | security | ai-framework/scripts/runtime/config.mts:864 | acknowledged | vendor order kept, so `[a,b]` and `[b,a]` render differently though `migrate` treats them as equal | — | acknowledged: sorting would make every existing unsorted block non-canonical |

## Evidence after fixes

- `mcp.test` 94/94. Mutants: identity half, version half, `fstat` window, mode recheck, nested keys (2), lock hint and kept
  `checkedAt` each fail a test; the canary fails 4.
- Whole suite: 2,552 tests, 2,550 pass, 2 skipped, 0 fail. setup-validator, `graphify --check`, `graphify-relations --check`,
  `changelog --check` and the doctor all exit 0.
- These cycle-2 fixes were not independently re-reviewed.
