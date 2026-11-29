---
id: a-default-knowledge-search-leaves-out-notes-judged-decisive
type: issue
created: 2026-11-28
updated: 2026-11-28
confidence: low
tags: [graphify, query, knowledge, recall, search, study]
related: [default-graphify-query-can-hide-knowledge-entries, a-gate-must-not-audit-its-own-instrument]
source: knowledge-query-recall
severity: medium
resolved: false
---

# Issue: a default knowledge search leaves out notes a reader judges decisive

## Symptoms
Study of eight open tasks (2026-11-28, one model question each): six of the seven tasks with a decisive note missed at least one entirely.
14 of 24 decisive notes were nowhere in the default output; 6 were in the five suggestions.

## Cause (partly known)
Suggestions rank title, id and tags only. Ranking over whole notes would not fix most of it: of the 14, it places 4 in its top 8 (today's: 1).
The questions were long single questions that followed the task's wording.

## What to do meanwhile
Do not treat the suggestions as everything known. Search again with other words and follow a relevant note's `related` links. Neither was
tested by the study.

## Limits
Models wrote and judged; judges disagreed widely on one task; shown is not the same as read; eight tasks give no rate.
