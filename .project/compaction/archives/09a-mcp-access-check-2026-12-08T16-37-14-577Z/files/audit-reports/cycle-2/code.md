# Code review · 09a MCP access check · audit cycle 2

Verdict **BLOCK**. The supplied symlink test confirms a write outside the fixture project. The publication path also has two gaps in its checks, and the TOML reader still accepts rejected syntax as a successful name scan.

## Findings

| Severity | File and line (relative to scratch root) | Rule violated | Failure scenario and evidence | Fix |
| --- | --- | --- | --- | --- |
| must-fix | ai-framework/scripts/mcp.mts:336 | Keep writes inside the project and refuse symlinked ancestors | A symlink passes the directory predicate and its identity is recorded as an accepted ancestor. The existing writer suite expected `{status: "refused", code: "symlink"}` for a linked `.project` and got `{status: "written"}` (E1). A linked `.project` can also be followed during creation of `mcp`. | Refuse links before moving to the next path component and require each accepted ancestor to be a directory. |
| must-fix | ai-framework/scripts/mcp.mts:395 | Recheck write preconditions at publication and publish only the staged snapshot | The writer records the identity of the open temp file at line 391. The checks from lines 395–400 validate the directories and destination, then publish by temp pathname without validating that source. If the source changed during the write, publication can promote a different file while returning `written`. Static inspection (E2) found the only temp identity check is in cleanup at line 413. The existing temp-swap test asserts cleanup behavior after an injected rename failure. | Revalidate the source identity and file type at publication. Add a test that expects refusal when the source changed before publication. |
| must-fix | ai-framework/scripts/mcp.mts:365 | Preserve an unexpected destination and keep first publication atomic | When the exclusive hard link fails with a supported fallback error, the code goes straight to overwriting rename. A destination that appears before that failure returns can be overwritten. This adds an unchecked fallback after the exclusive operation, beyond the acknowledged final syscall boundary for replacing an existing snapshot. E2 shows the fall-through. The existing tests for a concurrent creator and a filesystem without hard links cover separate paths and both pass (E1). | Refuse a first publication when no atomic no-replace primitive is available. |
| must-fix | ai-framework/scripts/mcp-vendors.mts:329 | Report an unparseable config separately from an absent declaration | A malformed top-level statement such as `not an assignment` or `root = [}` yields `{"ok":true,"names":[],"invalid":0}`, so the config contributes an empty set of declarations. An invalid bare value under `[mcp_servers.docs]` also yields a successful scan with `docs`. Python's TOML parser rejects all three (E3). | Validate syntax before extracting names, including statement forms, matching delimiters, and values. Keep output names-only. |
| should-fix | ai-framework/scripts/mcp-vendors.mts:248 | Preserve valid supported inputs and distinguish malformed syntax | Valid TOML can close a multiline string with four quote characters, keeping one as data. A config with that form before a normal MCP server header is rejected as `unparseable`. `tomllib` accepts it and finds the `docs` table (E3). | Handle the legal delimiter forms or use a TOML parser for syntax. |
| should-fix | ai-framework/scripts/skill-vendors.mts:63 and ai-framework/scripts/mcp.mts:91 | Validate boundary inputs and keep invalid resolution states out of reports | Both regexes coerce values to strings. An override with JSON id `["codex"]` produces an array-valued vendor id in list results, which the doctor's access schema rejects. A 65-character override id passes discovery and is silently removed by MCP, yielding `status: "ok"` with no expected rows for `"all"`. Both list outcomes were observed in E4. | Validate that descriptor ids are strings and report unresolved MCP discovery if an active vendor cannot be represented. |
| should-fix | ai-framework/scripts/workflow-doctor.mts:1133 | Use the same current server/vendor coverage when validating and summarizing access | After the registry narrows `docs` to Codex, a fresh cache with Codex `unknown` and the previously expected Claude row `connected` passes coverage and counts both. The offline fixture printed `1 servers (connected=1, … unknown=1)` even though the only expected pair is unknown (E5). | Build the current expected-pair set once and use it both for coverage and state counts. Reject or deduplicate repeat entries for a pair so a cache cannot inflate the summary. |

## Verification

Commands ran from the scratch root. Fixture directories were transient and confined to that root through `TMPDIR="$PWD"`. No vendor CLI was run.

