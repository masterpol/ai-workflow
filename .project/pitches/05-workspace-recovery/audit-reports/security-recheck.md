# Security re-check: `workspace-report.mts --local`

**Verdict: do not pass.** There are two must-fix findings, both about listed folders being left out of the output. I found no route to a "can be made again" note, and no note that reads as permission to delete or as safe to recreate.

Reviewer role: security-reviewer. Rule: `ai-framework/rules/security.md` section 9. All paths are relative to the review work folder. File size was not reviewed, as the contract records an exception.

## Test run

Command: `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workspace-report.test.mts`

Result: 30 tests, **29 pass, 1 fails**. `bun test` was not run.

```
✖ does not follow a linked local child or list a linked local folder
  AssertionError: Expected values to be strictly deep-equal:
  actual:   [ 'graphify-out', 'graphify-out/cache' ]
  expected: [ 'graphify-out', 'graphify-out/cache', '.project/metrics' ]
  at ai-framework/scripts/workspace-report.test.mts:584:10
```

The SHA-256 values were the same at the first probe and the last one, so the files did not change between those points:

- `workspace-report.mts`: `64d37c8570485d27350f8c5706baac9ddf51c11082c2bb7db08a8c4cde783119`
- `workspace-report.test.mts`: `8c2bac58c14da21137fb9fbda8a0e4c1e7937132dc566ae3c394a19b98648dcb`

## Findings

### 1. must-fix: a linked listed folder, or a linked parent of one, is silently left out

- **Location:** `ai-framework/scripts/workspace-report.mts:328-357` (the non-directory branch of `walk`). The effect appears in `finish` at lines 238-247.
- **Rule:** security.md section 9, "Never let a helper's 'absent' result stand for 'refused'". It also breaks the last deviation entry of 2026-11-28 (audit cycle 1) in `contract/expected.md`, and the statement at `ai-framework/docs/what-you-get.md:34-35` that a linked path shows as `incomplete`.
- **Cause:** `lstat` reports a link as a leaf. The walk counts it as a file and never calls `markIncomplete` or `local.cut`. Only errors, the depth limit, the entry limit and a realpath mismatch call them.
- **Scenario:** `.project/metrics` is a link to a folder holding results. `--local` has no row for it, so the reader sees the same output as when no such data exists.
- **Command:** `node --experimental-strip-types --disable-warning=ExperimentalWarning probe/unreach.mts`. Each line is `[folder, status, files, entries]`.

```
link graphify-out => []
link graphify-out/cache => [["graphify-out","complete",1,["cache:file:complete"]]]
link .project => []
link .project/evals => []
link .project/evals/runs => []
link .project/metrics => []
link .project/skills => []
link .project/skills/packages => []
link .opencode => []
```

  In the `graphify-out/cache` case, the listed folder has no list of its own. Its parent shows `complete`, with the link typed as `file`.
- **Not affected:** the link was not followed in any of these cases. The target's file name did not become a row.
- **Suggested direction (not tested):** when a link sits at a listed folder or above one, record it with `local.cut(relative)`. `.opencode` also needs the fix in finding 2.

### 2. must-fix: an unreadable or cut `.opencode` is silently left out

- **Location:** `ai-framework/scripts/workspace-report.mts:245`, `folder === OPENCODE && group.entries.size === 0`.
- **Rule:** the same as finding 1.
- **Cause:** the filter ignores `group.status`. It is meant to hide a `.opencode` that has no dependencies, but it also drops an `incomplete` group when the walk failed before it saw `node_modules`.
- **Scenario:** `.opencode/node_modules` exists, but `.opencode` cannot be listed, or the entry limit is reached inside `.opencode` before `node_modules`. The installed dependencies disappear from the local view.
- **Command:** `probe/unreach.mts`, run as above. The first case injects a `readdir` error and the second uses real permissions.

```
readdir fails .opencode => []
chmod 000 .opencode => []
```

  For comparison, other listed folders behave correctly:

