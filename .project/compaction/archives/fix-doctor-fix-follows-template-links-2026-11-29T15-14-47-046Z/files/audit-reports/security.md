# Security review: fix-doctor-fix-follows-template-links

Read-only review of the scratch copy. Model: claude-sonnet-5-5. All proofs of concept used disposable fixtures under `probe/` with harmless markers.

**Result: BLOCK.** The fix does not stop a linked template folder, or a linked folder above it. File contents are no longer copied. Outside names are still printed, and `--fix` still creates folders with those names under `.project/`. Three of the change's own tests fail on the reviewed code.

| tier | origin | file:line | rule violated | issue and failure scenario | fix |
|---|---|---|---|---|---|
| must-fix (M1) | Unsafe behavior present before; this change fails to close it, in the function it changed | ai-framework/scripts/workflow-doctor.mts:509 (`templatePaths`, 506-529) | security.md §9 "Read through one guarded reader" (directory listings too); "A gate must not trust its own author"; contract "anything else is reported and skipped" | The `false` result of `await isSafeProjectPath(root, directory)` is ignored, so line 510 lists through the link. With `ai-framework`, `ai-framework/templates` or `.../templates/project` linked, a run with or without `--fix` prints outside file and folder names, and `--fix` creates the outside folder tree (empty) in `.project/`. The recursion has no depth or entry cap, so a link to a large directory would list that whole tree and mirror its folders (inferred from the code, not run). Evidence below. | `if (!(await isSafeProjectPath(root, directory))) return [];`. Consider depth and entry caps like those in `checkRuntimeBoundary`. |
| should-fix (S1) | Present before; outside this fix | ai-framework/scripts/bundle-sync.mts:207-226, 446 | §9 guarded reader and directory listings | **COPY into the project.** `walk` checks only the final component of its starting folder. A source with a linked parent (`src/.claude -> outside`) gets outside files copied into the target by `--apply`. This needs a hostile or odd source (`--source` or `--repo`). | Check every component from the source root, for listing, hashing and copying. |
| should-fix (S2) | Present before | ai-framework/scripts/bundle-sync.mts:735 | §9 "Writers refuse non-regular or symlinked targets and replace atomically" | **WRITE outside the project.** The marker is written with no link check. A linked `.project/.bundle-sync.json` overwrites its outside target. A linked `.project` creates the marker in the outside folder. | Run `assertNoSymlinkPath` on the marker, then write to a `wx` temp file and rename it. |
| should-fix (S3) | Present before | ai-framework/scripts/bundle-sync.mts:440-441 (the check is only at 445) | §9 writers refuse symlinked destinations | **WRITE outside the project (rename).** The case rename runs before `assertNoSymlinkPath`. With a linked target parent, an outside `Notes.md` becomes `notes.md`, and only then does the run refuse. Only the letter case changed in this test; content did not. | Check source and destination before either rename. |
| should-fix (S4) | Present before | ai-framework/scripts/workflow-doctor.mts:221, 244, 329, 599 | §9 "Never copy error text into output"; guarded reader | **PRINTS outside content** (not only names). The doctor reads some JSON files through links and prints the parser message, which quotes the start of the file. This does not go through the scaffold templates. I triggered the output with `.claude/settings.json`, `hooks.json` and `skill-defaults.json`. I did not trace which listed line produced each row, and line 599 was not separately exercised. | Use the guarded reader and print a fixed message or error code. |
| acknowledged (A1) | Present before | ai-framework/scripts/workflow-doctor.mts:404-422, 794-800 | §9 guarded directory listings | **PRINTS outside names only** in my fixture: phase, rule, agent and skill listings follow links. | Use a guarded listing. |
| acknowledged (A2) | The crash path through `statOrNull` and `isSafeProjectPath`; I could not compare it with the release | ai-framework/scripts/workflow-doctor.mts:475-482 | §9 "No raw error text or absolute path reaches output" | If a regular file sits where a scaffold folder belongs, `--fix` aborts and prints the raw `ENOTDIR` message with the absolute path. Nothing was written outside. | Record a failed check using only the error code. |
| acknowledged (A3) | Present before or inherent | ai-framework/scripts/workflow-doctor.mts:531-545, 574-579 | §9 re-inspect before publishing | These are code-reading residuals, not run. A parent swapped between check and write is not covered. The `_followups.md` write has no `wx`, so a file created between the check and the write would be overwritten. Existence checks follow links, so a linked destination can show "present" for a known template name. | Use `wx` for `_followups.md`. |

