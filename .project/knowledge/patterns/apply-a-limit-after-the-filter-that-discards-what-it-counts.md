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

## What the graph check does now (pitch 14, v2.81.1)
- `graphify-refs.mts` applies the 400 total after `dropHubTargets` removes files named by more than 20 sources. The limit of 20 targets per source still counts every reference, so one file naming many boilerplate targets still fails.
- The limits stayed 400, 20 and 20. Raising them was rejected: it hides growth. No docs were reworded to lower the count, and the Graphify package and its scan are unchanged.
- `graphify.mts --check` prints `References: N of 400`; `--json` reports `workflow.references: { kept, limit }`.
- On failure, up to three reference or relation errors go to stderr, then "and N more" with the command that lists them all. Stdout stays valid JSON, and a passing check writes nothing to stderr. A broken knowledge entry still reports "invalid knowledge entries", which `workflow-doctor.test.mts` pins.
- Control characters and U+2028/U+2029 in project file names print as "?" in the text output and on stderr. JSON output and two older path issues are open in `_followups.md` ("From the 14-graph-reference-limit audit").
- Tests stay in `graphify.test.mts`; `graphify-refs.test.mts` and its limits are unchanged. A scratch copy of the maintainer's checkout went from 397 counted to 259 kept.
