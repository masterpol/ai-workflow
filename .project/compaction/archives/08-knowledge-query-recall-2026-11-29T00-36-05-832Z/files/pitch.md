# Pitch: knowledge-query-recall (study: does the search still hide notes that matter?)

**Date**: 2026-11-28  •  **Appetite**: small-batch (records only: 0 product files, at most 5 record files)
**Stack**: workflow study

Re-shaped by the owner on 2026-11-28 after the critique. It changes no product code. The ranker proposal is kept at the end.

## Problem

We do not know whether a plain knowledge search still leaves out a note that would change what someone does. Building a better ranking without
knowing that may solve nothing.

**Question:** on current open tasks, how often does what a default search shows miss a note that a reader judges would change the work?

## Knowledge consulted

- patterns/`a-gate-must-not-audit-its-own-instrument` — whoever writes questions or judges notes must not see the results being judged.
- patterns/`a-grader-reports-executed-and-unexecuted-cases-separately` — report what did not run.
- patterns/`a-compression-pilot-keeps-failed-candidates-and-defers` — fix the rule first, keep the numbers whatever they say.
- patterns/`give-a-behavior-run-one-user-turn-at-a-time-and-record-files-between-turns` — separate what a worker saw from what is scored.
- issues/`reviewer-reports-contradicted-by-measurement` — a judgment is checked against the files it cites.

## Method (fixed now)

1. **Freeze** the notes, graph and tool at one commit, recorded before anything runs.
2. **Eight tasks:** the problem sections of pitches 06 and 07, plus six backlog entries. Eligible: a bold title with high or medium severity, not
   marked closed, naming no note, not about the graph query (71 eligible on 2026-11-28, from 26 sections). Pick the six with the lowest
   SHA-256 of their title, one per section. A task found to be already done is replaced by the next, and listed.