## Evidence

`DOC` is `<work>/ai-framework/scripts/workflow-doctor.mts`. Each fixture has a project `p` and a sibling outside folder `o`. The doctor ran from inside `p`, using `node --experimental-strip-types --disable-warning=ExperimentalWarning $DOC [--fix]`.

### Tests, as the code stands

`node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='template|fix refuses|fix preserves|linked|fix restores|trusted doctor' ai-framework/scripts/workflow-doctor.test.mts`

Result: 12 tests, 9 pass, **3 fail**. I first ran it with a trailing ` .` argument, as the brief wrote it, then without it for these counts.

```
✖ doctor refuses to list or repair through linked ai-framework
✖ doctor refuses to list or repair through linked ai-framework/templates
✖ doctor refuses to list or repair through linked ai-framework/templates/project
AssertionError: listed marker from linked directory
```

This contradicts the build note in `contract/expected.md` ("doctor tests 101/101"). The reviewed copy may differ from what was verified. The coordinator should check the real change. I did not read the checkout.

I added the one-line guard from M1 to a copy under `probe/patched/` only. The same selection then gave 12/12 pass. In the linked-folder fixture, `--fix` printed no outside names and created only `.project/pitches/_followups.md`.

### M1: `ln -s $O p/ai-framework/templates/project`

Without `--fix` (excerpt):
```
FAIL ai-framework/templates/project: repair refuses symbolic links
FAIL ai-framework/templates/project/OUTFILE-name.md: refused unsafe scaffold template
FAIL ai-framework/templates/project/OUTDIR-name/inner.md: refused unsafe scaffold template
PASS ai-framework/templates/project/OUTDIR-name: present
PASS ai-framework/templates/project/OUTDIR-name/NESTED-name: present
```
With `--fix` (excerpt):
```
FIXED .project/OUTDIR-name: created directory from template
FIXED .project/OUTDIR-name/NESTED-name: created directory from template
```
The tree showed both folders under `p/.project`. No outside file content was there. The same happened with `templates/PROJECT` as the link name on this case-insensitive volume. The linked `ai-framework` and `ai-framework/templates` cases are covered by the failing tests.

### S1 to S3 (bundle-sync)

The command was `node ... bundle-sync.mts --source ../src --no-color [--apply]`, run from `p`.

- **S1, `src/.claude -> o`:** the dry run listed `.claude/skills/OUTSKILL-name/secret.md`. `--apply` printed `Applied 2 file(s)`, and `cat p/.claude/skills/OUTSKILL-name/secret.md` returned `OUTSIDE-CONTENT`.
- **S2, linked marker:** `p/.project/.bundle-sync.json -> o/victim`, which first held `victim`. After `--apply`, `o/victim` began `{ "lastSyncedAt": ...`.
- **S2, linked `.project`:** `ls -a o` showed a new `.bundle-sync.json`.
- **S3:** `p/.claude -> o`, with `o/skills/x/Notes.md` and source `.claude/skills/x/notes.md` holding identical content. Output: `error: refusing to write through symlink: .../p/.claude`. The folder listing was `Notes.md` before and `notes.md` after.
- **Linked target parent without a rename:** the run **printed** the outside name (`.claude/skills/OUTSKILL-name/secret.md [unverified]`). The outside file was still there. The code also reads it to hash it (bundle-sync.mts:228-234, 281-289).

### Doctor listings and errors (part 2)

- **A1:** `ai-framework`, `.claude/skills` and `.claude/agents` linked to outside, then `--fix`. It printed `OUTPHASE-name.md`, `OUTRULE-name.md`, `OUTAGENT-name.md` and `OUTSKILLDIR-name`. It printed 0 occurrences of the content marker. A before and after hash of all regular files showed one new file, `p/.project/pitches/_followups.md`. No outside file changed and none was added. This check does not cover new empty folders.
  So in this fixture these listings did **not copy** outside content and did **not write outside**. They only printed names. This fixture had no templates, so it did not include the M1 route.
