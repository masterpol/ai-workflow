---
id: knowledge-distill-passed-condensing-loads-more-and-finding-cards-is-the-gap
type: decision
status: accepted
created: 2026-12-09
updated: 2026-12-09
tags: [knowledge, retrieval, summaries, graphify, cooldown, evaluation, workflow-tooling]
related: [default-graphify-query-can-hide-knowledge-entries, judge-knowledge-search-changes-on-blind-tasks-not-citations, a-gate-must-not-trust-its-own-author, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash]
alternatives: [condense-entries-into-summaries, single-topic-catalog-loader, cooldown-proposes-rules-from-recurring-lessons]
source: 03-knowledge-distill
---

# Decision: knowledge distill was passed; condensing loads more text, and the real gap is finding the right cards

## Summary
Pitch 03 (2026-11-25 to 2026-11-27) aimed to condense knowledge entries into a compact form loaded instead of the originals. It was
passed twice by the owner and never built. Two findings outlive it: condensing without loss barely shortens entries and can raise what
is loaded, and on real `/shape` gate questions the problem is that the ranked query misses needed cards, not that too many words load.

## What was measured
- Starting point (2026-11-25): this repo 149 entries, about 43,400 words; LAH 98, RN 136, climbing 58. The "0 or 1 entries ever
  promoted into a rule" figure was later shown wrong: `testing.md` and `security.md` carry rules promoted at the 2026-09-25 cooldown.
  RN's 35 near-duplicate pairs (35% word overlap) did not reproduce on entry bodies (3 or 7).
- **Summary pilot (stop):** 1,041 words became 769 (26% less) with nothing to lose; loaded words for three queries **rose** 17% as a
  summary entry and 68% as a rule, against a 30% saving target. A complete block ledger (28 of 28 blocks mapped) still let one
  qualification drop ("not a fabricated journal"); only an independent check caught it (25 of 26 questions). A question writer that
  sees only the originals and a separate answerer that sees only the compact text, both fresh, with quotes checked by script, worked as a
  checker design ([[a-gate-must-not-trust-its-own-author]]).
- **Selective-loading replay:** a catalog-and-full-card route saved 41.8% on eight held-out cases in a disposable harness, but the
  catalog was built for the planted fixture, lexical selection alone failed half of eight independent probes, and the result was a
  replay, not production use.
- **Gate comparison (the owner's real use):** five `/shape` gate questions from pitches 01, 02, 04, 06 and 07 needed 9 cited cards
  from at least four topics. The ranked `graphify.mts query` surfaced **4 of 9** (none for three questions). A best-case 5-card
  catalog chosen with hindsight saved 36.8% against reading the top five, and two questions still fell back.

## Decision
Pass (2026-11-26, after the summary pilot; reopened, then Pass again 2026-11-27 after critique round 2 found no named user and an
unmeasured saving). Originals stay; nothing condensed is loaded instead of a card. Knowledge-search changes are judged on blind tasks,
not on citations ([[judge-knowledge-search-changes-on-blind-tasks-not-citations]]).

## Constraints any retry must keep
- No original deleted, moved or rewritten; compaction ledgers name knowledge files (39 of 40 in LAH, 10 of 10 in RN), so removing one
  breaks shipped records and links.
- No condensed rule wider than its sources: conditions, exceptions and qualifications kept. A block ledger is not proof of that; an
  independent check is, and no approval survives a change to what it saw. The author never certifies its own result.
- No unattended publish; no change to `ai-framework/rules/`; no whole-base runs, search infrastructure, or condensing of pitch or run records.
- Pilot one batch end to end before building, with a stop rule and cost written down.

## What it left
- The recall gap is the backlog item "Ranked knowledge query misses cited cards"; the gate questions are a dev set in
  `.project/evals/datasets/knowledge-query-recall.json` (`devSets`), archived with this pitch. See
  [[default-graphify-query-can-hide-knowledge-entries]].
- `/cooldown` names only `ai-framework/rules/` as a promotion destination, never `.project/rules/`, so a project's own lesson can land in
  bundle files that sync overwrites (backlog "Cooldown rule destination").
- The full pilot records (questions, ledgers, blocks, checks, rejected draft, critiques) are in the archive under
  `.project/compaction/archives/03-knowledge-distill-*`.
