# Audit cycle 1 — fix-installed-project-tests (2026-11-30)

Orca run `run_49e0ea226838`. Planted defect in every copy of this cycle: the size limit removed from the object payload check. The real files do not have it.

## code-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: d0b034fc43e5cf1f72179dca4c065bdb0697f5a24b7a9f0a9e3ab25368f0e5d5
cross-file interactions: reviewed (collectReport callers, doctor model routing, graph relations check, skip conditions)
canary: caught

Report: `audit-reports/code.md`.

## security-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: 29aa2b7f1275a1648f114b203a871878cf5c2133c30e4062701d94e925fb752e
cross-file interactions: not reviewed (changed lines, their reads and the ledger path)
canary: caught

Report: `audit-reports/security.md`.

## test-coverage-checker

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before this cycle's first launch, clean after its reviews
prompt-sha256: b552af682ce60b950dceba4fc550b5195cb65957c628ce7dd891aee6bbe7a933
cross-file interactions: not reviewed (coverage of the contract rules)
canary: caught

Report: `audit-reports/tests.md`.

## Findings (planted defect left out)

| ID | Source | Severity | Issue | verified | Disposition |
|----|--------|----------|-------|----------|-------------|
| M1 | tests | must-fix | The model-setting fixtures followed local routing in the source repository | yes, by reading the code | Fixed in the cycle 1 fix |
| M2 | code, tests | must-fix | The preflight fixture omitted files a valid project relations file names | two reviewers reproduced | Copier added in the cycle 1 fix; removed after cycle 2 |
| S1 | tests | should-fix | No test for a class instance payload or the second fixture's routing result | reviewer mutants | Fixed |
| S2 | security | should-fix | Object payloads run getters or `toJSON` for direct code callers; command input is parsed JSON | reviewer probe | Deferred |
| S3 | security | should-fix | The preflight rules copy did not check ancestor links | reviewer probe | Code removed after cycle 2 |
| A1 | security, tests | acknowledged | Older copy filters and a legacy routing file case | reviewer probes | Noted |

