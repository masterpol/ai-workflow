# Security review: `workspace-report.mts --local`

**Verdict: blocked. There are 3 must-fix findings, 2 should-fix findings and 2 acknowledged items.** The code was reviewed as it stands in the snapshot.

## Test run

`TMPDIR=<work>/probe/tmp node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workspace-report.test.mts`

Result: exit 1, 28 tests, 27 pass, 1 fail: `tracked descendants override mixed, rebuild and ordinary notes` (actual `unknown: ask before touching`, expected `holds files tracked by Git: ask before touching`). `bun test` was not run (unverified).

## Probe setup

`probe/run.sh` defines these helpers. `mk X` creates a fresh Git repository in `probe/X`. `rep` runs the real script with `--root "$PWD" --local` and prints the local section (lines cut at 260 characters). `addas P` runs `git update-index --add --cacheinfo 100644,<blob>,P`. `GIT_CONFIG_GLOBAL=/dev/null` and `GIT_CONFIG_NOSYSTEM=1` are set. Below, REBUILD means `can be made again by node ai-framework/scripts/graphify.mts (...)`.

## Must-fix

### M1. The Git override is switched off for every child of `graphify-out/cache`
- **Location:** `ai-framework/scripts/workspace-report.mts:174`: `if (tracked && folder !== CACHE) return ...`
- **Rule:** contract, "Two overrides, checked first: an entry holding any Git-tracked file says `holds files tracked by Git`".
- **Scenario:** `ast/f` and `semantic/f` are tracked. Neither row says so, and the user is not told that the files are in Git.
- **Command:** `mk j; mkdir -p graphify-out/cache/{ast,semantic}; printf x > graphify-out/cache/ast/f; printf x > graphify-out/cache/semantic/f; git add graphify-out; rep`
- **Output:** `ast (folder) ... | unknown: ask before touching` and `semantic (folder) ... | may hold results that cost model calls: keep unless you decide`. The parent row `cache` correctly says `holds files tracked by Git`.
- **Check:** this causes the failing test. In a copy (`probe/fix/`) with the condition changed to `if (tracked)`, the result is 28 pass, 0 fail. The snapshot may hold an override-removal mutation that was never restored (the exit criteria ask for one); this is an inference. Confirm what the real checkout holds.
- **Note:** with the current line, REBUILD is still blocked for correctly detected tracked entries, because it requires `tracked === false`. M2 and M3 are the routes to a false label, and fixing M1 does not close them: both depend on tracking not being detected.

### M2. Case aliases that detection misses give a tracked entry the REBUILD label
- **Location:** `ai-framework/scripts/workspace-report.mts:150` (pathspec), `:217` and `:195` (`toLowerCase` matching).
- **Rule:** contract Git override; security.md section 9, "Never let a helper's absent result stand for refused" (unmatched is treated as proven untracked).
- **(a) Case of the root folder.** `git ls-files -- graphify-out` matches case-sensitively, so an index path `Graphify-out/...` is never listed. The lowercasing in `track()` never sees it.
  - Command: `mk a; mkdir -p graphify-out/cache/ast; printf x > graphify-out/cache/ast/f; addas Graphify-out/cache/ast/f; git ls-files; cat Graphify-out/cache/ast/f; rep`
  - Output: `Graphify-out/cache/ast/f`, `x` (same file on disk), then `ast (folder) | complete | 1 files ... | REBUILD`. The `cache` row says `mixed`, so nothing mentions tracking.
- **(b) Unicode case folding.** APFS treats `ſ` (U+017F) as `s` and `ﬆ` (U+FB06) as `st`. JavaScript `toLowerCase()` does not.
  - Command: `mk b; ...; addas "graphify-out/cache/aſt/f"; cat "graphify-out/cache/aſt/f"; rep`. Output: `x`, then `ast ... REBUILD`, while the parent `cache` row says `holds files tracked by Git`.
  - Command: `mk b2; ...; addas "graphify-out/cache/aﬆ/f"; addas "graphify-out/cache/ſtat-index.json"; rep`. Output: both `ast (folder)` and `stat-index.json (file)` show REBUILD. I ran `cat` only on the `ſtat-index.json` alias (it printed `x`).
- **Control:** `addas graphify-out/Cache/AST/f` is detected: no REBUILD (it shows `unknown` because of M1).
- **Fix direction:** list without a case-sensitive pathspec (for example `:(icase)`) and filter in code. Before granting REBUILD, compare filesystem identity (`sameEntry`, dev and inode) for tracked paths that could alias, or withhold the label when a tracked path under a case-folded `graphify-out` has non-ASCII characters. Add tests for both cases.

### M3. Nested repositories and submodules count as "proven untracked"
- **Location:** `ai-framework/scripts/workspace-report.mts:150`, `:218-221`, `:177`.
- **Rule:** contract Git override and "unknown tracking becomes `unknown`".
- **Scenario:** the outer `ls-files` does not list files inside another repository. A gitlink at `graphify-out` or `graphify-out/cache` also never marks the children of `cache`, because `track()` requires a trailing path below the listed folder.
- **Commands:** for D, in each of `graphify-out` and `graphify-out/cache`: create `cache/ast/f`, then `git init`, `git add -A` and `git commit` inside that folder, then `git add <folder>` in the outer repository (`git ls-files -s` shows mode `160000`), then `rep`. For D2: make `graphify-out/cache/ast` its own repository with `f` committed, do not add it to the outer one, then `rep`.
- **Output:** all three show `ast (folder) | complete | ... | REBUILD`, although `ast` holds files tracked by Git.
- **Control:** a gitlink exactly at `graphify-out/cache/ast` gets no REBUILD.
- **Fix direction:** grant REBUILD only when no `.git` entry is met at `graphify-out`, at `cache`, or anywhere in the entry (the existing walk already sees these names), and no gitlink sits at an ancestor. Otherwise return `unknown`.

