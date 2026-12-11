# Pitch: 15-prompt-audit-decisions

**Date**: 2026-12-11  •  **Appetite**: epic, split into five tracks; this bet covers **Track A only** (big-batch, about 13 files)
**Stack**: ai-prompts

## Problem

People who run the workflow get different results from the same work, because two instructions disagree and nothing says which wins. A screen can pass the UX reviewer and fail the UX rule. The 2.81.0 audit left these choices to the owner.

Source: `.project/analysis/2026-12-11-prompt-audit-analysis.md`. Finding ids are in brackets.

## Knowledge consulted

- `patterns/one-owner-per-instruction-topic-guarded-by-contract-tests`: each answer gets one owner file, and a test guards it
- `patterns/a-gate-must-not-trust-its-own-author`: a missing review must not count as a pass
- `patterns/a-golden-dataset-case-counts-only-when-a-named-test-passes`: the eval cases here count only once they run
- `decisions/review-bench-isolation-boundary` and `patterns/git-against-a-workers-tree-runs-worker-code-unless-every-command-is-guarded`: limit how the coordinator may run a reviewer's command (Q5)
- `decisions/effective-sync-bases-and-bounded-font-discovery`: one saved base per item, a model for Track B

## Tracks

| Track | Decisions | Status |
|---|---|---|
| **A. Rules that disagree** | Q1 to Q5 below | Shaped here |
| B. Notion sync: which side wins, and whether `/resume` may pull unasked | B-22, D-27 | Own `/shape` next; needs a saved status per task |
| C. Gates and review rules | B-18, B-20, B-21, B-27, A-25, A-26, C-22, D-30, C-23, C-20, B-26 | Own `/shape` |
| D. Vendors and models | B-19, B-23, D-28, E-27, D-33, E-29, E-30 | Own `/shape` |
| E. Scope and cleanup | C-10, C-11, C-24, E-23, E-25, A-29, A-30, A-27, A-28, A-18, B-24, D-31, D-29, D-32, D-34, D-35, E-31 | Own `/shape`, after pitch 14 |

Already decided: `mcp recover` asks first (D-03, shipped in 2.81.0).

## Solution sketch, Track A

The owner accepted every proposed answer at the bet.

| # | Question | Proposed answer | Files to change |
|---|---|---|---|
| Q1 | UX simplicity (H8) pass score: 2 or 3? [A-23, B-16, C-01] | 2. **This lowers a written rule**: `ui-ux-review.md` says 3 is "non-negotiable". The agent and the audit phase already use 2. Choosing 3 changes those two files instead | `ui-ux-review.md` |
| Q2 | Which eval limits decide? [A-24, B-25, C-04] | Both apply. A score below the project's minimum, or a drop over 0.3, is a must-fix. A drop of 0.2 to 0.3 stays a should-fix. In a direct AI bug fix, the recorded reproduction is the golden case | `eval-harness.md`, `eval-runner.md`, `3-audit.md`, `2-build.md`, `fix` skill |
| Q3 | May `/ship-pitch` start with a required review missing? [B-17] | No. For a hotfix only, the owner may accept the named missing review as residual risk | `overview.md`, `4-ship.md`, `ship-pitch` skill |
| Q4 | Parallel writers in one worktree? [E-22] | Only through Orca dispatch, which checks that their allowed paths do not overlap. Otherwise use separate worktrees or run them one at a time | `harnesses.md`, `2-build.md` |
| Q5 | Codex reviewers cannot run some commands. Loosen the sandbox? [A-01, A-02, E-26] | No. The coordinator runs the command in a scratch copy and labels the output `author-run`. A fresh reviewer gets that output and finishes the review; until then the gate stays open | `3-audit.md` |

Phase files are in `ai-framework/workflow/phases/`. Every changed skill or agent also needs its `.cursor` copy refreshed.

**Success criterion**: a contract test shows that no file states a different value for Q1 to Q5, and every case in `.project/evals/datasets/prompt-audit-decisions.json` has a recorded live run that passes.

## Rabbit holes

**Resolved here**:
- Decide all 48 at once? → No. Track A holds the conflicts that change a result and need only text changes.
- Keep Notion in Track A? → No. It needs new storage, which would pass the 15-file limit.

**Pushed to /plan as risk** (owner: planner):
- `3-audit.md` carries Q2 and Q5, and `2-build.md` carries Q2 and Q4, so those scopes run one after the other
- `workflow-contracts.test.mts` pins the "Incomplete reviews" wording and the read-only sandbox; extend those tests, do not loosen them
- The eval cases are live-only. Plan who runs them and on which vendors
- Orca's overlap check is case-sensitive, so `Src/` and `src/` pass as different paths on macOS (open followup). Q4 relies on that check

**Pushed to no-go**:
- Loosening the Codex sandbox

## No-gos (this pitch)

- ✗ Tracks B, C, D and E
- ✗ Any gate made weaker without the owner's recorded answer
- ✗ New workflow phases, agents or rule files

## Critique findings

| ID | Perspective | Severity | Type | Finding and what changed |
|----|-------------|----------|------|--------------------------|
| K1 | knowledge-historian | high | missed-knowledge | Q1 reverses a rule marked non-negotiable. Now stated in the table |
| K2 | knowledge-historian | high | missed-knowledge | Running a reviewer's command has Git hazards. Decision and pattern cited; scratch copy required |
| K3 | knowledge-historian | medium | missed-knowledge | Orca's overlap check is case-sensitive. Added as a plan risk |
| K4 | knowledge-historian | medium | contradiction | "All limits must pass" would have made the 0.2 to 0.3 tier a blocker. Tier kept |
| S1 | skeptic | high | rabbit-hole | Files missing from the table, such as `2-build.md`. Table corrected |
| S2 | skeptic | high | rabbit-hole | Q3 ignored the hotfix exception, and Q5 let coordinator output stand in for a review. Both answers rewritten |
| S3 | skeptic | medium | rabbit-hole | Only Orca checks path overlap. Q4 limited to Orca dispatch |
| P1 | appetite-auditor | medium | scope-overrun | 15 files with no room, and 2 to 4 more for Notion storage. Notion moved to Track B |
| X1 | cross-pitch-projector | medium | order | Ship 14 and 15 before 06, so the rollout carries the decided text. No conflict between 14 and 15 |
| E1 | eval-regression-projector | high | eval-gap | Q4 and Q5 had no case. Added |
| E2 | eval-regression-projector | high | eval-gap | Cases passed an agent that always refuses or never reports. Control cases added |

## Bet decision

☑ **Bet** on Track A (→ /plan). Owner, 2026-12-11, accepting all five proposed answers:
- Q1: simplicity (H8) passes at 2. The owner knowingly lowers the rule that said 3 is non-negotiable.
- Q2: project minimums and the 0.3 drop limit both block; a drop of 0.2 to 0.3 stays a should-fix.
- Q3: every required review must be complete; only in a hotfix may the owner accept a named missing review.
- Q4: parallel writers share a worktree only through Orca dispatch.
- Q5: the Codex reviewer sandbox stays read-only.

☐ Re-shape — named gap:
☐ Pass — moved to `.project/pitches/_parked/15-prompt-audit-decisions/`; reason:
