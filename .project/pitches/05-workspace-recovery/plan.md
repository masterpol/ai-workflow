# Plan: workspace-local-data

**Pitch**: [pitch.md](pitch.md)  •  **Appetite**: small-batch (5 files)  •  **Hill**: [hill.md](hill.md)

Bet by the owner 2026-11-28.

## Spike results (2026-11-28)

| Claim | Method | Result | Note allowed |
|---|---|---|---|
| The graph parse cache can be made again | Temporary clone with no cache, `UV_OFFLINE=1` and an unusable proxy, rebuild; repeated after removing the cache | Rebuild exit 0, about 8 s; cache returned (4.5 MB); node and link counts equal with and without it (8,229 / 15,341) | `cache/ast` and `cache/stat-index.json` only |
| The model cache can be made again | Read of the pinned tool's `cache.py` (0.9.80) | **No.** `cache/semantic*` holds results that cost model calls | never |
| Origin of dated folders | Read of `backup_if_protected` | The tool copies the graph files before an overwrite when the graph has custom community labels or a model-built marker; `GRAPHIFY_NO_BACKUP=1` turns it off. In the clone one appeared on the second rebuild, none with the variable | `dated copy` |
| OpenCode dependencies can be reinstalled | `git check-ignore` | **Not proven:** `.opencode/package.json` is ignored, so a clone lacks it | none; `unknown` |

Limits of the spike: the tool was already in uv's cache, so a first run elsewhere may need the network. Counts were compared, not file bytes.
The clone's graph had 8 nodes fewer than the committed one. This checkout's parse cache is 129 MB against 4.3 MB in the clone; that the
difference is old entries is **not verified**. A rebuild also rewrites the two tracked graph files.

## Scope

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | `--local` view | `ai-framework/scripts/workspace-report.mts`, `workspace-report.test.mts`, `ai-framework/docs/what-you-get.md`, `README.md` | 180–300 (stop and return to the owner over 350, or at a sixth file) | — | — | Yes: self-contained with clear checks. One Orca implementation worker. | standard |

One scope: the documents cannot ship without the flag.

## Behavior (S1 contract)

**Listed folders**, one level each: `graphify-out`, `graphify-out/cache`, `.project/evals/runs`, `.project/metrics`,
`.project/skills/packages`. `.opencode/node_modules` is one entry. (`graphify-out/cache` is listed on its own because one note for all of
`cache/` would cover the model cache.) A missing folder is left out.