```
chmod 000 graphify-out => [["graphify-out","incomplete",0,[]],["graphify-out/cache","incomplete",0,[]]]
chmod 000 .project/metrics => [[".project/metrics","incomplete",0,[]]]
```

- **Entry limit:** `node --experimental-strip-types --disable-warning=ExperimentalWarning probe/limit.mts` uses an injected virtual tree with 200,001 files listed before `node_modules` and Git failing. It printed `[]`.
- **Suggested direction (not tested):** drop the empty `.opencode` group only when its status is `complete`. Add tests for both cases. The existing test for an unreachable folder covers only `.project/evals/runs`.

### 3. acknowledged: other presentation limits

These give no permission to delete.

- A regular file at a listed folder path is left out (`file at .project/metrics => []`). The folder does not exist as a folder, but the contract does not say how to show this case.
- A linked child is typed `file` with status `complete`, and the size is that of the link itself. This includes a linked `.opencode/node_modules` (`["node_modules:file:complete"]`). A reader cannot tell it is a link. Its note follows the normal name rules; the dated-name link got `unknown: ask before touching`.
- A name can contain suggestive words. The probe printed `safe-to-delete` and `can_be_made_again` as names, each with the note `unknown: ask before touching`. Spaces and `|` become `?` (`x???can?be?made?again`), so a name cannot forge the ` | ` columns. It remains in the name position.

No new should-fix findings.

## "Can be made again" and permission to delete

- **Note choice:** `localNote` (lines 173-184) returns only fixed strings, and none says an entry can be made again, is safe or may be deleted. Names and tracking state only choose among those strings. No input can create new note text.
- **Searches:** I searched the script, `what-you-get.md` and `README.md` for `safe to delete`, `disposable`, `rm -`, `made again`, `recreate` and `regenerat`.
  - The script matches only in the comment at line 175.
  - `what-you-get.md:33` is the explicit denial.
  - `README.md:38` and `README.md:40` are about generated graph and metrics files, not the report's notes.
- **Tests:** the test that no note says "made again", with a case alias, a nested repository and unknown tracking, is among the 29 that pass.
- **Remaining notes:** by reading, `dated copy…`, `mixed: see its own list` and `managed by /add-skill` do not grant permission to delete.

## Section 9, item by item

| Item | Result |
|---|---|
| One guarded reader | The walk uses `lstat`, then a realpath equality check before listing a folder. A search of file system calls in the script found no content read or `readlink`. Link probes did not follow links. A race between the check and the listing was not tested. |
| Bound input before regex | Pass by reading. Names are cut to 80 characters before the replacement, and the date regex runs only on names of length 10. |
| Execute only bundle code | The script's one process call runs a Git executable resolved from outside the project. The test with a planted Git program passes. |
| Parse and re-emit | Printed names pass through the allow-list, and notes and listed folder labels are constants. |
| No error text; atomic writes | By reading, failures give fixed messages and the report does not print absolute paths. The search found no write, delete, rename or time-change call, so atomic writing does not apply. |
| "Absent" must not mean "refused" | **Fail:** findings 1 and 2. |
| Config only from a trusted root | By reading, global and system Git config are off, and `fsmonitor` and hooks are overridden. Git still reads the project's own repository config. I did not probe other config keys, so that is **unverified**. |
| Checklist G writer items | Do not apply, as no writer was found. |

**Unbounded work:** by reading, the walk keeps the single 200,000-entry and depth-40 limits, each folder prints at most 20 rows, and I saw no second walk. The `cuts` check in `finish` is limited by the walk. I did not time a large tree.

## What I tried that did not work

- Hostile names with spaces, `|`, a newline and suggestive wording did not create a new row, column or note.
- A link with a dated name did not get the dated-copy note.
- No linked case in the probe exposed the target's file name as a row.
- I found no path in the note function to a "can be made again" label.

## Not verified

- `bun test`.
- Windows behavior.
- A real run on the repository checkout, which is outside this review.
- The check-then-list race and other project Git config keys.
- I did not repeat the hostile bidirectional-character probe myself; its existing test passes.
- `README.md` was checked only by the wording searches.