- **E1** · `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/mcp.test.mts` → 47 passed, 1 failed. The failure was the existing symlinked-ancestor assertion at `ai-framework/scripts/mcp.test.mts:754`. The warning-order, destination change, unsupported hard-link, shared bound, override read and cleanup tests passed.
- **E2** · `sed -n '323,620{=;p;}' ai-framework/scripts/mcp.mts` → the source stat is captured at 391 and compared only at 413, while publication starts at 400. Lines 358–365 show an unsupported error from the exclusive operation falling through to rename. These two paths were assessed from source and existing tests.
- **E3** · `node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module` with a heredoc importing `scanTomlNames` from `ai-framework/scripts/mcp-vendors.mts` and printing its result for each input. For `"not an assignment\n"` and `"root = [}\n"`, it returned `{"ok":true,"names":[],"invalid":0}`. For `"[mcp_servers.docs]\ncommand = nonsense\n"`, it returned `{"ok":true,"names":["docs"],"invalid":0}`. For `quote = """ok""""` followed by a valid `[mcp_servers.docs]` and `command = "example"`, it returned `{"ok":false,"code":"unparseable"}`. `python3 -` with the same inputs and `tomllib.loads` rejected the first three and returned the `docs` table for the last.
- **E4** · `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module` with a heredoc calling `buildList` for a fixture registry with one `"all"` server and the two override ids. Output was `{"vendors":{"status":"ok","ids":[["codex"]]},"rowVendors":[["codex"]]}` and `{"vendors":{"status":"ok","ids":[]},"rowVendors":[]}`.
- **E5** · `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module` with a heredoc calling the doctor's `main(["--json"], deps)` against the two-row fixture above, with fake child operations and the clock pinned to the cache timestamp. Output was `{"status":"pass","name":"MCP access","detail":"1 servers (connected=1, needs-auth=0, needs-approval=0, failed=0, unsupported=0, not-declared=0, unknown=1)"}`.
- `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/mcp-vendors.test.mts` → 36 passed, including probe PATH and recognition tests.
- `TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='doctor MCP access' ai-framework/scripts/workflow-doctor.test.mts` → 14 passed.
- `TMPDIR="$PWD" node --experimental-require-module --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='vendorsFromConfig|discoverVendors' ai-framework/scripts/skill-vendors.test.mts` → 2 passed. The first attempt without `--experimental-require-module` failed before tests with `ERR_REQUIRE_ESM` on Node 22.11.0.
- `git status --short`, `git diff --staged` and `git diff` could not supply change history because the scratch copy has no Git metadata. Review used the supplied source, targeted test source and the contract. Bundle-dependent tests and pitch-specific size exceptions are unverified because the scratch copy has no `.project` scaffold.

## Coding standards checklist

| Item | Result |
| --- | --- |
| Import order and file naming | Files follow the script naming convention. Type imports are marked. The touched import blocks interleave type and value imports, an existing organization pattern in the supplied files. |
| Strict TypeScript | No new explicit `any` observed in the focused paths. The unvalidated vendor descriptor lets a non-string inhabit a string field. Focused exports declare return types and use named types. No new union switch needed an exhaustiveness check. |
| Naming conventions | Focused names communicate intent. Constants use uppercase snake case. |
| Error handling and validation | Writer and read failures use fixed codes, and raw vendor output stays off stdout and stderr. Destination, syntax and vendor-id handling fail the cases in the findings. |
| Comments | Path, status and byte-limit comments explain their purpose. The directory guard and first-publish comment overstate the implemented guarantees. |
| Code quality and cohesion | Shared pair selection and the byte bound each have one definition. The doctor's coverage filter and counting filter diverge. Helpers and exports follow existing script structure. |
| Functions under 50 lines | Most focused helpers are under 50 lines. `mcp.mts:442` and `workflow-doctor.mts:1064` are 51 and 73 physical lines. Diff provenance is unavailable. |
| File sizes and cohesive exception | `wc -l` reports 494, 704, 246 and 1,372 lines for `mcp.mts`, `mcp-vendors.mts`, `skill-vendors.mts` and `workflow-doctor.mts`. Pitch plan and deviations are unavailable in the scratch copy, so documented exceptions are unverified. |
| Imports and organization | No deep cross-feature imports in reviewed paths. Task-specific parsing and publishing live in focused helpers. Exported types used across modules are declared as such. |
| Data-flow and extensibility patterns | Guarded vendor override bytes are handed directly to discovery. Status unions model most outcome branches. Vendor id validation needs to happen before returning that typed result. |
| Download or client-side side effects | Inapplicable to these CLI paths. The CLI's atomicity and concurrency are covered above. |
| Prompt governance | Inapplicable. |
| Revert completeness | No dependency or feature revert identified in the supplied scope. |
| Library versions | No new third-party runtime library API observed. |
| Data model migration | No migration required. Current registry pair selection is shared by writer and doctor. The vendor-id finding shows an accepted input that can still produce a snapshot the reader rejects. |
| Shared writer/reader bound | Both import or apply the same `MAX_ACCESS_BYTES`. Writer and reader boundary tests pass. The tests check the two boundaries independently, without a largest-supported generated snapshot round trip. |
| Caller-supplied limits | No caller-supplied limits in the focused publication or doctor path. |

## Architectural boundaries checklist

| Item | Result |
| --- | --- |
| Changes stay within the owning app | Pass for reviewed files. The changes operate in the bundle's scripts and their tests. |
| Shared packages are framework-free | Pass. No UI, browser, provider or framework imports in the reviewed paths. |
| Backend imports no app-local code | Inapplicable. These are CLI tools. |
| No direct cross-app imports | Pass. There are no sibling app imports. |
| New dependencies in the consuming workspace | Inapplicable. No new package-manager dependency was used by the reviewed code. |

The Claude warning was observed before the injected probe, and the focused doctor test showed that the MCP access check adds no child calls. Terminal control and PATH normalization tests passed with injected fakes. Live vendor compatibility and undispatched bundle checks remain unverified.

## Review summary

| Severity | Count |
| --- | --- |
| must-fix | 4 |
| should-fix | 3 |
| nit | 0 |
