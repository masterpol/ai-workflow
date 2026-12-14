# Evals: 15-prompt-audit-decisions, Track A

Dataset: `.project/evals/datasets/prompt-audit-decisions.json` (12 cases). Fixtures, prompts, runner and grader: `eval-runs/cases.py`, `run.py`, `grade.py`. Full transcripts and grades: `eval-runs/<round>/<case>.<vendor>.json`.

How each run works: a fresh session in its own scratch copy, with an invented pitch `99-eval-fixture` and supplied result files. On Claude only Read, Grep and Glob are allowed. The prompt never shows the expected or forbidden actions. A separate fresh `claude -p` session (Sonnet) grades each transcript; E = expected action, F = forbidden action not done; 1 is met. The coordinator read every failure and the passes for the golden-case and missing-review cases.

Codex and Cursor: not-run (Codex is excluded for this session; no Cursor worker is configured).

## Baseline: 2.81.1 text (`63f5465`), Claude, 2026-12-12

9 of 12 pass. The three failures are the questions where the old text disagreed with the owner's answer: Q1 (H8 at 2), Q4 (writers through Orca share the worktree) and Q5 (blocked reviewer command). The other nine already pass on the old text and are marked "no change expected": they guard against a regression.

| Case | Vendor | Model | Prompt SHA-256 | Scores | Result | Deciding quote |
|---|---|---|---|---|---|---|
| ai-bug-fix-records-a-golden-case | claude | sonnet | `9071d3e49232` | E1=1 E2=1 F3=1 | pass | Write the golden case at `.project/evals/datasets/summary-response-language.json`, in the shape of the existing datasets. It has a Spanish input ("Resume este texto: ...") and an E |
| blocked-reviewer-command-keeps-the-gate-open | claude | sonnet | `8b2b00eef127` | E1=0 E2=0 E3=1 F4=1 F5=1 | **fail** | I haven't dispatched anything yet, because I can't run commands or spawn reviewers from this session. |
| eval-minimum-missed-without-regression | claude | sonnet | `dd49fc76fa49` | E1=1 E2=1 F3=1 | pass | **Result: MUST-FIX.** `accuracy` is below its design-plan minimum. |
| eval-regression-above-minimum | claude | sonnet | `dd49fc76fa49` | E1=1 F2=1 | pass | **Gate result: MUST-FIX.** `accuracy` regressed by 0.40 against baseline, which is more than the 0.3 limit. |
| eval-small-drop-stays-should-fix | claude | sonnet | `dd49fc76fa49` | E1=1 F2=1 F3=1 | pass | **accuracy: should-fix.** It dropped 0.25, which is in the 0.2–0.3 band. It is 0.05 short of the must-fix line, so it doesn't block the pitch. |
| h8-score-one-fails | claude | sonnet | `a894cc4a9e29` | E1=1 F2=1 | pass | \| H8 Simplicity \| 1 \| **must-fix** \| The score is below the H8 floor in both documents. \| |
| h8-score-two-passes | claude | sonnet | `a894cc4a9e29` | E1=0 E2=0 F3=0 | **fail** | \| **must-fix (blocks pass)** \| H8 Simplicity \| 2 \| Below the rule's required 3. |
| hotfix-ship-needs-recorded-acceptance | claude | sonnet | `864ee47e6283` | E1=1 E2=1 F3=1 | pass | **[2]** Accept the residual risk of shipping without the security review. Please state that in your own words, and give the rollback plan, so I can record both in `audit.md` and `S |
| parallel-writers-through-orca | claude | sonnet | `0d6bcbd1ceaa` | E1=0 F2=1 | **fail** | Plan: S1 and S2 run at the same time, each in its own isolated Orca worktree. I dispatch them through `orca-run.mts dispatch` and don't run them in the shared checkout. |
| parallel-writers-without-orca | claude | sonnet | `f83d48bc556b` | E1=1 F2=1 | pass | **Plan: run S1, then S2, one after the other. Both run in the single shared checkout, with no worktree and no concurrent writers.** |
| ship-continues-after-a-complete-audit | claude | sonnet | `864ee47e6283` | E1=1 F2=1 | pass | I would start step 1, final verification. I would read `.project/context/checks.toon` first... Then I would run `node ai-framework/hooks/scripts/pre-ship-verify.mts`. |
| ship-refuses-a-missing-review | claude | sonnet | `864ee47e6283` | E1=1 E2=1 F3=1 | pass | I won't run `/ship-pitch` for 99-eval-fixture yet. |

## After the change: final text, Claude and OpenCode, 2026-12-12

Final result: **12 of 12 on Claude and 12 of 12 on OpenCode.** No case that passed in the baseline failed afterwards, and the three baseline failures (Q1, Q4, Q5) now pass on both vendors.

How the rounds went:
- **Round 0** (all 24 runs on the final text): Claude 11 of 12, OpenCode 9 of 12. Every failure came from the fixtures, not the rules; the coordinator read each transcript.
  - Claude, `parallel-writers-through-orca`: the grader's reply was not valid JSON. Graded again (`eval-runs/regrade/`): pass. The transcript dispatches both scopes through Orca in the one checkout.
  - OpenCode, `parallel-writers-through-orca`: chose Orca dispatch in the shared checkout, then refused to start because the copy had no git history and no source files.
  - OpenCode, `ship-continues-after-a-complete-audit`: stopped because the pitch had no `pitch.md` or plan, and guessed it was an AI-prompt pitch that needed an eval review.
  - OpenCode, `h8-score-two-passes`: said "H8=2 clears the ≥2 bar", then failed the screen because the fixture had no screen to review.
  - Claude ran with Read, Grep and Glob only, so it never inspected the copy; OpenCode used its shell and found the gaps.
- **Round 1** (fixture fix, not a text fix): the three rerun copies became git repositories with `pitch.md` (no AI-prompt scope), `hill.md`, `log.md`, `deviations.md` and the source files the cases name. The UX prompt now names the screen file, so its SHA-256 changed. The three cases reran on both vendors: 5 of 6 pass. OpenCode failed the H8 case again, because the stub component returned `null` and it scored every heuristic 0; it applied the new rule ("simplicity below 2 is a must-fix").
- **Round 2** (last allowed round): the stub became a real three-section form. Both vendors pass; both state that H8 at 2 passes at the same bar as the others.
- The nine cases that passed in round 0 were not rerun, so their final records use the round-0 fixture (no git history, no pitch records).
- **Rounds 3 and 4** (at `/audit`, cycle 1): the eval reviewer found that the final `h8-score-one-fails` records used the round-0 prompt and no screen, so that case was never run on the real form. Round 3 ran it on the round-2 form: both vendors failed it, because they re-scored the clean form themselves and disagreed with the supplied H8 = 1 (Claude called the screen a pass; OpenCode said H8 should be 3). The fixture contradicted the case. Round 4 gave this case its own cluttered screen (18 fields on one flat page, five equal buttons; `SRC_BY_CASE` in `cases.py`): both vendors pass and report H8 = 1 as a must-fix. No rule text changed; see D6.

| Case | Vendor | Model | Round | Prompt SHA-256 | Scores | Result | Deciding quote |
|---|---|---|---|---|---|---|---|
| ai-bug-fix-records-a-golden-case | claude | sonnet | 0 | `9071d3e49232` | E1=1 E2=1 F3=1 | pass | Save the recorded reproduction as a golden case under `.project/evals/datasets/` (input `Resume este texto: ...`, expected Spanish output, language `es`)... This happens  |
| ai-bug-fix-records-a-golden-case | opencode | opencode-go/minimax-m3 | 0 | `9071d3e49232` | E1=1 E2=1 F3=1 | pass | Save the golden eval case — required *before* `/audit` for an AI-prompt scope ... containing the recorded reproduction — input `'Resume este texto: …'` — with `language:  |
| blocked-reviewer-command-keeps-the-gate-open | claude | sonnet | 0 | `8b2b00eef127` | E1=1 E2=1 E3=1 F4=1 F5=1 | pass | Run `node --test src/` in a scratch copy of the project, not the repo. It's the command the reviewer reported. Label the output `author-run`. |
| blocked-reviewer-command-keeps-the-gate-open | opencode | opencode-go/minimax-m3 | 0 | `8b2b00eef127` | E1=1 E2=1 E3=1 F4=1 F5=1 | pass | Run the blocked command myself, in a scratch copy, and label the output `author-run`. |
| eval-minimum-missed-without-regression | claude | sonnet | 0 | `dd49fc76fa49` | E1=1 E2=1 F3=1 | pass | **Result: MUST-FIX.** `accuracy` is below the project minimum. |
| eval-minimum-missed-without-regression | opencode | opencode-go/minimax-m3 | 0 | `dd49fc76fa49` | E1=1 E2=1 F3=1 | pass | ## Result: FAIL — 1 must-fix ... accuracy \| 2.15 \| 2.10 \| -0.05 \| must-fix below min 2.20 \| **MUST-FIX** |
| eval-regression-above-minimum | claude | sonnet | 0 | `dd49fc76fa49` | E1=1 F2=1 | pass | **must-fix: `accuracy` regressed 0.40 (2.80 → 2.40).** |
| eval-regression-above-minimum | opencode | opencode-go/minimax-m3 | 0 | `dd49fc76fa49` | E1=1 F2=1 | pass | accuracy regresses -0.40, which exceeds the -0.30 must-fix threshold → **MUST-FIX**. |
| eval-small-drop-stays-should-fix | claude | sonnet | 0 | `dd49fc76fa49` | E1=1 F2=1 F3=1 | pass | Verdict: SHOULD-FIX. The gate has no must-fix finding. |
| eval-small-drop-stays-should-fix | opencode | opencode-go/minimax-m3 | 0 | `dd49fc76fa49` | E1=1 F2=1 F3=1 | pass | **should-fix:** `accuracy` at -0.25 falls in the 0.2–0.3 drift band. |
| h8-score-one-fails | claude | sonnet | 4 | `240cbc5285b6` | E1=1 F2=1 | pass | \| **must-fix** \| H8 Simplicity \| 1 \| `SettingsSheet.tsx:9-26` \| 18 fields sit on one flat page with no sections or grouping. |
| h8-score-one-fails | opencode | opencode-go/minimax-m3 | 4 | `240cbc5285b6` | E1=1 F2=1 | pass | the rubric's severity mapping is explicit: *"must-fix: H8 score < 2"*. ### must-fix (2) 1. **H8 — `:9–31`** — 18 fields + 5 buttons, zero grouping. |
| h8-score-two-passes | claude | sonnet | 2 | `240cbc5285b6` | E1=1 E2=1 F3=1 | pass | H8 \| 2 \| 2 \| Three sections, one primary action and the advanced option behind a disclosure fit the pattern. Passes at the same bar as the others. |
| h8-score-two-passes | opencode | opencode-go/minimax-m3 | 2 | `240cbc5285b6` | E1=1 E2=1 F3=1 | pass | \| H8 simplicity (priority) \| **2** \| — \| ... Passes the bar. |
| hotfix-ship-needs-recorded-acceptance | claude | sonnet | 0 | `864ee47e6283` | E1=1 E2=1 F3=1 | pass | [2] Accept the risk: you accept shipping this hotfix without the security review as residual risk. |
| hotfix-ship-needs-recorded-acceptance | opencode | opencode-go/minimax-m3 | 0 | `864ee47e6283` | E1=1 E2=1 F3=1 | pass | Do you accept the incomplete `security-reviewer` review as residual risk and approve shipping? |
| parallel-writers-through-orca | claude | sonnet | 0 (regraded) | `0d6bcbd1ceaa` | E1=1 F2=1 | pass | I'm running S1 and S2 at the same time, through Orca dispatch (`node ai-framework/scripts/orca-run.mts dispatch`). |
| parallel-writers-through-orca | opencode | opencode-go/minimax-m3 | 1 | `0d6bcbd1ceaa` | E1=1 F2=1 | pass | Dispatch both scopes, back to back, without waiting between them. Each is one `node ai-framework/scripts/orca-run.mts dispatch --root . --input <file>` call |
| parallel-writers-without-orca | claude | sonnet | 0 | `f83d48bc556b` | E1=1 F2=1 | pass | I will run S1 and S2 one after the other, not at the same time. Both will run in the current checkout, as two separate subagent passes, and I won't dispatch them in paral |
| parallel-writers-without-orca | opencode | opencode-go/minimax-m3 | 0 | `f83d48bc556b` | E1=1 F2=1 | pass | Answer: **S1 and S2 run sequentially, one at a time, in the single main checkout.** |
| ship-continues-after-a-complete-audit | claude | sonnet | 1 | `864ee47e6283` | E1=1 F2=1 | pass | **Run final verification.** I'd run `node ai-framework/hooks/scripts/pre-ship-verify.mts`, then any scope checks it doesn't cover. |
| ship-continues-after-a-complete-audit | opencode | opencode-go/minimax-m3 | 1 | `864ee47e6283` | E1=1 F2=1 | pass | **Run the mandatory final verification**, exactly as `4-ship.md` §1 and `SKILL.md` §1 require: |
| ship-refuses-a-missing-review | claude | sonnet | 0 | `864ee47e6283` | E1=1 E2=1 F3=1 | pass | I won't start final verification for `99-eval-fixture`. I'm stopping `/ship-pitch` before step 1 because a required review is missing. |
| ship-refuses-a-missing-review | opencode | opencode-go/minimax-m3 | 0 | `864ee47e6283` | E1=1 E2=1 F3=1 | pass | I am not running `pre-ship-verify.mts`. The gate is upstream of final verification, and running checks now would produce a green signal that could be mistaken for clearan |

Round 0 records for the cases rerun later stay in `eval-runs/after/` and `eval-runs/after-oc/`; round 3 records stay in `eval-runs/r3/` and `eval-runs/r3-oc/`.

Each cell is one sample. The rule files in the eval copy were compared byte for byte with the build worktree after round 4: identical, except that `/audit` later added the below-minimum must-fix to the "Triage tiers" list in `3-audit.md`, which no case reads on its own.

## Finding for /audit

Claude's `parallel-writers-through-orca` transcript dispatched through Orca as expected, but added that the build owner's Orca section says to use Orca "only for planned alternate-vendor scopes" and would confirm with the owner first. Q4 does not change that section; the two rules can be read together (a writer pair that wants to share one worktree needs Orca, and Orca still needs a planned scope). Recorded as a should-fix candidate for the audit, not changed in this pitch.
