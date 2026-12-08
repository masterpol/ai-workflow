# Audit cycle 1 — 09b-manage-mcp track A1 (2026-12-08)

Scope: A1 S1–S4 (toon `integrations.mcp` list and validator, readers moved to the toon, `mcp.mts migrate` and the toon block
writer, `check --vendor` merge, docs). Orca off for this run (`orca=normal`); native subagents on scratch copies made by
`review-bench prepare` (82 files each). Planted defect in every copy: the non-canonical block guard inverted
(`current === undefined &&` instead of `||`, `ai-framework/scripts/runtime/config.mts:921`), which breaks one scratch test.
All three reviewers reported it at that line; `canary-check` returned caught: true for each.

Dispatched: code (6, independent: yes) | security (10, independent: yes) | test (14, independent: yes) | ux (n/a, no UI) | eval (n/a, no AI-prompt scope) | i18n (n/a) | cross-pitch (author-run, 0 conflicts)

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under critique-out/09b-a1-audit
prompt-sha256: 79a95b077bdcc2c7401d8fb37739f8c9b714b087ca0e4b9cbac52e1b54bed29e
cross-file interactions: reviewed (writer, migrate, config-migrate renderer, doctor reader)
canary: caught
Report: `audit-reports/a1-cycle-1/code.md`. Checklist (coding standards and boundaries) walked item by item.

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under critique-out/09b-a1-audit
prompt-sha256: 85217d31844ae93267d9d9d9467c11ea4d4768f8ef464c8da16529254ee53e30
cross-file interactions: reviewed (writer, migrate, access merge and row validator, config-migrate, doctor)
canary: caught
Report: `audit-reports/a1-cycle-1/security.md`. Checklist (a)–(h) walked item by item with commands; doctor MCP check read only (scratch copy lacked `skill-defaults.json`).

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under critique-out/09b-a1-audit
prompt-sha256: edccc4b7b3ea820aea6bebb4a0256637c381fa8647a8b2fdf7451b0cb3892808
cross-file interactions: reviewed (renderer shared by config-migrate and the writer; migrate to writer; access merge)
canary: caught
Report: `audit-reports/a1-cycle-1/tests.md`. Mutation pass by the reviewer; doctor MCP check not mutated.

Cross-pitch check (author-run, not a review): pitch 10 names five A1 files (`mcp.mts`, `mcp.md`, `vendors.md`,
`CHANGELOG.md`, `VERSION`); it is shaped only and sequenced after A1 ships, so the overlap is adjacent and ordered, not
concurrent. Pitch 06 shares no file.

## Findings

The canary findings (code 1, security 1, tests 1) are the planted defect and are not listed.

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| M1 | code, security | ai-framework/scripts/runtime/config.mts:1012 | must-fix | temp file left when the write fails before `written` is set | yes: ENOSPC stub left `.ai-workflow.toon.<uuid>.tmp` | fixed: identity recorded right after open; cleanup by identity, and by version once written |
| S1 | code | ai-framework/scripts/runtime/config.mts:859 | should-fix | renderer wrote unvalidated input (`vendors[2]: a,a`) | yes | fixed: renders the validated copy |
| S2 | code | ai-framework/scripts/mcp.mts:667 | should-fix | dead `"missing"` branch | yes | fixed |
| S3 | security | ai-framework/scripts/mcp.mts:546 | should-fix | kept access rows re-stored extra fields | yes (row validator allowed unknown keys) | fixed: row, `declared` and `probe` refuse unknown keys |
| S4 | security | ai-framework/scripts/runtime/config.mts:989 | should-fix | publish widened the toon mode 600 to 644 | yes | fixed: temp takes the toon's permission bits |
| S5 | security | ai-framework/scripts/mcp.mts:612 | should-fix | legacy `constructor`/`prototype` ids gave a misleading IO refusal | yes | fixed: `registry-invalid` |
| S6 | tests | ai-framework/scripts/runtime/config.mts:891 | should-fix | 2–12: guards with no killing test (line endings, oversize, candidate checks, root identity, cleanup ownership, trimming, renderer, legacy parser, migrate branches, `--apply` parsing, merge homes) | yes (mutants) | fixed: 13 tests; 24 of 24 mutants now fail a test |
| N1 | code | ai-framework/scripts/mcp.mts:642 | nit | `let current = {}` | yes | fixed (`const`) |
| N2 | code | ai-framework/scripts/runtime/config.mts:962 | nit | `writeMcpSection` long; always-true check | yes | deferred to A2 (writer is extended there) |
| N3 | security | ai-framework/scripts/runtime/config.mts:858 | nit | vendor ids `null`, `true`, `123` refused late as CANDIDATE-INVALID | yes | deferred → `_followups.md` (fails closed) |
| N4 | security | ai-framework/scripts/runtime/config.mts:946 | nit | stale docstring (hard link) | yes | fixed |
| N5 | security | ai-framework/scripts/mcp.mts:690 | nit | no stale-lock hint in `migrate` | yes | fixed |
| A1 | security | ai-framework/scripts/runtime/config.mts:961 | acknowledged | path-based root pin; window between recheck and rename | — | acknowledged (same as the other writers; dirfd is out of scope) |
| A2 | security | ai-framework/scripts/runtime/config.mts:619 | acknowledged | doctor config check prints unknown key names | — | acknowledged (existing behaviour of every config section) |

## Evidence after fixes

- `mcp.test` 88/88; `mcp`, `config`, `config-migrate` and `workflow-doctor` suites 391/391.
- Whole suite: 2,546 tests, 2,544 pass, 2 skipped, 0 fail.
- 24 of 24 mutants fail a test, covering each fix and each guard the test reviewer found surviving.
- setup-validator, `graphify --check`, `graphify-relations --check`, `changelog --check` and the doctor all exit 0.
