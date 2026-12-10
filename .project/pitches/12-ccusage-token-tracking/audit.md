# Audit cycle 1 — 12-ccusage-token-tracking (Track A)

Target: commits fcfefa8..0a36f94 (base 66c41ce, pitch 11's head), whole-file review of `ai-framework/scripts/token-tool.mts`,
`ai-framework/scripts/token-usage-report.mts`, `ai-framework/hooks/scripts/session-ledger.mts`, `workflow-capture.mts` 140-160,
`workflow-doctor.mts` 1095-1140 and 1395-1410, and their tests. No UI, i18n or AI-prompt scope; ux-reviewer, i18n-checker and
eval-runner did not apply. Orca start returned `ready`; no Orca worker edited this pitch, so reviewers ran as native read-only
subagents on scratch copies made by `review-bench prepare` (42 files each, `ai-framework/rules/` included), each with one planted
canary. /build itself ran with in-session subagents, not Orca workers (the coordinator brief asked for that).

Dispatched: code (1 must, 7 should, 7 nit) | security (1 must, 0 should, 5 nit) | test (1 must, 3 should, 8 nit) | cross-pitch (1 pure, 3 shared, 3 nit)

Must-fix after verification: 0. Each reviewer's only must-fix was its planted canary (inverted unattributed sort, a missing
`continue` for other projects, a `CCUSAGE_*` passthrough in the environment); the repository code does not have them.

## code-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (only `.claude/scheduled_tasks.lock`, an ignored lock written by my own wake-up timer)
prompt-sha256: c8f2b04149c7223e6b097b64c6e30dd34d2a10a3b70160331fa4a1a1e2716b8f
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (token-tool to token-usage-report dynamic import, readSessionLedger to buildReport, doctor checks to readVerifiedReceipt)

## security-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (same single ignored lock file)
prompt-sha256: a0deb518587c259065c33b8e15e4543d43cba32cb5705b4fa3470ed0a65a2676
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (runCcusage to readVerifiedReceipt, writeOwned to the Archify receipt, ledger writer to reader)

## test-coverage-checker

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (same single ignored lock file)
prompt-sha256: 185ee747c96bbbc33e644041eb1c5a88bfac1ab02b7285caa1965723366f1a40
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (plan exit bullets S1, S3, S4, S5 mapped to tests)

## cross-pitch-conflict-checker

independent: no
read-only: verified by review-bench guard snapshot/check (read-only git commands only)
prompt-sha256: 313e312a2217f6b1795ee8e3124e789320015b3834f5517ddccbd5fbc4fdeff4 (the inline dispatch prompt, stored in my scratch folder)
model: claude-haiku (haiku override)
cross-file interactions: reviewed (plan file lists of pitches 06 and 11 against this diff)

## Owner-flagged items

- A, ledger check-to-open window: real, low severity (same user only; one allow-listed line). All three reviewers agreed. Fixed.
- B, owned-write copied from facts-gather: sound on its own merits (all three). Residual: marker written after the data (a crash
  locks the file until deleted, fails closed) and copy drift. Deferred to followups.
- C, OpenCode ids: the join never misattributes (exact or nothing), but a broken id match was silent. Fixed: the page now names it.
  The plugin does call `captureWorkflowEvent` (`ai-framework/hooks/scripts/opencode-plugin.ts:2`); real-id equality stays
  unconfirmed until the ledger sees an OpenCode session.
- Graph rebuild: the pre-commit hook regenerated `graphify-out/` on every pitch 12 commit; `graphify.mts --check` exit 0.

## Findings

