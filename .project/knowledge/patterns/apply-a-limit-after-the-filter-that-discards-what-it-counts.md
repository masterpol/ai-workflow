---
id: apply-a-limit-after-the-filter-that-discards-what-it-counts
type: pattern
created: 2026-12-11
updated: 2026-12-11
tags: [knowledge-graph, limits, verification, diagnostics]
related: [graphify, a-pitch-can-pass-its-own-tests-and-break-on-the-real-file, add-skill-git-ignores-installed-skill-packages]
source: 14-graph-reference-limit
confidence: low
---
# Pattern: apply a limit after the filter that discards what it counts

## Summary
The graph check allowed 400 references but counted them before it dropped boilerplate. A checkout with installed skills stood at 397 while the graph kept 259, so ordinary doc edits were about to fail the doctor.

## The Pattern
- Count what the result keeps. If a later step discards items, apply the total limit after that step.
- Keep a separate limit on each input, counted before the filter. Otherwise one input can hide a flood behind discarded items.
- Print the count next to the limit on every run, so a near miss is visible before it fails.
- Pass the real reason through to the tool people run. The doctor said "invalid knowledge entries" for a limit that had nothing to do with them.
- Measure a checkout with local files too. Installing the first skill created a file that 49 documents already named, and a clean clone never shows that.
