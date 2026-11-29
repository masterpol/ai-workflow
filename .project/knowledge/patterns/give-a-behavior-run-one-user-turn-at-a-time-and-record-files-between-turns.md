---
id: give-a-behavior-run-one-user-turn-at-a-time-and-record-files-between-turns
type: pattern
created: 2026-11-28
updated: 2026-11-28
tags: [evals, behavior, skills, interview, evidence]
related: [a-golden-dataset-case-counts-only-when-a-named-test-passes, a-prose-example-in-a-model-instruction-is-followed-literally, a-pitch-can-pass-its-own-tests-and-break-on-the-real-file]
source: greenfield-kickoff
confidence: low
---

# Pattern: reveal user turns one at a time and hash the project between them

## Summary
A multi-turn skill can be run by one worker without showing it later answers: a small script prints the next user message only after the worker
hands in its reply, and records a hash of every project file at that moment. Writes before approval then show as a file difference, not as the
worker's own claim. Score from the replies and hashes.

## Why it mattered
Twenty-eight text contract tests were green when a run showed that a recovery never printed the saved definition, which the skill told it to
show. A sharper instruction passed on the rerun. Text tests show a rule is written, not that a model follows it.

## Limits
Not a live conversation. A file created and removed within one turn is not seen, and tool arguments are not inspected. Workers started inside
this repository carried its instructions too. One run per case, one model.
