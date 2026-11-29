# Security recheck: bundled JSON loaders and doctor read failures

**Scope:** a narrow, read-only review of the work copy. `<W>` below is the work folder. All damage was done to disposable copies under `<W>/probe/`. OpenCode was never run, and `--live-opencode` was never passed. `--fix` ran only on probe targets.

**Verdict: not ready.** The `skill-vendors.json` loader still prints file text, and two of the change's own tests fail on it. Some doctor result lines also still carry raw system messages and absolute paths.

**Baseline:** I had no released 2.64.0 code, so I could not run any finding against the release. "Present in release" below is marked as inferred or unknown.

`N` is `node --experimental-strip-types --disable-warning=ExperimentalWarning` (Node v24.21.0). I also used Bun 1.4.5.

## Must-fix

### M1. `skill-vendors.mts` puts file text, system messages and absolute paths on stderr

- **File:** `ai-framework/scripts/skill-vendors.mts:15`
- **Rule:** security.md §9, "Never copy error text into output". Also the contract's bundled-JSON requirement.
- **Cause:** the `catch` appends `${String(error)}`. `skill-defaults.mts:13` uses a bare `catch` and does not.
- **Scenario:** the bundled file is broken, or is a link to an outside file. Command: `N ai-framework/scripts/workflow-doctor.mts --json`. It exits 1 with empty stdout. This is an uncaught crash trace, not a result line.

```
Error: could not load ai-framework/integrations/skill-vendors.json: SyntaxError: Unexpected token 'Z', "ZZMARK_SEC"... is not valid JSON
```

- **Unreadable file:** `Error: EACCES: permission denied, open '<W>/probe/c-vendors-unread/ai-framework/integrations/skill-vendors.json'`
- **Directory:** `Error: EISDIR: illegal operation on a directory, read`
- **Amount of text exposed:** it is not always only a short prefix. In a standalone `JSON.parse` call, the input `pw=Tr0ub4dor&3xyz` was quoted whole. `{"token": <fake token>}` showed the start of the fake token.
- **Bun:** it prints `JSON Parse error: Unexpected identifier "ZZMARK_INFILE"`, and the absolute path for an unreadable file.
- **Importers:** the loader runs at import time, so it fails before any argument handling, including `help`.
  - Direct: `workflow-doctor`, `setup-validator`, `skill-sync`, `add-skill`, and `skill-vendors` itself.
  - Transitive: `bundle-sync` (through `skill-sync`), `graphify-relations` and `graphify`.
- **Reproduced with a linked file and an unreadable file:** `add-skill.mts list --scope project`, `add-skill.mts help`, `skill-sync.mts reconcile --json`, `skill-vendors.mts cursor-mirrors`, `setup-validator.mts --json`, `graphify-relations.mts --check`, `graphify.mts --help` and `bundle-sync.mts --help`. Each exited 1. The linked case printed the outside marker, and the unreadable case printed the absolute path.
- **Sync's skill-sync child (reaches stdout, in a result field):** a clean source ran `bundle-sync.mts --source <W>/probe/base --json`, as a preview from a target with a broken or linked vendors file.
  - It exited 0. stdout `skillSync.error` held the child's whole stderr: the source line, `"ZZMARK_SEC"...` (or `"ZZMARK_INF"...`), the stack and absolute `file://` paths.
  - The text preview of the linked target did not print it.
  - With an unreadable target file, sync stopped earlier; see A3.
- **Tests:** `N --test --test-name-pattern='bundled skill|system message and project path' ai-framework/scripts/workflow-doctor.test.mts` gave 5 tests, 3 passed and 2 failed. The failures are "doctor prints nothing from a broken bundled skill-vendors.json" and the "linked" variant (assertion at `ai-framework/scripts/workflow-doctor.test.mts:1499`).
- **Fix:** use `catch { throw new Error("could not load ai-framework/integrations/skill-vendors.json"); }`. With that line changed in a probe copy only, the 4 `bundled skill` tests passed. The reviewed file is unchanged. Also add a case for an unreadable file, which the current tests do not cover.
- **Release status:** probably present in the release and not fixed here (inferred). The loader comment says it replaced a static JSON import. A simulated static import on Node 24 printed the broken file's line and its absolute path. This replacement was meant to close that.

### M2. The README link check puts the raw message and absolute path in a result

