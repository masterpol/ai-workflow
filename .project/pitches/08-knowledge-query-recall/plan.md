# Plan: knowledge-query-recall (study)

**Pitch**: [pitch.md](pitch.md)  •  **Appetite**: small-batch, records only  •  **Hill**: [hill.md](hill.md)

Bet by the owner 2026-11-28. The method, decision rule, limits and no-gos in the pitch are the contract. This plan only fixes how to run them.

## Frozen inputs

[inputs.json](inputs.json): the commit, the graph's hash, eight tasks with hashes, one replaced task with its reason, and the two tasks a second
judge also labels (the two lowest task hashes). T1 and T2 are the pitch problem sections; T3 to T8 are backlog entries.

## Scope

| ID | Name | Files | Size est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|----------|------------|---------------|-----------|----------------|
| S1 | Run the study | in this folder: `study.py`, `inputs.json`, `labels.json`, `result.md` (4 of 5 record files) | script about 120 lines; the rest is data | — | — | Roles are Orca workers; the coordinator runs the steps | per role below |

## Roles and what each may see

| Role | Runs | Vendor and model | Its folder holds | Returns |
|---|---|---|---|---|
| Question writer | 8, one per task | Codex, `gpt-6.2-sol`, low | the task text only | one search question, one line |
| Judge | 8, one per task | Claude, `claude-sonnet-5-5`, medium | the task text, the pooled note names in shuffled order, a copy of all notes | a label per pooled note, plus any decisive note found elsewhere |
| Second judge | 2 | OpenCode, `opencode-go/kimi-k2.7-code` | the same as the judge | the same |

At most four run at once. A replacement run is made only for a run that returns nothing or an unreadable result, once, and is listed. Workers
are told not to read anything outside their folder; **they start inside this repository, so that is an instruction, not a barrier**. The
repository is guard-checked around each batch.

**Judge's instruction (fixed):** for each pooled note, `decisive` (someone doing this task would do the work differently for having read it),
`useful` (relevant, would not change the work) or `not relevant`, each with one line quoted exactly from the note. Then search the notes for any
decisive one missing from the list. Do not guess how a note got on the list.

## Steps

1. `study.py questions-in`: write each writer's folder. Collect eight questions; save them to `inputs.json` **before any search**.
2. `study.py search`: run each question once with the default `graphify.mts query`; record the suggested list, every note path in the output,
   and a hash of the output.
3. `study.py pool`: for each task, join the notes from step 2 with the top 15 of a word-ranking over whole notes and the top 15 of today's
   ranking; shuffle with a fixed seed; write the judge folders. The judge's own finds are added afterwards.
4. Judges and second judges run.
5. `study.py check`: **mechanical only** — every quoted line occurs in its note (whitespace ignored), every pooled note has one label. A label
   whose quote is not in the note is rejected and listed.
6. `study.py count`: per task, decisive notes in the suggested list, only elsewhere in the output, and not shown; first rank; suggested words.
   Apply the pitch's decision rule.

**Narrowing of pitch step 7:** the coordinator has seen the search results, so it does **not** overrule a judge's view of whether a note is
decisive. Where it doubts one, or the second judge disagrees, `result.md` shows the count both ways. If the two ways fall in different rows of
the decision table, the owner decides.

## Exit criteria (S1)

- `inputs.json` holds eight tasks whose hashes match their text, and eight questions saved before the search records.
- `python3 -I study.py check` exits 0 after rejected labels are removed and listed; every pooled note of every task has exactly one label.
- `python3 -I study.py count` exits 0, and `result.md` holds its per-task table, the rule's row, both-way counts where they differ, every
  rejected label, replacement and unrun role, and the limits.
- No product or knowledge change: `git status --porcelain -- ai-framework .claude .cursor .agents .opencode .project/knowledge graphify-out` is
  empty apart from what a Git hook rebuilds, which is checked and reported.
- `node ai-framework/scripts/setup-validator.mts` is READY, then `node ai-framework/scripts/opencode-service.mts free --json`.
- No build, typecheck, lint or i18n command applies. No product code, so the full verifier is not an exit.

## Risks

| Risk | Mitigation |
|---|---|
| A worker reads outside its folder | Instruction, separate folders, repository guard, and the report states it cannot be proven |
| A judge cannot cover all the notes | Pool first; its own search is extra. A judge that says it did not search is recorded |
| A judge labels nearly everything decisive, or nothing | Report counts per judge; the second judge's agreement is shown |
| A question writer copies the task's wording | Expected for a real searcher; kept as written |
| The tool or graph changes mid-study | Commit and graph hash checked at search and at count |

## Review

A study has no product diff. `/audit` checks the records: that the script's counts follow from the labels, and that the frozen inputs and rule
were not changed.

## Living-spec deviations log

- At plan time: backlog task 3 in the selection order no longer applies and was replaced by the next; the coordinator's check is mechanical only.
- 2026-11-28, owner after the run: **the exit `study.py check` exit 0 is accepted as unmet** for the second judge on T4 (four rejected labels, three notes without a second label). No rerun. The primary judges met it.