## Should-fix

### S1. Cut or unreadable listed folders disappear from the local view
- **Location:** `ai-framework/scripts/workspace-report.mts:290` with `:314` and `:356`; `:239-241`.
- **Rule:** contract, "a cut or unreadable entry is `incomplete`, never zero". Only a missing folder may be left out.
- **Unreadable parent:** `mk g; mkdir -p .project/evals/runs/r1 graphify-out; printf x > .project/evals/runs/r1/f; chmod 000 .project/evals; rep`. Output: only `graphify-out (complete)`. `.project/evals/runs` is absent, so results that exist look as if they do not.
- **Entry limit:** run on a copy (`probe/limit/r.mts`) with only `ENTRY_LIMIT` changed to 6, eight files in `.project/metrics` and one file in `graphify-out/cache/ast`. Output: only `.project/metrics (incomplete) | 4 files`. Both graph folders are absent, and the four unvisited metrics entries are not listed or counted in a "more entries" line (the folder does say `incomplete`). The real 200,000 limit was not exercised.
- **Fix direction:** show an `incomplete` group, or one line saying the local view is cut, when an ancestor is incomplete or the budget runs out. Do not claim that a folder exists if it was never checked.

### S2. An incomplete entry still gets REBUILD
- **Location:** `ai-framework/scripts/workspace-report.mts:173-179` (status is not passed to `localNote`).
- **Rule:** the view should not label as safely rebuildable something it could not inspect. This is hardening: the contract's note table does not require it.
- **Command:** `mk f; mkdir -p graphify-out/cache/ast; printf x > graphify-out/cache/ast/f; chmod 000 graphify-out/cache/ast; rep`
- **Output:** `ast (folder) | incomplete | 0 files, 0 bytes counted | newest: unknown | REBUILD`.
- **Fix direction:** return `unknown` for incomplete entries. This is needed for the M3 fix, since a cut walk may miss a nested `.git`.

## Acknowledged
- **A1.** `ai-framework/scripts/workspace-report.mts:193`: symlinks and FIFOs print as `(file)`. They get `unknown` in `cache`, but in results folders they get the folder's "keep" note. Output (probe E): `ast (file) | ... 20 bytes | unknown`, `fifo (file) | ... unknown`, `ln (file) | ... may hold results`. The contract allows only file or folder.
- **A2.** `ai-framework/scripts/workspace-report.mts:176`: the REBUILD label depends on name and type only, so any content in `ast` gets it. This is the plan's stated limit, and the view prints it once.

## security.md section 9, item by item

| Item | Result |
|---|---|
| One guarded reader | Pass for what was probed. No file-content reads in the script. Links at `cache/ast`, `cache/stat-index.json`, `.project/evals/runs` and a metrics child pointed outside the listed folders: the target's 9 bytes were not counted (link sizes only) and none got REBUILD. The linked `runs` folder is left out of the local view. The one other directory read is the Git directory listing at line 149, used for the shared-index check. |
| Bound input before regex | Pass. Names are clipped to 80 before the replace; the date regex runs only on length 10 and is linear. Git output is capped at 16 MiB with a timeout. From reading the code: one walk under the existing entry and depth limits; the local map grows at most with visited entries plus the scan roots. Large-tree run time is unverified. |
| Execute only bundle code | Pass by reading. Git is resolved from absolute PATH entries outside the enclosing project; no project script is run. The rebuild command appears only as text. |
| Parse and re-emit untrusted values | Pass. A name containing a newline, spaces and `|` printed as `x???can?be?made?again?Warning??none`; it created no row or warning. `AST`, `ast ` (shown `ast?`) and `Ast.safe-to-remove` got `unknown`. A name can still spell words such as `safe-to-remove`, but only in the name position. |
| No raw error text or absolute paths; atomic writes | Pass by reading. Errors print fixed text. The script writes no files. |
| Absent is not refused | **Fail:** M2, M3, S1. |
| Config only from a trusted root | Unchanged guarded Git call (global and system config off, fsmonitor and hooks off). Repository-local config is still read; not probed further. |
| Writer, cleanup and publish-guard items | Not applicable: read-only. |

## Other checks
- **Delete wording:** `grep -n -i 'safe to delete\|disposable\|rm -'` on the script, `what-you-get.md` and `README.md` printed nothing. The lines I read in the docs say a note is not a recommendation to delete. In README I checked only the grep matches and the table around the new row. No note reads as permission by itself, but REBUILD would be read as low-risk, which is why M2 and M3 are must-fix.
- **Unknown tracking** (probe I, `.git` removed): `ast` gave `unknown`, with no REBUILD.
- **Secrets:** none seen in the script. No separate secret scan was run.

## Tried without result
Links as `ast` or `stat-index.json`; look-alike and other-case names; newline and row-imitating names; a FIFO (it did not block); an inner ASCII case alias; a gitlink exactly at `ast`; missing Git repository.

## Unverified
`bun test`; the split-index, sparse-checkout and hard-link cases; Linux and Windows case behavior; other Unicode folding pairs; real large-tree run time.
