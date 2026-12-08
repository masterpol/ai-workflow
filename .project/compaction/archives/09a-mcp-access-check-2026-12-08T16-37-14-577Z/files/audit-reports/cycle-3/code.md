# 09a MCP access check · Audit cycle 3 code review

Reviewed the supplied snapshot in `rev09c-code`. The focus was the access writer, the Codex TOML scanner, Claude status parsing, the doctor's MCP counts, vendor ID validation, and their tests. No vendor CLI or real-home MCP check was run.

## Findings

| Severity | File and exact line | Rule violated | Failure scenario and result | Fix |
| --- | --- | --- | --- | --- |
| must-fix | `ai-framework/scripts/mcp.mts:415` | Access writer must preserve a destination changed since inspection. Recheck the state used by the destructive operation. | The new test appends bytes to the existing file during the temp write. The inode remains stable, so the assertion at `ai-framework/scripts/mcp.test.mts:899` gets `{ status: "written" }` instead of `{ status: "refused", code: "changed" }`. **W1**. | Use the unused `isSameVersion` for destination comparison. Cover equal-length changes and use a version check appropriate to the guarantee. |
| must-fix | `ai-framework/scripts/mcp.mts:361` | Publish only the bytes produced by this writer. Preserve the previous snapshot if the staged write changes. | The staged bytes change from `new` to `bad` in place before the recheck. Device, inode and length are unchanged and the observed modification time changes. The writer returns `written` and replaces the previous snapshot with `bad`. The checked-in test exercises replacement and append only. **W2**, `temp`. | Validate the staged payload against the intended bytes or a digest before publishing, retaining file identity and regular-file checks. Add an equal-length regression case. |
| must-fix | `ai-framework/scripts/mcp.mts:378` | Access writer must preserve a destination created after inspection. Recheck the destination immediately before fallback rename. | The exclusive link fails with `ENOTSUP`. The destination is absent at the fallback lookup, then another writer creates it during the subsequent ancestor recheck. Rename replaces it and the writer returns `written`. There are several checks after the lookup, so this can occur before the last pre-rename check. **W2**, `fallback`. | Run the ancestor/temp recheck first, then inspect destination absence immediately before rename, or refuse first publication when exclusive creation is unavailable. Test appearance during the fallback recheck. |
| must-fix | `ai-framework/scripts/mcp.mts:330` | `access.json` must stay inside the project. Revalidate the directory chain used for publishing. | After pinning, the project root moves elsewhere and its old name becomes a symlink to the moved root. The checked descendants still have the same device/inode. The root itself was never pinned, so the writer returns `written` through the replacement symlink. **W2**, `root`. | Pin the canonical project root itself without following symlinks and revalidate it before creating a child, opening the temp, publishing, and cleaning up. Add a root-swap case beside the existing descendant-swap test. |
| should-fix | `ai-framework/scripts/mcp-vendors.mts:342` | Malformed TOML must yield `config-unreadable`. Each statement must have a key, an assignment separator, and a value. | The character class accepts a second equals sign as the start of a value. `root == true` returns a successful empty scan, which becomes `not-declared` when other Codex scopes are absent. Python's `tomllib` rejects it. **P1**, **P2**. | Reject invalid value syntax or validate the document with a TOML parser and project out names only. Add an end-to-end malformed assignment fixture. |
| should-fix | `ai-framework/scripts/mcp-vendors.mts:610` | Only a whole-word Claude status marker can grant a connected result. Unrecognised output remains unknown. | A combining acute accent followed by `ness` continues the word after `Connected`. The first character is a Unicode mark, so the predicate accepts the marker and returns `connected`. **P1**. | Include Unicode marks in the continuation check or allow only observed delimiters after the marker. Test the decomposed spelling. |

## Evidence

**W1** ran in the scratch copy. `TMPDIR="$PWD"` kept the test fixtures in the copy and the tests used injected deps.

```sh
TMPDIR="$PWD" node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='the writer|destination|temp file|hard links|link error|ancestor swapped' ai-framework/scripts/mcp.test.mts
```

Output: 15 passed, 1 failed. `a destination edited in place during the write is refused at publish` failed with `ERR_ASSERTION`, actual `{ status: 'written' }`, expected `{ status: 'refused', code: 'changed' }`. The full `mcp.test.mts` run using `--test-reporter=dot` likewise exited 1 with that sole failure.

**W2** ran the following script as the single argument to `node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module -e`. The injected filesystem modeled the changes entirely in memory.

