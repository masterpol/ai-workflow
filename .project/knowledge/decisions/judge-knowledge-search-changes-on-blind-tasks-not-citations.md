---
id: judge-knowledge-search-changes-on-blind-tasks-not-citations
type: decision
status: accepted
created: 2026-11-28
updated: 2026-11-28
tags: [graphify, query, recall, evaluation, study, method]
related: [a-default-knowledge-search-leaves-out-notes-judged-decisive, a-gate-must-not-audit-its-own-instrument, default-graphify-query-can-hide-knowledge-entries]
alternatives: [score-citations-from-archived-pitches, tune-and-test-on-copied-summary-questions]
source: knowledge-query-recall
---

# Decision: judge a knowledge-search change on blind tasks, with the rule fixed first

## Summary
A ranker pitch was re-shaped into a study after critique. Result by its fixed rule: **shape** a search change as a new bet (not build it).

## Method that worked
One worker writes a single question from the task text alone; the search runs once; a pool (shown notes plus two word rankings) is shuffled; a
judge from another vendor, who never sees the question or method, labels each note with a quote and may add its own finds. Save questions
before searching. A miss is a task with a decisive note shown nowhere. Fix the quote rule exactly: under "a whole raw line" the same labels
would have given 2 misses instead of 6 (owner confirmed "occurs in the note, whitespace ignored").

## Why not citations or old questions
- Questions copied from note summaries reward any method that reads summaries.
- An archived pitch's Problem text was written after its knowledge search, and notes were often updated from that pitch: wording leaks.
- Citation share is not whether the decisive note was found. A frozen split was also defective: a tuning question came from a pitch in the
  final group. The dataset `.project/evals/datasets/knowledge-query-recall.json` is superseded and must not be scored.

## Ranking measurements before the study (dev sets, weak)
Top 5 / 8 on 9 cited notes: today 4/4, word stems 4/5, summary text 5/6, whole note 4/5. In the study, of 14 hidden decisive notes, today's
ranking would put 1 and a whole-note ranking 4 in their top 8.

## The study's data, for tuning only
Eight tasks, questions, search records, pools and judge labels (`inputs.json`, `labels.json`, `study.py`, `result.md`) are in the pitch's
recovery archive under `.project/compaction/archives/`. Get them with
`node ai-framework/scripts/pitch-archive.mts restore 08-knowledge-query-recall --to <new folder> --apply`. They are tuning data; a new change
needs a new independent test, keeping raw search output and hashes of the tool and notes. Frozen at commit `662341c`, 173 notes.

## Limits
Eight tasks, one repository, model writers and judges; on one task the two judges' decisive sets shared one note. Shown is not read. The second
judge left three notes unlabelled (accepted). Workers could not be technically confined.
