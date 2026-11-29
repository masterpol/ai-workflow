# Cross-pitch conflict check: fix-doctor-fix-follows-template-links

## Result

There are no must-fix or should-fix findings. One shaped pitch (07) overlaps directly, one (06) depends on the changed behaviour, and the other two pitch records supplied do not share a file with this change. This is a static comparison of `change.diff`, `status.md` and the supplied `pitches/` files. No code or tests were run.

Paths beginning `pitches/` and `status.md` are relative to the review work folder.

## Files this change touches

| File | Hunk start lines in the changed file |
|---|---|
| `ai-framework/scripts/bundle-sync.mts` | 525 |
| `ai-framework/scripts/bundle-sync.test.mts` | 478 |
| `ai-framework/scripts/workflow-doctor.mts` | 17, 502, 559, 568 |
| `ai-framework/scripts/workflow-doctor.test.mts` | 509 |

The diff contains no `VERSION`, `CHANGELOG.md`, `status.md`, `graphify-out/`, `.gitignore` or `SETUP.md` hunk.

## Comparison

| Pitch | State in `status.md` | Class | Basis |
|---|---|---|---|
| 07-archify-local-library | Active, shape (not bet) | Pure overlap on `workflow-doctor.mts`; projected overlap on its test | Explicit file reference and planned check |
| 06-workflow-v3-rollout | Active, shape (no bet box ticked) | Adjacent: runs `bundle-sync` and the doctor; no bundle source edit named | Breadboard |
| 03-knowledge-distill | Parked | Disjoint | R1 file list |
| fix-graph-query-hides-knowledge | Not listed by that name; current state unverified | Disjoint | Stated boundaries |

## Findings

### 1. Acknowledged: pitch 07 will edit the same doctor script

- **Location:** `ai-framework/scripts/workflow-doctor.mts:17` and the hunks starting at lines 502, 559 and 568. The planned edit is recorded at `pitches/07-archify-local-library/pitch.md:15` and `:24`.
- **Origin:** this change creates the contention with a plan that already existed. It is not a code defect.
- **Rule:** cross-pitch merge ordering for shared files.
- **Scenario:** if 07 is built from a base without this fix, its new `.gitignore (skill packages)` check lands in a file whose imports and scaffold functions have changed. A textual conflict is possible but not shown, because 07 has no plan or line ranges. A careless resolution that restored the old `copyMissing` or `templatePaths` code would bring back copying through linked templates.
- **Tests:** 07 names no test file. An edit to `ai-framework/scripts/workflow-doctor.test.mts` is my inference. This change inserts its tests at line 509. A new doctor check could also affect shared fixtures or add failure rows. Several new tests expect exit status 1, so that status alone would not show that the template refusal caused it. The linked-directory and cross-folder tests also assert the specific refusal row.
- **Action:** merge this fix first, base 07 on it, and rerun both doctor test runners on the combined tree.

### 2. Acknowledged: pitch 06 uses the changed sync and doctor behaviour

- **Location:** `ai-framework/scripts/bundle-sync.mts:525` and `ai-framework/scripts/workflow-doctor.mts:502`. Pitch 06 uses them at `pitches/06-workflow-v3-rollout/pitch.md:24` and `:28`.
- **Origin:** the stricter refusal is introduced by this change. `status.md:8` says the unsafe copy is present before it, live in 2.64.0.
- **Rule:** release ordering between a fix and its consumer.
- **Scenario:** if 06 pins a release without this fix and runs `doctor --fix`, the rollout can run the vulnerable repair. With the fix, a project with a linked template path, or a template the guarded reader refuses (including an oversized one), records a `fail` row. That could block 06's "doctor clean" gate. I did not inspect any downstream project, so I do not know whether one has this layout.
- **Message order:** the revised sync message tells the user to apply the sync before running the updated doctor. This agrees with the dry-run, review, apply order at line 24. I found no text conflict.
- **Action:** have 06 pin a release that contains this fix, and check the version at its `/plan`. Pitch 06 also records a 3.0.0 base and further prerequisites in its amendment. I did not check whether they are met.

## Disjoint pitches

- **03-knowledge-distill:** `plan.md:9` limits R1 to `knowledge-load.mts`, its test and `ai-framework/docs/selective-knowledge.md`. The original pitch names the knowledge graph and distill tooling. Neither names a changed file. The plan uses the existing guarded reader and leaves existing helpers untouched. `status.md` records the pitch as parked.
- **fix-graph-query-hides-knowledge:** `log.md:26` limits work to `graphify.mts` and its test, and the log also calls for an eval dataset case. None is in this diff. `status.md` records a related study (08) as shipped with no product change, but does not say that it closes this log.

## Merge order

1. This fix.
2. Pitch 07, based on the fixed doctor.
3. Pitch 06, pinned to a release that contains this fix.

Only the fix-first order follows from this comparison. The folder numbers put 06 before 07 (`status.md`, implementation order), and I found no shared bundle file edit that requires changing that. So the order of 06 and 07 can stay 06 then 07 if 07 is not meant to be in the pinned rollout release. In that case use: fix, 06, 07. If the rollout should include 07, use the numbered list above, which needs the owner to change the recorded ranking.

Release and generated records (`VERSION`, `CHANGELOG.md`, `status.md`, `graphify-out/`) are outside this diff. If ship updates them, regenerate or reconcile them on the latest base.

## Method, limits and what did not work

Commands, run in the work folder:

- `grep -nE '^(\+\+\+|@@)' change.diff` showed the four changed files and the hunk lines in the table above.
- `find . -type f | sort` returned `change.diff`, `status.md`, two files for pitch 03, one each for 06 and 07, and the graph-query `log.md`.
- `grep -nE 'workflow-doctor|bundle-sync|graphify\.mts|SETUP\.md|\.gitignore|add-skill|doctor' pitches/*/*.md` found the doctor references in 07 (lines 15 and 24) and the sync and doctor use in 06 (lines 24 and 28). It found no doctor or sync script reference in 03 or the graph-query log.
- I also read `status.md`, the diff and every supplied pitch file.

Limits:

- **No plans for 06 or 07:** neither was supplied, so test-file and line-level overlap is unverified.
- **Linked supporting files:** `consolidation-carry.md`, `readiness.md` and the other files linked from the pitches, such as `re-shape-retrieval.md` and `hill.md`, were not in the work folder and were not reviewed. The same applies to the followups backlog, so its unpromoted items are not covered.
- **Unchanged imports:** the doctor now imports `MAX_TEMPLATE_BYTES` and `readProjectBytes` from `consolidation-migrate.mts`. That file is not in the diff or work folder, so I did not verify the exports, the size limit or the reader's behaviour.
- **No runtime probes:** the work folder has no source tree, so I ran no doctor fixture or tests. Both scenarios above are conditional projections, not reproduced failures.
- **Report location:** the brief's authorized-paths field names an `audit-reports/cross.md` path inside the repository, but its constraints forbid writing in the checkout. I wrote only this scratch report.
