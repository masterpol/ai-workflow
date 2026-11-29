# Cross-pitch conflict check: 05-workspace-recovery

Model: claude-sonnet-5-5. Read-only review. Inputs were `change.diff`, `status.md` and the records under `pitches/` in the work folder.

## Result

No pure file overlap was found. There are no must-fix and no should-fix findings. Three adjacent points are acknowledged below.

## Files in `change.diff`

- `README.md`
- `ai-framework/docs/what-you-get.md`
- `ai-framework/scripts/workspace-report.mts`
- `ai-framework/scripts/workspace-report.test.mts`

## Evidence

Commands ran in the work folder:

```sh
sed -nE 's#^diff --git a/([^ ]+) .*#\1#p' change.diff | tee changed.txt
while read -r f; do for t in "$f" "$(basename "$f")"; do echo "[$t]"; grep -rnF -- "$t" pitches status.md | cut -d: -f1,2; done; done < changed.txt
grep -rnEi 'gitignore|workflow-doctor|add-skill|bundle-sync|skills/packages|graphify\.mts|SETUP\.md|CHANGELOG|VERSION|PR #18|merge pending' pitches status.md
```

The first command printed the four files above. The second printed each full path and basename heading with no match under any of them. The third found the related terms used in the table and findings. `changed.txt` is a probe file in the work folder.

## Classification

| Record | State in the supplied records | Planned or recorded edits | Class |
|---|---|---|---|
| 07-archify-local-library | Active, shape (`status.md:10`) | `add-skill`, `workflow-doctor`, `.gitignore`, `SETUP.md` and setup docs (`pitches/07-archify-local-library/pitch.md:20-25`). No exact file list or plan was supplied. | Adjacent (A1) |
| 06-workflow-v3-rollout | Active, shape (`status.md:9`) | Syncs `ai-framework/` in three other projects (`pitches/06-workflow-v3-rollout/pitch.md:20-24`) | Adjacent, downstream only (A2) |
| fix-graph-query-hides-knowledge | Not listed in the Active table. Current state is unknown. | `ai-framework/scripts/graphify.mts` and its test (`pitches/fix-graph-query-hides-knowledge/log.md:26`) | Disjoint source files; related command (A3) |
| 03-knowledge-distill | Parked (`status.md`, folder-order notes) | `knowledge-load.mts`, its test and `ai-framework/docs/selective-knowledge.md` in the plan's R1 scope. The older pitch also names a distill skill, `distill.mts` and graph marks. | Disjoint |

## Findings

### A1. Acknowledged: pitch 07 shares the skill-packages subject

- **Location:** `ai-framework/scripts/workspace-report.mts:187` and `ai-framework/scripts/workspace-report.mts:381`; the other side is `.project/pitches/07-archify-local-library/pitch.md:23-24` and `:32` (supplied as `pitches/07-archify-local-library/pitch.md`).
- **Rule:** cross-pitch contention check (adjacent overlap). No rule violation was found.
- **Scenario:** Pitch 07 adds ignore rules but leaves already committed packages tracked until a person runs `git rm --cached`. In such a project, the existing warning at line 381 still applies. From reading the diff, `localNote` checks tracked status first, so a tracked entry shows "ask before touching" instead of "managed by /add-skill". This agrees with pitch 07's decision not to clean up tracked files. If pitch 07 later changes the package location, `PACKAGES` at line 17 would need the same change, but its no-gos rule that move out (`pitch.md:46`).
- **Command and output:** the third command matched `pitches/07-archify-local-library/pitch.md` lines 23, 24, 32 and 42. The second command found no changed path in that file. The runtime behavior was not executed.

### A2. Acknowledged: pitch 06 would deliver this change to other projects

- **Location:** `ai-framework/scripts/workspace-report.mts:178`; the other side is `.project/pitches/06-workflow-v3-rollout/pitch.md:24`.
- **Rule:** cross-pitch contention check (release dependency). No rule violation was found.
- **Scenario:** If pitch 06 pins a release made before this change is included, synced projects will not receive `--local`. This is an inference: the supplied pitch does not require `--local`, and its stated dependencies are pitches 1-4 of its epic plus the consolidation work in its amendment.
- **Command and output:** the third command matched `bundle-sync` at `pitches/06-workflow-v3-rollout/pitch.md` lines 4 and 24.

### A3. Acknowledged: the graph-query fix is related to the rebuild note

- **Location:** `ai-framework/scripts/workspace-report.mts:178`; the other side is `.project/pitches/fix-graph-query-hides-knowledge/log.md:26`.
- **Rule:** cross-pitch contention check (adjacent dependency). No rule violation was found.
- **Scenario:** The new note names `node ai-framework/scripts/graphify.mts` as the way to remake some cache entries. The fix plans to change the `query` subcommand in that script and excludes changes to `graph.json`. Based on that recorded boundary, it should not invalidate the note. If its implementation also changes the command run without arguments, check the note again.
- **Command and output:** the third command matched `graphify.mts` at `log.md` lines 3, 8 and 26. Neither command was run against the script.

## Merge order

The supplied records show no file-level reason to order these merges.

1. **05-workspace-recovery first.** It is built and in audit (`status.md:8`), while 06 and 07 are only shaped.
2. **07-archify-local-library next**, following the folder-number order (lower first). `status.md:10` also says it builds on the v2.62.0 doctor, with that merge pending. That doctor change must be in 07's base. This does not block 05 on the evidence supplied.
3. **06-workflow-v3-rollout** should pin a release that includes 05 if the other projects are meant to receive `--local`. Folder order places 06 before 07, which differs from the order suggested here. No supplied record makes either depend on the other. If 07 should also reach those projects in this rollout, ship it before 06 pins its release; otherwise keep the folder order. This is an owner decision, not a file conflict.

The graph-query fix can merge before or after 05 as far as source files go. If both branches regenerate `graphify-out/graph.json` or `graphify-out/GRAPH_REPORT.md`, rebuild them after merging instead of resolving them by hand. Neither generated file is in `change.diff`.

## Limits and what did not work

- The searches for the four changed paths and basenames found nothing in the other records.
- Pitches 06 and 07 have no supplied `plan.md`, so their file sets come from pitch text and may grow at planning. Recheck then.
- `consolidation-carry.md` and `readiness.md`, named by pitch 06, were not supplied. Their file edits are **unverified**.
- The current state of `fix-graph-query-hides-knowledge`, other branches, pull request #18 and uncommitted work elsewhere is **unverified**. I did not read the repository checkout.
- The git status given at session start also listed changes to `status.md`, the 05 `pitch.md`, the two graph files and untracked 05 records. These are not in `change.diff`, so the file comparison above does not cover them. Shared records and generated files, including any later `VERSION` or `CHANGELOG.md` update at ship, should be checked again at merge.
- No tests or product scripts were run. Behavior statements come from reading the diff.
