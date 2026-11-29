# Security review: link-following fixes in bundle-sync and workflow-doctor

Reviewer role: security-reviewer. The reviewed project files were not edited; all fixtures are under `work/probe/`.
Model: claude-sonnet-5-5.

**Verdict: do not ship as it stands.** The linked `VERSION` case still happens, and an existing test fails on it. The other contract cases I reran did not do their harm.

**Released or introduced:** I had no 2.64.0 copy and no Git history. "Released (inferred)" means the code path looks like older behavior, but I did not run the release. I identified no finding as introduced by this change, with the same limit.

Probe commands run from `work/`: `node probe/sync.mjs <cases>`, `node probe/fix.mjs`, `node probe/doc.mjs [start-index]`. Each runs the work folder's tools against disposable fixtures. The doctor probes run a copy of the bundle in `probe/d/`.

## Contract cases rerun

| Case | Does the harm happen? | Evidence |
|---|---|---|
| 1: `doctor --fix` copies through templates | No | Linked leaf, linked folder, linked templates root, linked templates parent, hard-linked template: `"copied":false`. FIFO template: `"created":false`, no hang. Dangling or linked destination and linked `.project`: nothing created outside. An existing `status.md` and `STATUS.md` kept `MINE`. |
| 2: linked status file or `.project` | No | Fixed "refusing sync status path" message, exit 1, outside content and names unchanged. Linked status file tried in preview and apply; linked `.project` in apply. The test pattern also passed the wrong-type cases. |
| 3: linked source folder or parent | No | `ai-framework/rules` and `.claude`: "refusing symlinked source path", `"copied":false`. |
| **Linked `VERSION`** | **Yes** | See finding 1. |
| 4: case rename through a linked folder | No | `ai-framework` and `ai-framework/rules`: refused, outside names stayed `["Example.md"]`. |
| 5: parser text in doctor | No for the files read at run time; **yes for two imported JSON files** | See finding 2. |

Tests, filtered by `--test-name-pattern='refuses|sync status|damaged|source root|JSON|template|link|parser'`: `bundle-sync` 31 tests, 30 passed, 1 failed (`refuses linked sync source path VERSION`: "outside marker appeared in project"). `workflow-doctor` 39 of 39 passed.

## Findings

### 1. must-fix: a linked source `VERSION` still copies outside text into the status file
- **Location:** `ai-framework/scripts/bundle-sync.mts:712` (the `directPaths` list lacks `"VERSION"`; the read is at `:785`).
- **Rule:** security.md section 9 "Read through one guarded reader"; checklist G1 and G8. Contract S1 item 3 names `VERSION` explicitly.
- **Scenario:** the source's `VERSION` is a link to an outside file. `--apply` follows it and stores the trimmed whole file, with no size bound, as `sourceVersion`.
- **Command and output:** `node probe/sync.mjs VER`
  ```
  VERSION linked  {"exit":0,...,"markerPrinted":false,"statusHasMarker":false}
  VERSION linked --apply,--json {"exit":0,...,"markerPrinted":false,"statusHasMarker":true}
  ```
- **Route:** **copies and writes** outside content into the project. It was not printed in this run. The preview is also not refused. **Claimed by the contract.**
- **Docs:** the three guides say sync stops when a directly read source file is linked. That is false for `VERSION` today.
- **Fix:** add `"VERSION"` to `directPaths`. I checked this on a copy in `probe/v/`: the `linked sync source path` tests then passed 8 of 8.
- **Status:** released (contract confirms it); the fix is incomplete.

### 2. should-fix: broken `skill-defaults.json` or `skill-vendors.json` makes the doctor print parser text
- **Location:** `ai-framework/scripts/skill-defaults.mts:7` and `ai-framework/scripts/skill-vendors.mts:4` (`import ... with { type: "json" }`).
- **Rule:** section 9 "Never copy error text into output"; checklist G4. Contract S2 item 5 and its sweep.
- **Scenario:** the installed doctor runs from the project's own scripts. These files are parsed while modules load, before `main` and `jsonFailure` exist. The run crashes, gives no JSON result, and prints the file's text, the absolute path and a stack.
- **Command and output:** `node probe/doc.mjs` reported `LEAK=true no json output` for both. Direct run of the fixture's doctor with `ZQMARK{` in the file:
  ```
  exit 1
  <anonymous_script>:1
  ZQMARK{
  SyntaxError: <tmp> Unexpected token 'Z', "ZQMARK{" is not valid JSON
      at parse (<anonymous>)
  ```