```js
import path from "node:path";
import {writeAccessJson} from "./ai-framework/scripts/mcp.mts";
const project = "/fixture/project";
const destination = project + "/.project/mcp/access.json";
const makeStat = (ino, size = 0, mtimeMs = 1, dir = false, link = false) => ({
  dev: 1, ino, size, mtimeMs, isDirectory: () => dir, isFile: () => !dir && !link,
  isSymbolicLink: () => link,
});
const dir = (ino) => makeStat(ino, 0, 1, true);
const missing = () => { throw Object.assign(new Error(), {code: "ENOENT"}); };
function run(mode) {
  let saved = mode === "fallback" ? null : "old";
  let staged = "";
  let tempPath;
  let switched = false;
  let fallback = false;
  let tempMtime = 1;
  const fs = {
    realpathSync: (file) => file,
    lstatSync(file) {
      if (file === project) return switched ? makeStat(99, 0, 1, false, true) : dir(1);
      if (file === project + "/.project") {
        if (fallback && saved === null) saved = "other";
        return dir(2);
      }
      if (file === project + "/.project/mcp") return dir(3);
      if (file === destination) return saved === null ? missing() : makeStat(4, saved.length);
      if (file === tempPath) return makeStat(5, staged.length, tempMtime);
      return missing();
    },
    openSync: (file) => { tempPath = file; return 7; },
    fstatSync: () => makeStat(5, staged.length, tempMtime),
    writeFileSync: (_fd, text) => { staged = text; tempMtime = 2; },
    fsyncSync: () => {
      if (mode === "temp") { staged = "bad"; tempMtime = 3; }
      if (mode === "root") switched = true;
    },
    closeSync: () => {},
    linkSync: () => { fallback = true; throw Object.assign(new Error(), {code: "ENOTSUP"}); },
    renameSync: () => { saved = staged; },
    unlinkSync: () => {},
  };
  const outcome = writeAccessJson(project, "new", {fs, path, crypto: {randomUUID: () => "fixture"}});
  console.log(mode, JSON.stringify({outcome, saved, outside: switched}));
}
for (const mode of ["temp", "fallback", "root"]) run(mode);
```

```text
temp {"outcome":{"status":"written"},"saved":"bad","outside":false}
fallback {"outcome":{"status":"written"},"saved":"new","outside":false}
root {"outcome":{"status":"written"},"saved":"new","outside":true}
```

**P1** ran the following script as the single argument to `node --experimental-strip-types --disable-warning=ExperimentalWarning --input-type=module -e`.

```js
import {scanTomlNames,parseClaudeList} from "./ai-framework/scripts/mcp-vendors.mts";
for (const text of ["root == true", "x = [\nstray\n]", "x = true false", "x = {}", "[mcp_servers]\nnot an assignment"])
  console.log(JSON.stringify(text), JSON.stringify(scanTomlNames(text)));
console.log("Claude", JSON.stringify(parseClaudeList("docs: fixture - ✔ Connected\u0301ness").entries.get("docs")));
```

```text
"root == true" {"ok":true,"names":[],"invalid":0}
"x = [\nstray\n]" {"ok":true,"names":[],"invalid":0}
"x = true false" {"ok":true,"names":[],"invalid":0}
"x = {}" {"ok":true,"names":[],"invalid":0}
"[mcp_servers]\nnot an assignment" {"ok":false,"code":"unsupported-form"}
Claude {"state":"connected","reason":null}
```

**P2** ran the following script as the single argument to `python3 -c`.

```py
import tomllib
for text in ["root == true", "x = [\nstray\n]", "x = true false", "x = {}", "[mcp_servers]\nnot an assignment"]:
    try: print(repr(text), tomllib.loads(text))
    except tomllib.TOMLDecodeError as error: print(repr(text), type(error).__name__, str(error))
```

```text
'root == true' TOMLDecodeError Invalid value (at line 1, column 7)
'x = [\nstray\n]' TOMLDecodeError Invalid value (at line 2, column 1)
'x = true false' TOMLDecodeError Expected newline or end of document after a statement (at line 1, column 10)
'x = {}' {'x': {}}
'[mcp_servers]\nnot an assignment' TOMLDecodeError Expected '=' after a key in a key/value pair (at line 2, column 5)
```

Other verification used Node v22.11.0 with `--experimental-strip-types --disable-warning=ExperimentalWarning` and the scratch copy as `TMPDIR`.

| Test command arguments | Result |
| --- | --- |
| `--test ai-framework/scripts/mcp-vendors.test.mts` | 39 passed. Includes new bracket mismatch, bare statement, and ASCII whole-word cases. |
| `--test --test-name-pattern='doctor MCP access' ai-framework/scripts/workflow-doctor.test.mts` | 15 passed. Counts only expected pairs once, ignores removed pairs in the summary, and generates the same injected process calls with and without MCP data. The broader doctor has its own existing subprocess checks. |
| `--experimental-require-module --test --test-name-pattern='vendor id that is not a string' ai-framework/scripts/skill-vendors.test.mts` | 1 passed. Rejects non-string descriptor IDs before regex coercion. |

