# Result: does a default knowledge search miss notes that matter?

2026-11-28. Orca run `run_7de773916e31`: 18 workers (8 question writers, 8 judges, 2 second judges), all released, no replacement runs.
Notes, graph and tool as frozen in [inputs.json](inputs.json); the eight questions were saved there before any search. Labels:
[labels.json](labels.json). Script: [study.py](study.py).

## Decision by the fixed rule

**Shape a ranker change as a new bet.** Seven tasks have a decisive note; **six are misses** (a decisive note absent from everything the search
showed). The rule needed three. Counting with the second judge on T3 and T4 gives the same six and the same row.

## Per task (primary judge)

| Task | Subject | Decisive | In suggested list (first rank) | Only in long output | Not shown | Words in listed notes |
|---|---|---|---|---|---|---|
| T1 | pitch 06, rollout | 3 | 1 (3) | 0 | 2 | 1,331 |
| T2 | pitch 07, skill packages | 5 | 2 (1) | 1 | 2 | 1,518 |
| T3 | report reset note | 1 | 1 (1) | 0 | 0 | 1,334 |
| T4 | audit counts | 3 | 1 (2) | 0 | 2 | 1,724 |
| T5 | ledger and outcome readers | 7 | 0 | 2 | 5 | 1,201 |
| T6 | entry files | 2 | 1 (2) | 0 | 1 | 1,250 |
| T7 | credential in setup Merge | 0 | 0 | 0 | 0 | 1,647 |
| T8 | canary-check | 3 | 0 | 1 | 2 | 1,268 |
| **All** | | **24** | **6** | **4** | **14** | **11,273** |

With the second judge in place of the first, T3 is the same, and **T4 becomes: 8 decisive, 0 in the list (no first rank), 0 only in long
output, 8 not shown, 1,724 words**; totals are then 29, 5, 4 and 20.

Of the 24 decisive notes, 6 were in the suggested list, 4 more appeared only in the long native output, and 14 were not shown.

## How firm the six misses are

- Leaving out notes the judge found on its own (not in the pool), the same six tasks still miss.
- Every judge label that counts has a quote that occurs in its note. That shows the quote is real, **not** that the note would change the work.
- **Coordinator doubt, not an overrule:** some decisive labels read as general working advice (for example T6's only miss, "run each documented
  install route"; T8's note that a gate must not audit its own instrument, a paraphrase of its title). Setting aside T6 still leaves five misses, the same row.
- **"Decisive" is not stable between judges.** Counting only decisive against everything else, the two judges agreed on 26 of the 28 notes both
  labelled on T4 and 23 of 23 on T3. On all three labels they agreed on only 17 of 28 and 13 of 23. On T4 their decisive sets are 3 and 8 notes
  with one shared: six of the second judge's extras came from its own search, and the rest reflects direct disagreement and one rejected label.

## Which reading of the quote rule

The plan's check was fixed before the run: *every quoted line occurs in its note, whitespace ignored*. The judges were told to quote exactly, "at
least a full phrase". The independent check showed that a stricter reading would change the row, so here are all readings of the same labels:

| A kept quote must | Primary labels passing | Misses | Row |
|---|---:|---:|---|
| occur in the note, whitespace ignored (the plan; what ran) | 215 of 215 | 6 | shape a ranker change |
| sit inside one line of the note | 215 of 215 | 6 | same |
| equal a whole line, bullet markers stripped | 68 of 215 | 5 | same |
| equal a whole raw line, markers included | 53 of 215 | 2 | **owner decides** |

The last two reject quotes that are word-for-word parts of a line, which the judges' instruction allowed. A 12-character minimum in the script was
not in the plan; it rejected nothing (the four rejected quotes are about 200 characters and are not in their notes).

## What did not meet the plan

- **`study.py check` exits 1.** The second judge on T4 gave four labels whose quotes are not in the note (two of them `decisive`:
  `project-state-report-design`, `a-gate-must-not-trust-its-own-author`; `data-files-use-their-own-toon-grammar-not-the-config-parser` as
  `useful` and `prose-instructions-must-specify-how-to-extract-from-free-form-arguments` as `not relevant`). They are rejected, which leaves
  three pooled notes without a second label (the other was not in the pool). Not rerun: the run returned a readable result, and the plan replaces only empty or unreadable
  ones. All eight primary judges passed with every pooled note labelled.
- The repository guard showed one changed file, `inputs.json`, which the coordinator wrote. A guard cannot show what a worker read.

## Extra look (not part of the rule; added after seeing the results)

For the 14 decisive notes that were not shown, where would two rankings place them for the same question?

| Ranking | In its top 8 | Top 15 | Top 30 |
|---|---|---|---|
| Today's (title, id, tags) | 1 | 4 | 7 |
| Word ranking over whole notes | 4 | 5 | 8 |

**So at the top 8, these two methods would bring back few of the hidden notes:** 10 of 14 are in neither top 8. The picture is less one-sided
further down: 6 of 14 are in neither top 15 and 2 in neither top 30, while the whole-note ranking alone misses 6 at 30. These two rankings also
helped choose the pool the judge read, so this cannot estimate what a deployed ranking would recover. Other rankings and other ways of searching were not tried, and this look uses the same cases it describes.

## Limits

The script checks the graph's bytes and each task's hash, not the checkout, the tool or each note, and it keeps the note names and a hash of each
output, not the output itself. The graph file records it was built one commit before the frozen commit. A missing second-judge file would not
fail the check (both exist here). A rerun should keep raw outputs and hashes of the tool and notes.

Eight tasks give no rate. Questions and judgments are by models, not the owner; the questions closely follow their task's wording and are long
single questions. Backlog entries and notes often come from the same incident. Shown is not read, and no run tested whether an agent opens a
listed note. Pools can miss decisive notes. Workers started inside the repository, so keeping them to their folders was an instruction only.
One run each, one repository.

## For a next pitch

These eight tasks are for **tuning only**. A new bet should not assume ranking is the whole answer: most hidden notes are outside the top 8 of
both rankings tried. Worth comparing at shaping: several short searches per task, following a listed note's `related` links, and ranking changes.

## Owner decision (2026-11-28)

The owner confirmed the **planned quote rule** (a quote occurs in the note, whitespace ignored). The result stands: shape a ranker change as a new bet.