- **File:** `ai-framework/scripts/workflow-doctor.mts:223`
- **Rule:** security.md §9, and the contract's "a read failure must not print the raw system message or an absolute path in a result".
- **Scenario:** in a bundle-repository target, `README.md` is mode 000. I ran `N <W>/probe/base/ai-framework/scripts/workflow-doctor.mts --no-color` from the target. `--json` gives the same detail.

```
FAIL  README.md: docs links could not be checked: EACCES: permission denied, open '<W>/probe/target/README.md'
```

- **Fix:** use fixed text, or the error code only.
- **Release status:** unknown.

### M3. Unreadable skill records put the raw message and absolute path in results

- **Files:**
  - `ai-framework/scripts/skill-vendors.mts:111`, `:115` and `:147`
  - `ai-framework/scripts/skill-defaults.mts:173`, which reaches the doctor at `ai-framework/scripts/workflow-doctor.mts:633`
- **Rule:** the same as M2.
- **Scope note:** these are project records, not the two bundled JSON files. If the contract's read-failure sentence was meant only for the bundled files, downgrade this to should-fix. The path shown is the user's own, and no file text appeared.
- **Scenario:** make one record mode 000 in a probe target, then run the clean doctor with `--json` from that target.

```
fail | .project/skills/registry.json | EACCES: permission denied, open '<W>/probe/target2/.project/skills/registry.json'
warn | Caveman mode | skill registry unreadable, cannot tell whether caveman is installed: EACCES: permission denied, open '<W>/…/registry.json'
fail | Skill vendors | coverage unresolved: EACCES: permission denied, open '<W>/…/.project/skills/vendors.json'
fail | .project/skills/global.json | EACCES: permission denied, open '<W>/…/.project/skills/global.json'
```

- An unreadable `transaction.json` gives the first two lines with its own path.
- When `vendors.json` is a directory: `coverage unresolved: EISDIR: illegal operation on a directory, read` (raw message, no path).
- `ai-framework/scripts/workflow-doctor.mts:1141` also copies `error.message`. I did not trigger it.
- `ai-framework/scripts/browser-runtime.mts:91` has the same pattern. I saw it only in the code, so it is unverified.
- **Release status:** unknown.

## Should-fix

### S1. An unreadable skill or agent file crashes the doctor with a raw trace

- **Files:** `ai-framework/scripts/workflow-doctor.mts:879` and `:998` (unguarded reads), and `:1221-1222` (prints `error.stack`)
- **Rule:** security.md §9, "Never copy error text into output".
- **Scenario:** `.claude/skills/audit/SKILL.md` or `.claude/agents/planner.md` is mode 000, and the doctor runs with `--json`. It exits 2 and prints no report.

```
Workflow doctor failed unexpectedly: Error: EACCES: permission denied, open '<W>/probe/target/.claude/skills/audit/SKILL.md'
    at async open (node:internal/fs/promises:1345:25) …
```

- This is a handled crash trace on stderr, not a result line. The contract expects a result for a file the doctor cannot read.
- **`--fix` variants:** the same handler fires when `.project/pitches` is a regular file (`ENOTDIR … lstat '<W>/…/_archive'`), or is mode 000 (`EACCES … lstat`). Both exit 2, and no marker was copied.
- **Release status:** unknown.

### S2. Sync's JSON carries the child's raw stderr, and the text preview hides that failure

- **Files:** `ai-framework/scripts/bundle-sync.mts:659` copies stderr into `skillSync.error`. `:856-861` prints nothing in text mode for status `error` with no skills.
- **Rule:** security.md §9.
- **Scenario:** as in M1's sync route. JSON exposes the full trace. The text preview of the linked target exited 0 and showed no sign that skill-sync had failed.
- Fixing M1 does not close this route for other child crashes. The child is the project's own script, so a fixed message protects only against accidental leaks, not a hostile project.
- I did not run apply mode.
- **Release status:** unknown.

## Acknowledged