| ID | Tier | Source | File | Issue | verified | Disposition |
|----|------|--------|------|-------|----------|-------------|
| S1 | should-fix | code, security, test | ai-framework/hooks/scripts/session-ledger.mts:103 | lstat then `open("a")` follows a link swapped in between; fchmod re-modes the target; hard links pass | yes (security probe; new race test red on HEAD) | fixed: fstat isFile, nlink 1, dev/ino |
| S2 | should-fix | code, test, security | ai-framework/scripts/token-usage-report.mts:105 | `dropped` and `otherProjects` never shown; a vendor whose ledger ids never match looks like "nothing captured" | yes (grep: no use in renderers) | fixed: per-vendor gap lines, attributed count per vendor row, Markdown gaps section |
| S3 | should-fix | code | ai-framework/scripts/token-usage-report.mts:108 | worktree sessions of this project count as other projects | yes (171 on the live run) | disclosed by S2 ("other folders, worktrees included"); matching worktree roots deferred |
| S4 | should-fix | test | ai-framework/scripts/token-tool.test.mts:803 | other-project test checked only session counts, not tokens, groups, models | yes | fixed; the new model-total assertion found S5 |
| S5 | should-fix | author-run (found by S4's test) | ai-framework/scripts/token-tool.mts:659 | Claude per-model breakdowns carry no `totalTokens`, so every Claude model showed 0 tokens | yes (live page had no Claude model in the top rows) | fixed: total derived only when all four parts are reported; live page now shows claude-sonnet-5-5 2.66B |
| S6 | should-fix | security, code | ai-framework/scripts/token-tool.mts:325 | any lstat error on the destination treated as absent | yes (code read; new EACCES test red on HEAD) | fixed: only ENOENT continues |
| S7 | should-fix | code, test, security | ai-framework/hooks/scripts/session-ledger.mts:102 | two hooks at the cap can both rotate, losing the `.1` generation | plausible | deferred → followups |
| S8 | should-fix | code, security | ai-framework/scripts/workflow-doctor.mts:35 | no doctor check that `.project/reports/` stays ignored | partly (`.gitignore:22` ignores it today) | deferred → followups |
| S9 | should-fix | code, test, security | ai-framework/scripts/token-usage-report.mts:353 | marker written after the data; copy of facts-gather's contract will drift | yes | deferred → followups (share with facts-gather) |
| S10 | should-fix | cross-pitch | ai-framework/scripts/workflow-doctor.mts | pure overlap with pitch 11 S6 plan | yes (plan lines; 12's hunks are insertions) | merge order: 11 is below this branch; 12 lands after |
| S11 | should-fix | cross-pitch | README.md, .project/status.md, graphify-out/ | shared edits; README row replaced in place | yes | hand merge at ship; regenerate graph after any rebase |
| N1 | nit | code, test | ai-framework/scripts/token-tool.mts:150 | `process.arch` read directly | yes | acknowledged → followups |
| N2 | nit | code, test | ai-framework/scripts/token-tool.mts:787 | `run` uses the raw cwd, `report` the realpath | yes | acknowledged → followups |
| N3 | nit | code | ai-framework/scripts/token-tool.mts:254 | pax size carried to the next header | plausible (pinned tarballs; fails closed) | acknowledged |
| N4 | nit | code | ai-framework/scripts/token-usage-report.mts:124 | two fallback models in one row count the session twice | yes | acknowledged |
| N5 | nit | test | ai-framework/hooks/scripts/session-ledger.test.mts:101 | hostile-file test covers only the no-newline path | yes | acknowledged |
| N6 | nit | test | ai-framework/scripts/token-tool.mts:736 | duplicate session ids in one document not de-duplicated | plausible | acknowledged |
| N7 | nit | code | ai-framework/scripts/token-tool.mts | 828 lines (cohesion exception recorded in plan deviations) | yes | acknowledged |
| N8 | nit | cross-pitch | .project/pitches/12-ccusage-token-tracking/plan.md | S1 names `ai-framework/tools/`; pin moved to `integrations/` | yes | acknowledged (deviation logged at S1) |
| R1 | refuted | code | ai-framework/scripts/token-usage-report.mts:134 | unattributed groups sort first | canary | planted canary, not in repo |
| R2 | refuted | test | ai-framework/scripts/token-usage-report.mts:108 | other-project rows added to totals | canary | planted canary, not in repo |
| R3 | refuted | security | ai-framework/scripts/token-tool.mts:554 | `CCUSAGE_*` forwarded to ccusage | canary | planted canary, not in repo |

## Evidence

- Regression tests: one `audit:` test in `session-ledger.test.mts` (link swapped in at the open, hard link) and two in
  `token-tool.test.mts` (EACCES destination, gap lines), plus totals assertions in the join test. With the HEAD sources restored
  they fail (ledger 1 fail; token-tool 2 fail, and the file does not load without `coverageGaps`); with the fixes token-tool,
  session-ledger and workflow-capture pass 87 of 87.
- Wider suites: workflow-doctor 165, opencode-plugin 16, project-state 63, docs-links 17, runtime invariants 8, all fail 0.
- Live run: `token-tool report` exit 0; Archify validate 0 errors, 0 warnings; deliver exit 0. Output stays ignored
  (`git check-ignore`), no home path in `tokens.html` or `tokens.toon`.
- First attributed session: entering /audit through the Skill tool wrote the first ledger row (mode 0600). The page now shows
  `12-ccusage-token-tracking, Claude: 1 session, 56.8M tokens, $26.44`.
- Cycle 2 not run: no must-fix, and every fix has its own red-then-green test.