**Each entry:** its folder, its name (sanitised and clipped like today's folder names), file or folder, files, bytes,
`complete`/`incomplete`, newest file change date (`unknown` if not measured), and one note. Largest first, then by name. At most 20 per
folder, with one line counting the rest and their bytes. `--json` adds a `local` array; text output adds a section after the current rows.

**Notes** are fixed text, chosen by the exact path and entry type:

| Match | Note |
|---|---|
| `graphify-out/cache/ast` (folder), `graphify-out/cache/stat-index.json` (file) | can be made again by `node ai-framework/scripts/graphify.mts` (needs uv, and the network if uv has not stored the tool; also rewrites the tracked graph files) |
| `graphify-out/cache/semantic*` | may hold results that cost model calls: keep unless you decide |
| `graphify-out/cache` as a child of `graphify-out` | mixed: see its own list |
| `graphify-out/YYYY-MM-DD` (folder, whole name) | dated copy of graph files: whether it is still needed is not known |
| children of `.project/evals/runs`, `.project/metrics` | may hold results that exist nowhere else: keep unless you decide |
| children of `.project/skills/packages` | managed by /add-skill |
| everything else, `.opencode/node_modules` included | unknown: ask before touching |

**Two overrides, checked first:** an entry holding any Git-tracked file says `holds files tracked by Git: ask before touching`. When
tracked files are unknown, the `can be made again` note becomes `unknown`.

**The view says once** that notes come from folder names, not contents.

**Unchanged:** nothing is opened, written, moved or run beyond today's guarded Git calls; links are never followed; the walk keeps today's
entry and depth limits (no second walk), and a cut or unreadable entry is `incomplete`, never zero. Without `--local` the output changes only
by moving `.opencode/node_modules` out of the `.opencode` bundle row into its own `OpenCode dependencies (installed packages)` row. No text
says "safe to delete" or "disposable", and no delete command is printed.

## Exit criteria (S1)

`T` = `node --experimental-strip-types --disable-warning=ExperimentalWarning --test`.

- New tests are written first and fail before the change. Then `T ai-framework/scripts/workspace-report.test.mts` and `bun test` on it exit 0.
- Tests cover: every note row and both overrides; a look-alike name (`cache/ast-old`, a file named as a date, another letter case) gets
  `unknown`; a linked child and a linked listed folder are not followed; hostile names cannot imitate a row; the 20-entry bound; a cut or
  unreadable entry is `incomplete`; sizes equal an independent count on a fixture; the existing read-only test also runs with `--local`;
  the default output differs from before only in the new row.
- For each override and the link rule: remove it once, show a test fails, restore.
- **Real run (coordinator):** `--local` on this checkout exits 0; each listed folder's bytes and file counts match a separate count; no file
  under the listed folders changes size or time; the run time is recorded.
- `grep -n -i 'safe to delete\|disposable\|rm -' ai-framework/scripts/workspace-report.mts ai-framework/docs/what-you-get.md` finds nothing
  that promises or prints a deletion.
- `node ai-framework/hooks/scripts/pre-ship-verify.mts` exits 0, then `node ai-framework/scripts/opencode-service.mts free --json`.
- No build, typecheck, lint or i18n command exists. No AI-prompt scope, so no eval case.

## Risks

| Risk | Spike needed? | Mitigation |
|---|---|---|
| A note read as permission to delete | no | No "safe" wording; Git override; names-not-contents line; docs say a note is not a recommendation |
| Another project's folder has a listed name but different content | no | Stated limit: notes come from names |
| The tool's cache layout changes with a version bump | no | Only exact names match; anything new is `unknown` |
| Time on very large folders | measured at exit | One walk, existing limits |
| Printing names from an untrusted tree | no | Existing sanitiser, bounds, hostile-name tests |

Rules: `ai-framework/rules/security.md` §9, `testing.md`, `coding-standards.md`. `.project/rules/` holds no companion.

## Blast radius

From a search on 2026-11-28: the script's only other mentions are the doctor's script list and the shipped-files list (no new file, so neither
changes) and `what-you-get.md`. No code reads the report's JSON. The existing test on area kinds and next steps changes for the new row. A
separate `/impact` run was not needed at this size.

## Review

`/audit` uses reviewers from a vendor other than the implementer: code, security and test coverage.

## Living-spec deviations log

- At plan time: `graphify-out/cache` is a listed folder of its own, and the Git override is added. Both narrow what a note may claim.
- 2026-11-28 (S1, coordinator, on the worker's question): `workspace-report.mts` (303 lines before this change) takes a **cohesive-unit
  exception** to the 80-line utility module limit. **Cohesion:** the area totals and the local view come from one walk that shares the entry
  budget, the depth limit, the link and moved-folder refusals, the incomplete marking and the tracked-path set; the plan forbids a second walk.
  **Alternative considered:** a separate pure module for the note table is possible, but it needs a new script and also edits to the doctor's
  script list and the shipped list, which breaks the 5-file appetite. **Limits:** the note choice stays a pure function and each new function
  stays under 50 lines. Not covered: the file was already over the limit with no recorded exception.
- 2026-11-28 (audit cycle 1, owner chose option 1): the `can be made again` note is **removed**; the two parse-cache items now say `unknown`
  unless another note or the Git override applies. This replaces the plan's first note row and its unknown-tracking override, and the pitch's
  first table row. A listed folder the walk cannot reach now shows as `incomplete` instead of vanishing.
- 2026-11-28, owner: the stop limit is raised from 350 to **400** changed lines for this change (at 382 after the audit fixes; every test kept).