- **A1. Crash traces keep absolute paths.**
  - `ai-framework/scripts/skill-defaults.mts:13` leaked no file text and no system message in any tested case (broken, linked, unreadable, directory). The doctor, `skill-defaults.mts report` and `browser-runtime.mts report` still end in an uncaught Node or Bun trace on stderr.
  - The trace shows the loader's source line, the fixed message and absolute `file://` script paths. The same will be true of the vendors loader after the M1 fix.
  - stdout is empty and no doctor result is produced. This is a crash trace, not a result line. The change's tests expect it.
  - `setup-validator.mts --json` showed no matching text on stderr with a damaged defaults file. It exited 1; I did not inspect why.
- **A2. Both loaders follow links, and neither guards against non-plain files** (`ai-framework/scripts/skill-defaults.mts:12`, `ai-framework/scripts/skill-vendors.mts:14`; §9, "Read through one guarded reader").
  - A FIFO in place of either file hung `workflow-doctor.mts --json` for more than 6 s, when my harness stopped it.
  - A link to a valid outside catalog was accepted: `skill-defaults.mts report --json` printed the outside `purpose` marker (4 matching lines).
  - From the code only, not executed: `runtimeStatus` also runs the catalog's `runtime.check`.
  - These are the running bundle's own files. Anyone who can replace them can usually replace the scripts too. Release status is unknown.
- **A3. Sync preview with an unreadable target vendors file** exits 1 with `error: EACCES: permission denied, open '<W>/…/skill-vendors.json'` on stderr. This is sync's top-level handler (`ai-framework/scripts/bundle-sync.mts:897`), not the loader or the doctor. Release status is unknown.

## Passed

- **Unusual folder names:** I used bundle folders named with a space, `%20` and `%zz%`, `#` and `?`, and non-ASCII text.
  - In each, `skill-defaults.mts resolve-mode`, `skill-vendors.mts cursor-mirrors` and `add-skill.mts help` loaded correctly.
  - With a broken vendors file in the non-ASCII folder, the M1 leak happened the same way.
  - A folder name with a backslash failed with `ERR_INVALID_MODULE_SPECIFIER` while Node resolved an ordinary relative import. That is a Node limit, not a loader fault. The trace includes absolute paths.
- **Unreadable files with a fixed result:** `skill-defaults.json` in the target, `AGENTS.md`, `.claude/settings.json`, `.codex/hooks.json` and `.opencode/opencode.json` gave `<relative path>: could not read file`.
- **`ai-workflow.toon` unreadable:** the results showed only the code `EACCES`, with no raw message or absolute path.
- **`scripts/graphify.mts` unreadable:** the results were fixed text. The syntax result calls it "invalid Node.js syntax (exit 1)", which is misleading but leaks nothing.
- **Skill records:** the broken, linked and directory cases of the six files tried showed no marker, `EACCES`, `EISDIR` or absolute path in results, except the `vendors.json` directory case in M3. The six were `registry`, `vendors`, `global`, `modes`, `transaction` and `ai-workflow.toon`.
- **Refused scaffold templates, with `--fix`:**
  - **Cases:** file link, hard link, over 64 KiB, FIFO, unreadable file, directory link, linked template root and unreadable directory.
  - **Result:** each exited 1 with a `fail` on the relative path. The text was fixed: "refused unsafe scaffold template…", or "repair refuses symbolic links" for the linked root. No marker reached the output or `.project`.
  - **Dangling destination links:** `status.md` and `_followups.md` links were refused, and nothing was created outside.
  - The exit code of 1 was not isolated to the template: these targets also lack the mandatory `ai-workflow.toon`.
  - An unreadable template gets the "plain file… at most 64 KiB" wording. It is safe but does not name the real cause.

## Tried without result, or not done

- Unusual folder names and the backslash case gave no loader-specific path decoding fault.
- Mode 000 on `skill-vendors.json` in a separate target, read by a clean doctor, produced no result naming it. The same was true for `SETUP.md`, `.gitignore`, `model-routing.md` and `overview.md`. I only checked for `fail` or `warn` results naming the file, or containing a leak. I did not check whether the doctor reads each one.
- `_followups.md` was absent from the fixture, so its unreadable case was not tested.
- My unreadable-file checks were a sample, not every file the doctor reads.
- **Unverified:** behavior of released 2.64.0, Windows and UNC path decoding in the loaders, sync apply mode, FIFOs through importers other than the doctor, and every Bun route beyond the three doctor cases (vendors broken, vendors unreadable, defaults broken).
- I did not run the full test suites or `bun test`. I did not run a dependency audit, since it is outside this narrow scope.
