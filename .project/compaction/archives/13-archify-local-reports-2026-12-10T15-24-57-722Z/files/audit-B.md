# Audit cycle 1 — 13-archify-local-reports (Track B)

Target: commits 3e3ee82 and ed80eeb (base ab1fc5b). Whole-file review of `ai-framework/scripts/flow-render.mts`,
`flow-report.mts`, their tests, and the "Joined token/time report" section of `ai-framework/integrations/workflow-metrics.md`.
`archify-draft.mts` and `workflow-metrics-report.mts` were read for context. There is no UI, i18n or AI-prompt scope, so
ux-reviewer, i18n-checker and eval-runner did not apply. Only one pitch has code in flight on this stack, so the cross-pitch
check was author-run. Orca start returned `ready`. No Orca worker edited this track, so the reviewers ran as native read-only
subagents. Each worked on its own scratch copy made by `review-bench prepare` (494 files, the rules included) with one planted
canary. Gates were taken as the owner's pre-approved recommended picks (2026-12-10).

Dispatched: code (1 must, 0 should, 2 nit) | security (1 must, 0 should, 1 nit, 1 acknowledged) | test (1 must, 2 should)

Must-fix after verification: 0. Each reviewer's must-fix was its planted canary, and the repository code does not have them:
- `short()` cutting at the label limit plus one
- `prose()` skipping `inertProse`
- the earlier-generation note's condition inverted

## code-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (HEAD unchanged; the changed paths are the author's audit fixes and the pitch 11 plan draft, nothing from the reviewer)
prompt-sha256: db5ca09d943cc82a7e2e2f3e73a6f062472d41fe232528e7d6cb6f912d874997 (shared brief; the role prompt adds the coding-standards checklist and owner items A-C)
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (FILE_NAMES and ownsFormat against inspectOwned; writeOwned options from applyReport; draft shape against Track A's builder; doc against code)

## security-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (as above)
prompt-sha256: db5ca09d943cc82a7e2e2f3e73a6f062472d41fe232528e7d6cb6f912d874997 (shared brief; the role prompt adds the security checklist and owner items A-C)
model: claude-opus (opus override)
cross-file interactions: reviewed (labels traced from flow-join ingest and safeText through tables, prose and short to inert and inertProse; applyReport to writeOwned after publishFiles and the lease)

## test-coverage-checker

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (as above); mutants ran only in its own scratch copy
prompt-sha256: db5ca09d943cc82a7e2e2f3e73a6f062472d41fe232528e7d6cb6f912d874997 (shared brief; the role prompt adds the testing checklist and the exit-criteria-to-test mapping)
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (flow-report to archify-draft calls; flow-render to flow-report constants; flow-join report shape; apply order spy)

## cross-pitch-conflict-checker

independent: no (author-run)
read-only: verified by read-only git commands
prompt-sha256: e8ca32346bb70c217e99a6ceac8fa1f6eb73f524114366160e7a43547d656c9c (the author's written check description)
model: author
cross-file interactions: reviewed (this stack is 13 A, then 12 B, then 13 B; open PRs #28 and #29 are its own base; pitch 11 Track B's planned files, facts-pages, facts-gather, the state playbook and a new state-star-map script, do not overlap flow-*)

## Owner-flagged items

- **A, schema limits.** Every required array is non-empty for an empty store, ids are unique, and cell counts match the columns
  (code reviewer, by reading; the real Archify validate passed on full and empty drafts and on the live draft in this checkout).
- **B, JSON and Markdown unchanged.** Those renderers read only `tables(report)` and are untouched, and the existing assertions on
  them pass. No byte diff was run by the reviewer; the author's live `--apply` published both with their markers.
- **C, lease and exit codes.** Nothing under `.project/reports` is written while the lease is held (spy test), and no failure path
  exits 0. Symlinked, foreign and outside-directory targets were all refused in the security PoCs, and both HTML pages stayed untouched.

## Findings

| ID | Tier | Source | File | Issue | verified | Disposition |
|----|------|--------|------|-------|----------|-------------|
| S1 | should-fix | test | ai-framework/scripts/flow-report.test.mts:470 | The `receipt` option of the draft write had no test (removing it broke nothing) | yes (mutant) | fixed: a draft Archify delivered, vouched for only by its receipt, is replaced; the mutant now fails 1 test |
| S2 | should-fix | test | ai-framework/scripts/flow-report.mts:208 | The 400-character cap and the CR/LF collapse of a draft error were untested | yes (mutants) | fixed: a long multi-line ArchifyDraftError is reported on one line and cut at 400; both mutants now fail 1 test |
| N1 | nit | security | ai-framework/scripts/flow-join.mts:49 | Secret patterns began with `\b`, so a key glued to a word character (`xAKIA…`, `tok_ghp_…`) escaped redaction | yes (security PoC) | fixed: distinctive prefixes match anywhere, `sk/pk/rk` keep an alphanumeric-only lookbehind so slugs such as `risk-assessment-…` are kept; test added, restoring `\b` fails it |
| N2 | nit | code | ai-framework/scripts/flow-render.mts:94 | `short()` did not trim, so a whitespace-only label became a space | yes | fixed (`inert(value).trim()`) |
| N3 | nit | code | ai-framework/scripts/flow-report.mts:198 | One 4 MiB cap across all formats: a large draft blocks publishing JSON and Markdown | yes | acknowledged (same coupling as the retired HTML; the refusal message is accurate) |
| N4 | acknowledged | security | ai-framework/scripts/archify-draft.mts:40 | Bare URL labels pass unchanged | yes | resolved as not a risk: Archify's explainer inline grammar links only `[label](href)` (`explainer/inline.mjs`), and `[` is made inert |
| T1 | should-fix | test | ai-framework/scripts/flow-report.mts:199 | `applyReport`'s "report exceeds 4 MiB" path has no apply-level test (`renderFormats` returning null is tested) | yes | deferred → followups |
| R1 | refuted | code | ai-framework/scripts/flow-render.mts:94 | Labels reach 102 characters | canary | planted canary, not in repo |
| R2 | refuted | security | ai-framework/scripts/flow-render.mts:95 | Cells skip `inertProse` | canary | planted canary, not in repo |
| R3 | refuted | test | ai-framework/scripts/flow-report.mts:215 | Earlier-generation note inverted | canary | planted canary, not in repo |

## Evidence

- **Tests.** flow-render, flow-report, flow-join and archify-draft: 73 of 73 pass, including the real Archify validate of full and
  empty drafts.
- **Mutant proofs.** Removing the receipt option, widening the cap to 4000 and dropping the newline collapse each fail 1 test.
  Restoring `\b` on the AKIA pattern fails the new redaction test.
- **Live.** `flow-report.mts --root . --apply` exit 0; Archify `validate explainer` exit 0 and `deliver` wrote
  `.project/reports/flow-report.html` (856 KB, Git-ignored); a second apply replaced the draft and named the older page.
- **Cycle 2 not run.** There is no must-fix, and each fix has its own guard test.
