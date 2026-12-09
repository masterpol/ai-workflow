# Audit cycle 1 — 09b-manage-mcp track A2b (2026-12-08)

Scope: A2b S1–S5 (`sync --apply` adoption incl. new servers, vendor removal writers, removal rules and journal, `recover`,
contract, 2.70.0). Orca bypassed (`orca=normal`); native subagents on scratch copies made by `review-bench prepare` (29 files each).
Planted defect in every copy: the count gate loosened (`options.confirmCount === undefined` for `options.confirmCount !== removals.length`,
`ai-framework/scripts/mcp-sync.mts:510`), which fails one scratch test. All three reviewers reported it at that line as must-fix;
`canary-check` returned caught: true for each.

Dispatched: code (4, independent: yes) | security (5, independent: yes) | test (6, independent: yes) | ux (n/a, no UI) | eval (n/a, no AI-prompt scope) | i18n (n/a) | cross-pitch (author-run, 0 conflicts: pitch 10 plans after 09b)

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/a2b-cycle-1
prompt-sha256: 97e1afe865c86b2352ce2140aab658ccc524e736e701f612d9b2e7bf62bd4a44
cross-file interactions: reviewed (applySync with removeEntry and held-lock writers, journal and ledger sharing writeMcpDataFile, recover against readVendorEntries)
canary: caught
Report: `audit-reports/a2b-cycle-1/code.md`. Checklist (coding standards and boundaries) walked item by item.

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/a2b-cycle-1
prompt-sha256: a966b4a6b5de0ff50dc36ec5e88a027a1dbb5dfce548d96c45094c5f30b72714
cross-file interactions: reviewed (planner, applySync, removeEntry, journal, recover)
canary: caught
Report: `audit-reports/a2b-cycle-1/security.md`. Checklist §9 walked with three PoCs in the copy (injected runners, temp homes).

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/a2b-cycle-1
prompt-sha256: 94374a040890b5cf26e896c4147c14e7e1b5159cea93cead4ebf2c6e3747bafa
cross-file interactions: reviewed (plan to applySync to removeEntry to journal to recover)
canary: caught
Report: `audit-reports/a2b-cycle-1/tests.md`. Mutants run by the reviewer across applySync, recover, removeEntry and the transport readers.

## Findings

| ID | Source | Tier | File | Issue | verified | Disposition |
|----|--------|------|------|-------|----------|-------------|
| C0 | all three | must-fix (canary) | ai-framework/scripts/mcp-sync.mts:510 | the planted count-gate defect | canary | not in the real tree (line reads `options.confirmCount !== removals.length`) |
| S1 | security | should-fix | ai-framework/scripts/mcp-sync.mts:509 | project opened at the user home: Cursor's project and user config are one file, so a project-scope removal edited the machine-wide config without `--confirm-user-scope` | yes (PoC) | fixed: `isUserWide` treats a project-scope config that is the same file (dev/ino after realpath) as a user-scope location as user scope; test with project == HOME; mutant fails it |
| T2 | tests | should-fix | ai-framework/scripts/mcp-sync.mts:510 | threshold factor not pinned | yes (mutant survived) | fixed: 1-of-4 case; ×1, ×3, ×5 mutants fail |
| T3 | tests | should-fix | ai-framework/scripts/mcp-sync.mts (applyRemovals) | record lookup project key and missing-record branch untested | yes | fixed: exported `ledgerRecordFor` tested (project key, missing, project); the `refused`/`invalid-target` line itself is unreachable through `applySync` (rows and records come from one plan) |
| T4 | tests | should-fix | ai-framework/scripts/mcp-sync.mts (recoverJournal) | refused final journal write in `recover` untested | yes | fixed: `blocked` / `journal-write-failed`, entry stays pending; mutant fails |
| N1 | security, code | nit | ai-framework/scripts/mcp-remove.mts:198-200 | `JSON.stringify` throw escaped `removeEntry` and stopped later removals | yes (PoC) | fixed: `refused` / `unsupported-form`, file untouched; a throw in `applyRemovals` is `unknown` and the loop continues; mutants fail |
| N2 | security | nit | ai-framework/scripts/mcp-sync.mts:210-216 | `writeJournalHeld` lacked the held-lock and entry checks | yes | fixed: `lock-not-held`, `invalid-records`; mutants fail |
| N3 | code | nit | ai-framework/scripts/mcp-sync.mts:600 | `journal-write-failed` also returned by the final clear | yes | fixed: distinct `journal-clear-failed` with its own fix line |
| N4 | code | nit | ai-framework/scripts/mcp-sync.mts:674 | `recover` dropped a ledger record by key without its home | yes | fixed: home compared; three mutants fail |
| N5 | code | nit | ai-framework/scripts/mcp-remove.mts:198 | JSON re-emit changes big integers and duplicate keys elsewhere | yes | documented in `mcp.md` |
| N6 | security | nit | ai-framework/scripts/mcp-sync.mts:510 | count denominator includes other homes' records | — | acknowledged: documented choice in `mcp.md` |
| N7 | tests | nit | ai-framework/scripts/mcp-sync.mts:116, settle | `isPrivateFile` catch flip, two-location `config` compare, journal read only with removals | — | acknowledged: race-only or equivalent today |
| N8 | code | nit | applySync, removeJsonEntry | over 50 lines | — | acknowledged: single guarded transactions; recorded in deviations |

## Evidence (after fixes, coordinator)

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/*.test.mts ai-framework/scripts/runtime/*.test.mts`: tests 2645, pass 2643, fail 0, skipped 2.
- `setup-validator.mts`, `graphify.mts --check` (after rebuild), `graphify-relations.mts --check`, `changelog.mts --check`: exit 0.
- `workflow-doctor.mts`: READY WITH WARNINGS (1), the pre-existing `bundle-sync.test.mts` `node:util` test-boundary warning.
