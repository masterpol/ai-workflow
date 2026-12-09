---
id: default-graphify-query-can-hide-knowledge-entries
type: issue
created: 2026-11-26
updated: 2026-12-09
tags: [graphify, knowledge, search, ranking, output-budget]
related: [pitch-compaction-gate-and-recovery-design, a-report-over-an-untrusted-tree-runs-only-bundle-code]
source: fix-graphify-knowledge-query
severity: medium
confidence: high
resolved: true
---

# Issue: default Graphify queries can hide knowledge entries

Two of three pitch-compaction questions returned no knowledge file at Graphify’s default output budget. Raising the budget exposed some Markdown file nodes, while typed knowledge entries were still missing for those two questions.

The mixed graph can select seed nodes whose neighborhoods omit typed knowledge entries. It also renders seeds and nearby high-degree nodes before truncating, so reachable Markdown file nodes can disappear from the rendered answer.

The workflow wrapper now ranks typed knowledge nodes by question terms in their titles, entry IDs and tags. A plain query prepends up to five paths, then runs the native traversal. Explicit options and graphs ineligible for a bounded project read use native Graphify output.

The three pilot questions each surfaced five readable paths after the fix. The remaining stdout, stderr and exit status matched the explicit-budget baseline.

## Bounds and limits (fix-graphify-knowledge-query, 2.59.2)
- The shortlist reads the graph through the descriptor-pinned project reader: a regular file inside the project, at most 64 MiB. Question, term
  count, labels and tags are capped before ranking. A graph outside the project or behind a symlink gets native output only.
- Open: the shared reader cannot rule out a concurrent replacement of an ancestor folder (backlog). The final out-of-project tests passed after
  the independent review. A pilot replay measured paths surfaced, not their relevance.

## Remeasured after the fix (2026-12-08, closing `fix-graph-query-hides-knowledge`)
A second bug-fix start on this issue (`fix-graph-query-hides-knowledge`) was closed as superseded by 2.59.2. Its test set: 17 questions,
each the first sentence of the Symptom or Summary of every third issue card, target that card. Before the fix the tool at its default
budget showed the target for 9 of 17 (4 with no knowledge at all; 11 of 17 at `--budget 60000`, about 69,000 tokens). With the shipped
ranked list (v2.70.0, 190 cards): 13 of 17 in the first five, 14 of 17 in the first eight, 0 with no knowledge; the four misses ranked 6,
9, 13 and 16. The questions come from the cards' own text, so they favour any method that reads summaries. Closing the rest is a ranking
change for `/shape` with a blind test ([[judge-knowledge-search-changes-on-blind-tasks-not-citations]]); the set is a `devSets` entry in
`.project/evals/datasets/knowledge-query-recall.json`, archived with the pitch. See also
[[knowledge-distill-passed-condensing-loads-more-and-finding-cards-is-the-gap]].
