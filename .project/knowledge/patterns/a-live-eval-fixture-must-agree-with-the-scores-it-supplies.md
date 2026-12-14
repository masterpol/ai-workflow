---
id: a-live-eval-fixture-must-agree-with-the-scores-it-supplies
type: pattern
created: 2026-12-14
updated: 2026-12-14
tags: [evals, datasets, fixtures, live-runs, ai-prompts]
related: [a-golden-dataset-case-counts-only-when-a-named-test-passes, a-grader-reports-executed-and-unexecuted-cases-separately, a-hand-written-fixture-lags-when-the-contract-grows, one-owner-per-instruction-topic-guarded-by-contract-tests]
source: 15-prompt-audit-decisions
confidence: low
---

# Pattern: a live eval fixture must agree with the scores it supplies

## Summary

When a golden case for an agent gives it a result to act on (a score table, an audit table, a test report) and
also a workspace it can inspect, the agent checks one against the other. If the workspace contradicts the
supplied result, a capable agent trusts what it sees, and the case fails for a reason that has nothing to do
with the rule under test. Build each case's workspace so that it agrees with the result the case supplies, and
rerun every case whose fixture changed, not only the ones that failed.

## The Pattern

- **Give the agent a real workspace.** A copy with no Git history, no pitch records or a stub component lets an
  agent with a shell stop on the missing piece; an agent limited to reading never notices. Both results hide the
  rule.
- **One fixture per claim.** A clean screen fits "H8 scores 2"; it contradicts "H8 scores 1". When cases supply
  different results about the same file, give each its own version of that file.
- **Rerun what a fixture change touches.** A case that passed on the old fixture has not been run on the new
  one. Record which fixture each final result came from.
- **Change fixtures, not rule text, between rounds, and record it.** Keep the failing rounds and log the change as
  a deviation, so the final table does not read as a first-try result.

## What happened

Pitch 15 Track A had 12 live cases on Claude and OpenCode. In round 0 OpenCode failed three cases because the
copy had no Git repository, no pitch records and a screen component that returned `null`; Claude, limited to
reading, passed them. Two fixture rounds fixed those. At `/audit` the eval reviewer noticed that the H8 = 1 case
had passed only on the first fixture. Rerun on the new, clean form, both vendors re-scored the screen themselves
and failed the case, because the form contradicted the supplied H8 = 1. A separate cluttered screen for that case
made both vendors pass and report H8 = 1 as a must-fix. Records: `pitches/15-prompt-audit-decisions/evals.md`,
deviations D5 and D6.