- **S4:** the three JSON files were linked to `o/plain.txt`, which held `ZZMARKER-secret-value`:
```
FAIL ai-framework/hooks/hooks.json: invalid JSON: Unexpected token 'Z', "ZZMARKER-s"... is not valid JSON
```
- **A2:** `p/.project/d` was a regular file and the template had `d/g.md`:
```
Workflow doctor failed unexpectedly: Error: ENOTDIR: not a directory, lstat '<tmp>'
```

## Tried without success

None of these copied outside content or wrote outside through the doctor's template or `.project` paths:

- **Template entries:** a symlinked file, a dangling link, a link chain, a hard link, a FIFO (no hang), a linked subfolder inside the templates, and a file named `.env` were all refused. A safe sibling was still restored. The oversized file and inside-link cases passed in the tests.
- **Destinations:** a linked leaf (existing or dangling), a linked parent folder, a linked nested ancestor and a linked `.project/pitches` were all refused. Nothing was created in `o`.
- **`_followups.md`:** a dangling link was refused. A link to an existing outside file was reported "present" and the file was left unchanged.
- **Linked `.project`:** refused, and the tree showed nothing new in `o`. A `grep -r` hit during this probe came from grep following the link to the existing outside files, not from a copy.
- **Case differences:** a `.project/PITCHES` link was refused for the `pitches` destination.
- **bundle-sync:** a linked source file was skipped and not copied. `--prune` through a linked target parent was refused and the outside file stayed.
- **`--root`:** I did not test it. The brief and build note say the doctor has no such option, and the code I read takes the root from the working directory.

## Checklist (security.md §9 and checklist G)

| item | result |
|---|---|
| Guarded reader, including directory listings | **Fail** for templates (M1), bundle-sync (S1) and doctor listings and JSON reads (S4, A1). Template file reads pass. |
| Bounded input before regexes | Template files are capped at 64 KiB. Template listing has no count or depth cap (M1). I did not audit every regex in the two scripts; the changed functions add none. |
| Execute only bundle code | The template path executes nothing. The knowledge-graph check resolves `graphify.mts` from the running script's folder. bundle-sync's `runSkillSync` runs the target project's synced script by documented design; it is outside this change and not probed. |
| Parse and re-emit untrusted values | The doctor strips control characters in `record`. This was code reading only. Names are still untrusted output (M1, A1). |
| No raw error text or absolute path; atomic writes | **Fail** (S2, S4, A2). Scaffold writes use `wx` but not temp-then-link, so an interrupted write could leave a partial file (inferred). |
| "Absent" must not stand for "refused" | Pass for template reads: both a `null` result and an exception are recorded as a refusal. |
| Config from a trusted root | This change adds no config resolution. |
| Writers refuse linked targets and replace atomically | Scaffold destinations pass the probes. bundle-sync fails (S2, S3). |
| Re-inspect before publish; identity checks | Not met for races (A3). |
| Cleanup and delete checks | The doctor scaffold path deletes nothing. The bundle-sync prune probe was refused through a link. |
| Publish-time guard has an injected-hook test | A "created after the destination was checked" test exists and passes. I did not remove its guard to prove it would fail. |

A pattern search for hardcoded secrets in the four changed files found no matches. I ran no dependency audit or linter.

## Security summary

| Tier | Count |
|---|---|
| must-fix | 1 |
| should-fix | 4 |
| acknowledged | 3 |

Checked: the allowed test selection, the fixtures above, and the code of `templatePaths`, `copyMissing`, `checkProjectScaffold`, `readProjectBytes` and the bundle-sync walk and apply paths.

Unverified:
- The bundle-sync tests and the new next-step message under test (not in the allowed command). I only located the message at bundle-sync.mts:528 and its assertion at bundle-sync.test.mts:481.
- A folder swapped during a run, Windows junctions and Bun.
- The large-tree effect of M1.
- A comparison with release 2.64.0, which was not available. "Present before" labels rest on `contract/expected.md` and code reading.
- Every other doctor read or listing (`docs-links`, `skill-vendors`, hooks folder).

Verdict: **BLOCK**. 1 must-fix finding requires resolution.
