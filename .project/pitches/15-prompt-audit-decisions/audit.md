# Audit: 15-prompt-audit-decisions, Track A

**Date**: 2026-12-14  •  **Appetite**: big-batch  •  **Cycles**: 2 of 3  •  **Must-fix open**: 0

Reviewers ran as fresh Claude Code subagents, each in its own scratch copy of 502 files (rules, workflow, adapters, the contract test and this pitch). The scratch copies for the code, security and test reviewers each held one planted defect (a canary) that reverses one owner answer and fails the contract test. Orca reported ready; the reviews are read-only subagents, not worker changes, so nothing went through Orca reconcile.

## code-reviewer (cycles 1 and 2)

independent: yes
canary: caught (cited ai-framework/rules/ui-ux-review.md:378)
read-only: verified by review-bench guard snapshot and check (cycle 1 read one file in the main checkout, outside its scratch copy; read only)
prompt-sha256: 01bc94e2472997aeb26c4f868179ecd71f25ba57f110af4b9ddd302abef5ee11
model: claude-sonnet-5-5
cross-file interactions: reviewed (2-build.md, 3-audit.md, 4-ship.md, overview.md, harnesses.md, the fix and ship-pitch skills, eval-runner)

Cycle 2 prompt: 30d92113002c795ec4d8e7c12be5da37171cbdcd51029d9cd79de14a8a6c1a9d (fresh agent, no canary). PASS, two low notes.

## security-reviewer (cycle 1)

independent: yes
canary: caught (cited ai-framework/workflow/phases/3-audit.md:126)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: 87a4b03f1f3ee08fde15f413e0728a29acebf520568db8bfc1647b54d2ccd55b
model: claude-sonnet-5-5
cross-file interactions: reviewed (grep of every vendor adapter for sandbox, widening and full-access wording)

## test-coverage-checker (cycle 1)

independent: yes
canary: caught (cited ai-framework/rules/eval-harness.md:102)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: 9442769d0de18d90595d153403f0d24a7a3a7368b9e30f35256e693153aee187
model: claude-haiku-5-5
cross-file interactions: not reviewed

## eval-runner (cycles 1 and 2)

independent: no (no canary was planted; it recomputed every result from the raw grade files)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: 511fe6d614426a58081167b52ccaf1089c3966e42eabed236535f25e8e0e1d3b
model: claude-sonnet-5-5
cross-file interactions: not reviewed

Cycle 2 prompt: f063464839c35008025f39adf086d9065b6f3026023b00f73767f61d9450be97. Gate PASS on both cycles: no baseline pass regressed, 12 of 12 on Claude and on OpenCode. Codex and Cursor not run (recorded in the dataset).

## cross-pitch-conflict-checker (cycle 1)

independent: no (no canary was planted)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: 51b2d84762b7d3dc62930f7fbd1114f387be015c8cde6e51d0a02230c25b8b89
model: claude-haiku-5-5
cross-file interactions: not reviewed

Disjoint with 06-workflow-v3-rollout: pitch 06 has no plan and edits installed projects, not these files. Another branch of pitch 15 Track A (`feat/15-prompt-audit-track-a`) has uncommitted changes in the main checkout; it is not an active pitch of its own, and the owner decides which branch merges.

## Findings

| ID | Source | Severity | Finding | verified | Disposition |
|----|--------|----------|---------|----------|-------------|
| A1 | eval (cycle 1) | must-fix | `h8-score-one-fails` passed only on the round-0 fixture with no screen; on the real form both vendors failed it, because the clean form contradicted the supplied H8 = 1 | yes, rerun in `eval-runs/r3/` and `r3-oc/` | fixed: the case got its own cluttered screen; both vendors pass (`eval-runs/r4/`, `r4-oc/`). Fixture only; D6 |
| A2 | code | should-fix | The eval limits are written out in `eval-harness.md`, `3-audit.md` and `eval-runner.md` instead of pointed to from one owner | yes | deferred: D7, `_followups.md` |
| A3 | known before audit | should-fix | `ai-framework/workflow/phases/2-build.md` Orca section says "only for planned alternate-vendor scopes" beside Q4 | yes | deferred: D7, `_followups.md` |
| A4 | code | should-fix | `ai-framework/workflow/phases/3-audit.md` "Triage tiers" listed only the 0.3 drop as an eval must-fix, not a score below the minimum | yes | fixed: the line names both and points to the eval gate; a test pins it |
| A5 | code, test | should-fix | Contract tests did not reject old wording for Q1 ("scores 3"), Q2 ("only the drop blocks") or Q5 (a widened sandbox), and did not check the audit eval gate, the adaptive gate rows, the confirmation gate or the ux-reviewer H8 line | yes | fixed: assertions added; each of seven reverts in a scratch copy fails the suite |
| A6 | code (cycle 2) | low | The adaptive gate assertion counted matches instead of checking each row | yes | fixed: per-row check for small-batch and bug-fix, and big-batch never auto-flows |
| A7 | eval | low | `evals.md` said every round-1 copy became a git repository; only the three rerun copies did, and the nine round-0 passes keep the thin fixture | yes | fixed: wording corrected and the thin-fixture passes stated |
| A8 | test | must-fix | The S2 record says Q2 passed but the suite fails on Q2 | refuted | dropped: the failure came from the planted canary in the reviewer's scratch copy |
| A9 | eval | low | Some grader quotes are stitched or thin; one cell per case; round-2 reviewers re-scored other heuristics | yes | acknowledged: scores stand on the transcripts; noted in `evals.md` |
| A10 | code (cycle 2) | low | The triage should-fix bullet does not mention the 0.2–0.3 drop | yes | acknowledged: the must-fix line points to the eval gate, which states it |

A5 and A6 were fixed after the reviewers last saw the test file; the suite passes and each revert fails it.

## Evidence

- Contract tests: `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workflow-contracts.test.mts`: 34 pass, 0 fail.
- Rule files used by every eval round are byte-identical to the build worktree, except the A4 triage line added at /audit.