`git status --short`, `git diff --staged`, `git diff`, and `git log --oneline -5` could not establish a baseline because the scratch copy has no Git metadata. Cycle-by-cycle attribution, project-specific companion rules, pitch size exceptions, and whole-bundle integration without the missing `.project` scaffold remain unverified. The first fallback probe's cleanup hook reset the mock destination and masked its final contents. I corrected the mock to create the competing file once and reran it for W2.

## Checklist

| Rule item | Result |
| --- | --- |
| Coding standards · Import order and type-only imports | The affected files use relative runtime/module imports and `import type`. Type-only grouping is inconsistent in the snapshot. Cycle-specific attribution is unverified. |
| Coding standards · File naming | Pass. CLI utilities and paired test files use the bundle's established kebab-case `.mts` and `.test.mts` forms. |
| Coding standards · Strict types, no `any`, closed unions and exhaustive switches | The focused changes use discriminated outcome unions, guards and explicit exported return types. No explicit `any` or new union switch in the focused paths. The TOML state duplicates bracket depth and stack length, including an error sentinel. See P1 for the missing input validation. |
| Coding standards · Naming conventions | Pass. The focused paths use camel case, boolean prefixes, and upper snake case for constants. |
| Coding standards · Error handling | The focused catches return stable outcomes or explain expected cleanup behavior. W1, W2 and P1 demonstrate missed refusals. |
| Coding standards · Comments | Conditional behavior has comments. W2 shows that the staged-file comment promises content integrity beyond the implemented predicate. |
| Coding standards · DRY, single responsibility, simplicity, named exports and abstraction | The writer, adapters and doctor have distinct responsibilities and named exports. `isSameVersion` is unused where W1 needs it. The existing runtime deps support isolated, focused tests. |
| Coding standards · Function and module size limits | Over limits in the snapshot. `scanTomlNames` spans 46 lines and `writeAccessJson` spans 34, while `main` in `mcp.mts` spans 51 and `checkMcpAccess` spans 77. Production modules span 246–1,376 lines. Project exceptions and which functions grew past limits are unverified without the pitch records and baseline. |
| Coding standards · Data flow, type safety and shared boundaries | Tests confirm bounded names and stable outcome labels. W2 shows a staged-file integrity gap and P1 shows a malformed input escaping the intended refusal path. Doctor access checks read cached data through injected deps. |
| Coding standards · Deep imports and exported types | Focused imports use neighboring modules and public runtime types. Types used across modules are exported. |
| Coding standards · Export and download checklist | Fixed output and generated staging names, exclusive staging and atomic publication. W1 and W2 identify concurrency gaps. Browser trigger, asset and canvas items are inapplicable to the CLI. |
| Coding standards · Prompt governance and scoped CSS | Inapplicable to these CLI paths. |
| Coding standards · Revert completeness | Complete cross-cycle attribution unverified without a baseline. W1 identifies an unused intended comparator next to the stale comparator call. |
| Coding standards · Library version verification | Focused changes use existing runtime methods and no new third-party library API. |
| Coding standards · Data model migration | No schema migration in the focused paths. The doctor fixture confirmed results with schema version 1. |
| Coding standards · One producer/reader bound | Pass. Writer and doctor import or define the same `MAX_ACCESS_BYTES`. Their boundary cases ran. |
| Coding standards · Resolve caller-supplied limits once | No new caller-provided limit in the focus changes. |
| Boundaries · App-local changes stay in their workspace | Inapplicable to the app layer. These modules live in the portable bundle's scripts. |
| Boundaries · Shared packages stay framework-free and follow admission/subpath rules | The actual shared runtime surface is framework-free and injected. No new shared package or barrel export. Existing platform branching stays in the vendor adapter. |
| Boundaries · Backend imports no app-local code | Inapplicable. No backend or app-local import in the reviewed MCP paths. |
| Boundaries · No direct cross-app imports | Pass for the reviewed paths. |
| Boundaries · Dependencies belong in their consuming workspace | No package-manager dependency added in the reviewed paths. |
| Reviewer · Security and process boundary | Names-only and synthetic secret-marker tests ran. No vendor subprocess was called by the MCP doctor path. W1 and W2 block the writer's filesystem guarantee. |
| Reviewer · Frontend, HTTP, database and dependency patterns | Inapplicable to the focused changes. No live service or dependency audit was performed. |
| Reviewer · Performance and maintainability | The doctor uses sets for pair presence and one-count-per-pair. No new performance finding in the focused changes. |

## Review summary

| Tier | Count |
| --- | --- |
| must-fix | 4 |
| should-fix | 2 |
| nit | 0 |

**Verdict: BLOCK.** Four must-fix findings require resolution before merge.