- **Route:** **prints only.** **Claimed** ("no doctor result ... contains parser text for a JSON file it reads"). Strictly it is a crash rather than a "result", but the sweep requires the marker nowhere in the output.
- **Test gap (inferred, I did not read the doctor sweep test):** all 39 filtered tests passed. A sweep that runs the repository's script against a separate fixture would not import the fixture's copies.
- **Fix:** read these two files at run time inside a guard with fixed text. The alternative is to narrow the claim and record this exception.
- **Status:** released (inferred).

### 3. acknowledged (not claimed): sync `--json` prints parser text through the skill-sync child
- **Location:** `ai-framework/scripts/bundle-sync.mts:655` (the child's stderr becomes `skillSync.error`).
- **Rule:** section 9 "Never copy error text into output".
- **Command and output:** `node probe/sync.mjs PARSE`, target `ai-framework/integrations/skill-vendors.json` broken, `--json`:
  ```
  sync parse t ai-framework/integrations/skill-vendors.json --json 0 true "error": "<anonymous_script>:1\nZQMARK{\n^\n\nSyntaxError: <tmp>
  ```
- **Route:** **prints only** (parser excerpt and absolute path), exit 0. The same probe's `--apply` text run did not show the marker. Claim 5 covers the doctor only. A fixed child-failure message would close it.
- The other files tried did not print the marker: target `vendors.json`, `registry.json`, `global.json`, `transaction.json`, `.claude/settings.json`, `.bundle-sync.json`, `package.json`; source `.claude/settings.json`, `skill-defaults.json`, `skill-vendors.json`. These fixtures had no installed skill.
- **Status:** released (inferred).

### 4. acknowledged (not claimed): apply writes through a hard-linked destination
- **Location:** `ai-framework/scripts/bundle-sync.mts:457` (`fs.copyFile` onto the existing inode).
- **Rule:** section 9 "write atomically"; checklist G5.
- **Scenario:** `ai-framework/rules/example.md` in the project is a hard link to an outside file whose content equals the merge base. Upstream changes.
- **Command and output:** `node probe/sync.mjs HARD` gave `hardlinked destination {"exit":0,...,"outsideNow":"v2 OUTSIDEMARK77"}`.
- **Route:** **writes outside the project**, silently. This is the most serious unclaimed route I found. The status-file fix covers only the status file. Writing a new file and renaming it into place would close it. Record it as a follow-up if it is not fixed now.
- **Status:** released (inferred).

### 5. acknowledged (not claimed): preview reads and lists through a linked parent in the project
- **Location:** `ai-framework/scripts/bundle-sync.mts:217` (`walk` checks only the synced folder itself, not its parents, on the target side).
- **Rule:** section 9 "Apply the same check to directory listings"; checklist G1.
- **Command and output:** `node probe/sync.mjs TPARENT`, with project `.claude` linked outside:
  ```
  target linked PARENT .claude  {"exit":0,...,"markerPrinted":true,"lists":true,...}
  target linked PARENT .claude --apply {"exit":1,..."error: refusing symlinked project path: \".claude\""...}
  ```
- **Route:** the preview **prints** outside file names. From the code it also hashes those files. Nothing was written or renamed. In this fixture apply refused; I did not try an apply that had no destination to refuse. A linked synced folder itself, and a linked destination leaf, refused with nothing else applied.
- **Status:** released (inferred).

### 6. acknowledged (not claimed): a FIFO makes sync hang
- **Location:** `ai-framework/scripts/bundle-sync.mts:235` (`fileHash`), `:518` (`readIfExists`), `:785` (`VERSION`); copy destination at `:457`.
- **Rule:** section 9 "a FIFO blocks forever"; checklist G1.
- **Command and output:** `node probe/sync.mjs FIFOs` ended each run by `SIGTERM` after 5 s: source `VERSION`, source `AGENTS.md`, source `skill-defaults.json`, and a FIFO at a target destination. For `skill-defaults.json` the status file had already been written (`"applied":true`), so the update was partial.
- **Route:** a hang, with no outside copy shown. The contract claims non-plain refusal only for the status file and `.project`. A `lstat` regular-file check in the preflight would cover the direct source reads. Adding `VERSION` to `directPaths` alone does not check its type.
- **Status:** released (inferred).

### 7. acknowledged (not claimed): case rename overwrites an existing plain temporary file
- **Location:** `ai-framework/scripts/bundle-sync.mts:451`.
- **Rule:** checklist G6 (never replace a file the writer did not write).
- **Command and output:** `node probe/sync.mjs TMPclobber`. A user file `Example.md.bundle-sync-tmp` with `USERDATA` existed before apply. Afterwards: `"names":["example.md"],"tmp":"<absent>"`, exit 0.
- **Route:** **renames over** a project file, so its content is lost. It stays inside the project. A linked temporary name is refused. An exists-check on the temporary name would close it.
- **Status:** released (inferred).

## Checklist G walk (changed paths)

| Item | Result |
|---|---|
| G1 reader refuses links, non-regular, outside realpath, oversize; listings | Fails: findings 1, 5, 6. The status read has no size bound (from the code). |
| G2 linear, bounded regexes | I saw no problem in the sync code I read. The doctor's regexes were not all reviewed: **unverified**. |
| G3 no script from the analyzed project is run | Sync runs the project's skill-sync script by design. The notice is in text and JSON output (code read) and in the three guides. |
| G4 no raw error text or absolute path in output | Fails: findings 2 and 3. From the code, `workflow-doctor.mts:213`, `:223`, `:1141` and `:1221` still print raw error messages or a stack. No run of mine made them print JSON parser text. |
| G5 writers refuse links and replace atomically | Status file: new file opened `wx`, then rename (code read; the hard-link test is in the filtered set that passed). Bundle files: finding 4. |
| G6 re-inspect before publishing; publish new file by hard link | Not met for the status file: it is checked, then renamed over, with no identity recheck. The contract does not ask for it. Finding 7. |
| G7 cleanup checks the inode | The status temporary file is removed by its random name, only if this run created it, without an inode check. Low risk. |
| G8 each guard has a test that fails without it | The missing `VERSION` guard does make its test fail. I did **not** remove the other guards one by one: **unverified**. |

## What I tried that did not work
- Template routes for `--fix` (case 1 row): none copied, created outside or overwrote.
- Linked files for the doctor, holding a non-JSON marker: `.codex/hooks.json`, `.claude/settings.json`, `.opencode/opencode.json`, `ai-framework/hooks/hooks.json`, `.project/skills/registry.json`, `modes.json`, `.project/workflow-doctor.json`, `.project/orchestration.json`, `ai_workflow_env.json`, `graphify-out/graph.json`. The marker was never printed.
- Invalid-JSON sweep, one file at a time, text and JSON: 29 paths, made of the fixture's JSON files plus added instance paths. Only the two files in finding 2 leaked. Some added paths are not JSON files the doctor reads. Skill files were tried with no installed skill, so reads that need one are **unverified**.
- A linked source `.project/skills/vendors.json`: exit 0, nothing printed. From the code, `ownedPaths` swallows errors and returns an empty set. I did not test whether that makes sync ship the source's installed skills: **unverified**.

## Unverified
- Comparison with release 2.64.0.
- `bun test`, the full unfiltered test files, and removing each guard.
- The documented upgrade command from a 2.64.0 project. The documented command has no `--experimental-strip-types` flag; by `CLAUDE.md`, Node 22.12 to 22.17 needs it.
- Hard-linked source files, races between a check and its use, and `--live-opencode` (not run, as instructed).