3. **Question writer** (a fresh worker): sees one task only, in an empty folder, and writes the one search question it would ask before working.
4. **Search:** each question runs once, default settings. Record the suggested list and every note path anywhere in the output shown.
5. **Pool:** for each task, the notes from that output, plus from two other methods (word search over whole notes; today's ranking at 15), plus
   the judge's own search. Shuffled, with no method shown.
6. **Judge** (a different fresh worker, another vendor): sees the task and the pooled notes, never which method found them or the question.
   For each note: **decisive** (a reader would do the work differently), useful, or not relevant, with one quoted line as the reason. It then
   searches the notes itself for decisive ones the pool lacks.
7. **Check:** the coordinator opens each decisive note and confirms the quoted line is there and bears on the task. A second judge labels
   two tasks; disagreements are reported.
8. **Count** per task: decisive notes found in the suggested list, found only elsewhere in the shown output, and not shown at all; the rank
   of the first one; the words of the suggested notes.

## Decision rule (fixed now)

A task is a **miss** when it has a decisive note that the shown output does not include at all.

| Misses among tasks with a decisive note | Next |
|---|---|
| 3 or more | Shape a ranker change as a new bet, using these cases for tuning only |
| 1 or 0 | Park: no ranking work; note the result in the backlog |
| 2 | Owner decides, with the two cases shown |
| Fewer than 4 tasks have any decisive note | Inconclusive: say so, change nothing |

A note shown only in the long native output counts as shown. It is reported separately, because shown is not the same as read.

## Limits (stated before running)

- Eight tasks cannot give a rate; the rule only decides whether to look further.
- Backlog entries and notes were often written after the same incident, so wording may still match. A separately written question reduces this
  and does not remove it.
- Models write the questions and judge. They are not the owner, and their idea of "decisive" may differ.
- It does not test whether an agent opens a note that is shown.
- Pooling can miss a decisive note that no method and no judge finds.

## Rabbit holes

**Resolved here:** citations as truth → replaced by a blind judgment with quoted reasons. One worker doing everything → three separate roles.
**Pushed to /plan as risk:** reading cost for the judge over 173 notes; keeping workers from seeing outputs they must not see (empty folders,
copied files only).
**Pushed to no-go:** any ranking change, embeddings, new tooling kept in the product.

## No-gos (this pitch)

- ✗ No change to product code, skills, guides or knowledge notes (to fit a question or otherwise).
- ✗ No change to the tasks, rule or labels after seeing results; a rerun is reported as a rerun.
- ✗ No use of the old test split in the golden dataset.

## Size and output

Record files in this folder only: the frozen inputs, the labels, and a result with the per-task table and the decision. No release version.
No AI-prompt scope (nothing about how a model behaves changes), so no eval case; the critique below already attacked the measurement.

## Bet decision (study)

**2026-11-28: ☑ Bet** (owner), the study.

## Earlier proposal: a ranker change (not pursued)

**Date**: 2026-11-28  •  **Appetite**: small-batch (estimated 4 of 5 files)
**Stack**: workflow tooling + ai-prompts (it changes which knowledge an agent is shown)

### Problem

Before shaping or fixing, an agent asks the knowledge graph what is already known. The short list it gets can leave out the note that matters,
so a recorded lesson is not read. Since 2.59.2 a list always appears, but it ranks by words in each note's title, ID and tags only.

**Measured 2026-11-28 (throwaway script that first reproduced today's numbers; 173 notes):**

| Change | 17 old questions, top 5 / 8 | 9 cited notes, top 5 / 8 | Words in suggested notes, top 5 / 8 |
|---|---|---|---|
| Today | 13 / 15 | 4 / 4 | 1,616 / 2,522 |
| Simple word stems | 16 / 16 | 4 / 5 | 1,739 / 2,568 |
| Also rank the summary section | 17 / 17 | 5 / 6 | 1,913 / 2,636 |
| Summary and stems | 17 / 17 | 5 / 6 | 1,828 / 2,934 |
| Rank the whole note | 17 / 17 | 4 / 5 | 1,960 / 3,272 |

**How little this shows:** the 17 questions are copied from note summaries, so any method that reads summaries or whole notes scores on them
for free. The other set has only 9 needed notes: the best change finds 1 more at five and 2 more at eight. One needed note is in no
variant's top 10. These numbers justify testing a change, not shipping one.

### Knowledge consulted

- issues/`default-graphify-query-can-hide-knowledge-entries` — the shipped shortlist, its bounds, and that surfaced paths are not relevance.
- patterns/`a-golden-dataset-case-counts-only-when-a-named-test-passes` — an unrun case is not a pass.
- patterns/`a-pitch-can-pass-its-own-tests-and-break-on-the-real-file` — test on input that does not come from the thing being tuned.
- decisions/`greenfield-kickoff-ships-without-a-saved-draft` and `workspace-report-reads-and-never-acts` — recent cuts of work whose value was not shown.
- `ai-framework/rules/eval-harness.md`, `testing.md`; the gate comparison in pitch 03 (`pilot/gate-comparison.md`).

### Solution sketch (breadboard)

**Places:** the ranking function in `graphify.mts` · its tests · the knowledge-graph guide · the golden dataset.

**Flow:** `query "<question>"` → ranked list of note paths (today 5) → native output, unchanged → the agent chooses what to read.

1. `/plan` fixes a few candidates (word stems; summary text with a standard word-weighting rank; list length 5 or 8) and picks one **using only
   the tuning group** and the two small sets.
2. The candidate is fixed, then the **final group is scored once** against today's ranker.
3. **It ships only if it clears the bar.** Otherwise the result is recorded and nothing changes.

**Bar (proposed; confirm at the bet).** On the final group, the share of cited notes found is at least **10 points** above today's top 5, and
at least **5 points** above today's ranker at the **same list length** (so a longer list alone cannot pass). The words in the suggested notes
are at most **1.75 times** today's top 5.

### Rabbit holes

**Resolved here**
- Where do honest test questions come from? → Archived pitches: the Problem section is the question, the cited notes are the answer. 45 pitches
  and 320 citations were usable by count on 2026-11-28. Split by a hash of the pitch name, frozen in the dataset before any ranking of the final group.
- Is a longer list enough? → On the 9-note set, eight suggestions with today's ranking found no more than five. The bar controls for it.
- Meaning-based search? → No (no-go).

**Pushed to /plan as risk**
- Reading note files at query time (summary text) widens what the query opens: the same guarded, bounded, in-project reader must apply, or the
  text must come from the graph build. Cost per query and the 64 MiB graph limit must be re-checked.
- Archived problem statements are longer than a typical typed question (median 56 words, up to 238) and the query reads 32 distinct terms.
- Citations are a weak truth: a pitch may have found notes another way, cited one it barely used, or missed a better one. Notes written after a
  pitch now compete with the ones it could have seen.
- Stemming must not merge unrelated words or break non-English text.

**Pushed to no-go**
- Embeddings, a model call, a new dependency or a search index.

### No-gos (this pitch)

- ✗ No embeddings, model call, network or new dependency.
- ✗ No change to native query output, to `graph.json`'s existing fields, or to a query with explicit options.
- ✗ No edits to knowledge notes, titles or tags to make a question match.
- ✗ No tuning on the final group; no second scoring counted as a pass.
- ✗ No skill or gate wording change beyond the list length stated in the guide.

### Size and evaluation

Estimated files: `graphify.mts`, its test, `ai-framework/docs/knowledge-graph.md`, the dataset (4 of 5). The scoring script stays in the pitch
folder as a record. About 80 to 200 changed lines. If summary text needs a graph-format change or a sixth file, return here.

**AI-prompt scope:** yes. Golden set: `.project/evals/datasets/knowledge-query-recall.json` (retrieval bar plus one behavior case).
Nothing has been run on the final group.

**Related:** successor to the unfinished folder `fix-graph-query-hides-knowledge`, which is left as it is; its main fix shipped in 2.59.2.

### Critique findings (auto-populated by /critique for big-batch + AI scopes)

Five Codex workers, run `run_ef4ff2b73b2d`: 25 findings, 9 high. Reports: `critique/`. **The text above is not revised for them:** the owner
decides first.

| Findings | Subject |
|---|---|
| S4 | No evidence that agents still miss a note that changes a decision, since 2.59.2. Skeptic: show that first, or pass |
| S1 | The final test is not independent: a pitch's Problem was written after its knowledge search, and notes were often updated from that pitch, so matching wording is built in (one tuning case verified) |
| E1 | **Defect in the frozen split:** one tuning question (Q3) comes from pitch 04, and pitch 04 is in the final group. Verified by the coordinator, who left out 01, 02, 06 and 07 and missed 04 |
| S2, E4 | Citation share is not whether the decisive note is found; pooled counts hide a total miss on one pitch |
| S3, E3, K1, K2 | 16 final pitches cannot support fixed 10 and 5 point cuts; denominator, missing inputs and corpus must be frozen first |
| E2, K3 | The scoring rules are not reproducible as written, and the scorer needs its own check |
| E6 | The behavior case has no fixed topic, shortlist or scorer; the shape instructions point at the graph file, so the list may never be seen |
| A1, A2 | The scorer is a fifth file, plus the version files; 120 to 300 lines, not 80 to 200 |
| S5, S6, A4, K4, K5, E5 | Stemming, ranking rule and length must be tested apart; reading summaries needs a total read budget and per-note fallback |
| X1 to X4 | No blocking file overlap; settle before pitch 06 pins a release if wanted there |

### Bet decision

☐ **Bet** (→ /plan)  ☐ Re-shape — named gap  ☐ Pass
