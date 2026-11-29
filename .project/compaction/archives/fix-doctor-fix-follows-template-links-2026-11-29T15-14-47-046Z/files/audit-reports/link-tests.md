# Test-coverage review — link-safety fix release (bundle-sync + workflow-doctor)

Reviewer role: test-coverage-checker (`.claude/agents/test-coverage-checker.md`), rule `ai-framework/rules/testing.md`.
Scope: `ai-framework/scripts/bundle-sync.mts`, `ai-framework/scripts/workflow-doctor.mts`, their two test files,
`README.md`, `ai-framework/docs/versioning-and-sync.md`, `ai-framework/docs/workflow-doctor.md`, against
`contract/expected.md`.

Everything below was produced on a disposable copy under `probe/` inside the work folder. Nothing in the
repository checkout was written or modified. No `opencode` and no `--live-opencode` run. No
`workflow-doctor --fix` or `bundle-sync --apply` was run against the work folder itself — every fixture was a
throwaway directory under the system temp dir seeded with marker files.

---

## Headline

**The released test suite is red.** `ai-framework/scripts/bundle-sync.test.mts` fails one test on both
runners (Node and Bun). The contract's own exit criterion — "then `T ai-framework/scripts/bundle-sync.test.mts`
and `bun test` on it exit 0" (contract/expected.md:51) — is not met, and the failure is a real
under-implementation of contract rule 4, not a flaky test.

```
$ cd <work>
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    ./ai-framework/scripts/bundle-sync.test.mts
✖ refuses case rename through linked project path ai-framework/rules/Example.md.bundle-sync-tmp
ℹ tests 87
ℹ pass 86
ℹ fail 1

$ bun test ./ai-framework/scripts/bundle-sync.test.mts ./ai-framework/scripts/workflow-doctor.test.mts
(fail) refuses case rename through linked project path ai-framework/rules/Example.md.bundle-sync-tmp
 189 pass
 1 fail
```

`workflow-doctor.test.mts` is green: 121/121 under Node.

---

## Findings

### F1 — must-fix — the case-rename guard checks one of the three names, so the contract's rule 4 is not implemented

**File:line** `ai-framework/scripts/bundle-sync.mts:759` (guard), with the contract rule at
`contract/expected.md:32-33`.

**Rule violated.** Contract S1 rule 4: *"Before any rename in an apply, the current name, the final name and
the temporary name of every case rename are checked for a link in any folder below the project root. A refusal
renames nothing."*

**What the code does.** The pre-rename guard is:

```ts
// bundle-sync.mts:756-760
const renameOnly = [...groups.local, ...groups.conflict].filter((entry) => entry.caseRename);
for (const entry of [...toApply, ...renameOnly]) {
  if (!entry.caseRename) continue;
  for (const name of caseRenamePaths(entry).slice(0, 1)) await assertNoSymlinkPath(name);
}
```

`caseRenamePaths` (bundle-sync.mts:443-445) returns `[targetPath, targetPath + ".bundle-sync-tmp",
finalPath]` — the current name, the temporary name and the final name. The `.slice(0, 1)` keeps only the
**current** name. The temporary name is never checked by this guard, and `applyEntry`
(bundle-sync.mts:447-458) renames *through* it:

```ts
const [current, temp, final] = caseRenamePaths(entry);
await fs.rename(current, temp);   // overwrites a symlink sitting at `temp`
await fs.rename(temp, final);
```

**Concrete failure scenario.** A project has `ai-framework/rules/Example.md` (the wrongly-cased name) and
somebody has planted a symlink at the temporary name `ai-framework/rules/Example.md.bundle-sync-tmp` pointing
at a file outside the project.

Command and output (probe `probe/case-rename-probe.mjs`, pristine released code):

```
$ node probe/case-rename-probe.mjs
=== exit status: 0
=== stderr: ""
=== project diffs:
   ai-framework/rules/Example.md | before: "rule v1\n" | after: undefined
   ai-framework/rules/Example.md.bundle-sync-tmp | before: "LINK->/var/.../outside/ai-framework/rules/Example.md.bundle-sync-tmp" | after: undefined
   ai-framework/rules/example.md | before: undefined | after: "rule v1\n"
=== outside diffs:
   (none)
=== rules listing after: [ 'example.md' ]
```

The sync **exits 0** and does not refuse. The planted symlink is silently destroyed by
`fs.rename(current, temp)`, and the project tree changes — which is exactly what the shipped test at
`ai-framework/scripts/bundle-sync.test.mts:158-179` asserts must not happen:

```
✖ refuses case rename through linked project path ai-framework/rules/Example.md.bundle-sync-tmp
  AssertionError [ERR_ASSERTION]: project names or bytes changed
      at assertSyncRefuses (.../ai-framework/scripts/bundle-sync.test.mts:102:12)
```

**Blast radius.** The outside file itself is *not* written — `rename(2)` replaces the symlink, it does not
follow it, and the probe confirms "outside diffs: (none)". So this is not an outside-write. It is a
**contract violation** (rule 4 requires all three names checked; the refusal must happen "before any
rename"), and it is the reason the suite is red.

**One-line fix.** Dropping the `.slice(0, 1)` makes the shipped test pass:

```
$ # probe/mutant6: `for (const name of caseRenamePaths(entry)) await assertNoSymlinkPath(name);`
$ node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    --test-name-pattern='refuses case rename through linked project path' ai-framework/scripts/bundle-sync.test.mts
✔ refuses case rename through linked project path ai-framework (507.741916ms)
✔ refuses case rename through linked project path ai-framework/rules/Example.md.bundle-sync-tmp (502.675834ms)
ℹ tests 2
ℹ pass 2
ℹ fail 0
```

**Introduced by this change.** Yes — `caseRenamePaths`, the `.slice(0, 1)` guard and the `Example.md.bundle-sync-tmp`
test case are all part of this release. The shipped test is therefore a correct failing test, and it was
**not** run before the release was cut.

**Marked.** present in released behavior (the test exists and fails); the underlying guard gap is introduced
by this change.

---

### F2 — must-fix — the apply-time destination guard has no test: removing it writes through a symlink to an outside file

**File:line** `ai-framework/scripts/bundle-sync.mts:455` (`await assertNoSymlinkPath(destination);` inside
`applyEntry`).

**Rule violated.** Contract S1 rule 3 — *"Every source path sync lists, hashes or copies from is reached
without a link in any part below the source root"*, and the release's whole premise (contract/expected.md:5,
*"each of the five cases, as reproduced, no longer happens, and each has a test"*). The contract's exit
criterion at contract/expected.md:57 — *"Each new guard is removed once and a test fails"* — is **not** met
for this guard.

**What the code does.** `applyEntry` refuses to write through a symlink at the destination (or at any
ancestor below the project root) before copying the source file in.

**Concrete failure scenario.** A new upstream file's destination path in the project is a symlink to a file
outside the project.

Command and output (probe `probe/dest-guard-probe.mjs` / `probe/dest-link-probe.mjs`):

```
### RELEASED:
--- destination FILE is a symlink to an outside file
    exit=1  stderr="error: refusing symlinked project path: \"ai-framework/rules/new-rule.md\"\n"
    outside victim after = "outside-sync-marker-84f1"
    OUTSIDE MODIFIED? false

### MUTATED (probe/mutant5: `await assertNoSymlinkPath(destination);` removed from applyEntry):
--- destination FILE is a symlink to an outside file
    exit=0  stderr=""
    outside victim after = "upstream new rule\n"
    OUTSIDE MODIFIED? true
```

With the guard removed the sync **overwrites the outside file** — the exact outside-write this release
exists to close. Yet the full suite is unchanged by the mutation:

```
$ cd probe/mutant5 && node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    ai-framework/scripts/bundle-sync.test.mts
✖ refuses case rename through linked project path ai-framework/rules/Example.md.bundle-sync-tmp
ℹ tests 87
ℹ pass 86
ℹ fail 1
```

The single failure is the **same** pre-existing F1 failure — no test newly fails, so no test was covering
this guard. The shipped suite's 8 "refuses linked sync source path" cases all exercise the **source** side;
none exercises a linked **destination**.

**The test that is missing.** A fixture in the shape of `ai-framework/scripts/bundle-sync.test.mts:114-133`
(the `assertSyncRefuses` helper) but with the link on the target side:

1. seed source + target, run a clean `--apply` so the tree is a known baseline;
2. write a new upstream file `ai-framework/rules/new-rule.md`;
3. replace `target/ai-framework/rules/new-rule.md` with a symlink to `outside/victim.md` holding a marker;
4. run `--apply` and assert exit 1, `stderr === 'error: refusing symlinked project path: "ai-framework/rules/new-rule.md"\n'`,
   the outside file's bytes unchanged, no marker in the project or in the output, and the project tree unchanged.

The existing `assertSyncRefuses` helper (bundle-sync.test.mts:94-106) already asserts all of that, so this
is a ~10-line addition to the existing loop.

**Marked.** The guard exists in released behavior and works; the **coverage gap is introduced by this
change** (this guard is part of the new link-safety work).

---

### F3 — should-fix — the trust sentence and the new-tool upgrade command have no automated test

**File:line** `README.md:103-106`, `ai-framework/docs/versioning-and-sync.md:12-19`,
`ai-framework/docs/workflow-doctor.md:74-77`.

**Rule violated.** Contract S2 exit criterion, contract/expected.md:66: *"`grep` finds the trust sentence and
the new-tool upgrade command in the guides."* Also contract/expected.md:43-44 (S2 Guides) and
contract/expected.md:17-18 (S1 Trust notice). No test asserts any of this text.

**What the code does.** The guides carry the text today. The bundle-sync test only asserts the trust notice
in the *tool's own output* (`ai-framework/scripts/bundle-sync.test.mts:207-216`, checking `text.stdout` and
`json.trustNotice`) — never in the guides.

**Concrete failure scenario.** Delete the trust sentence and the new-tool upgrade command from all three
guides; the whole suite stays green.

Command and output (probe: full copy of the work folder under `probe/mutant`, then the three guides
mutated):

```
$ cd probe/mutant && node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    ai-framework/scripts/workflow-doctor.test.mts
ℹ tests 121
ℹ pass 121
ℹ fail 0

$ cd probe/mutant && node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    ai-framework/scripts/bundle-sync.test.mts
✖ refuses case rename through linked project path ai-framework/rules/Example.md.bundle-sync-tmp
ℹ tests 87
ℹ pass 86
ℹ fail 1
```

The only bundle-sync failure is F1's pre-existing one. Nothing fails because the guides lost the sentence.

The mutation removed exactly these strings:

- `Sync, including the preview, runs the project's own skill-sync script. Use it only on trusted projects.`
- `It does not make an untrusted project safe. To get these link fixes, run`
- `node "/path/to/new-release/ai-framework/scripts/bundle-sync.mts" --source "/path/to/new-release"`
- `from the project root. The project's own 2.64.0 tool lacks these fixes.`

**The test that is missing.** A cheap grep-shaped assertion over the three guide files, e.g. a new test in
`ai-framework/scripts/bundle-sync.test.mts` (or a docs test) that reads `README.md`,
`ai-framework/docs/versioning-and-sync.md` and `ai-framework/docs/workflow-doctor.md` from the bundle root
and asserts each contains the trust sentence and the new-tool upgrade command. Note the bundle-sync test
file's fixtures do not carry the guides, so such a test must read them from the bundle checkout itself
(`path.join(__dirname, "../../README.md")`), as `workflow-doctor.test.mts:113` already does for
`.codex/hooks.json`.

**Marked.** introduced by this change (the guides' trust text and the exit criterion are both new).

---

### F4 — should-fix — `walk()`'s own symlink check is dead code under the new preflight: no test kills it

**File:line** `ai-framework/scripts/bundle-sync.mts:217`
(`if (dir === base && (await fs.lstat(dir)).isSymbolicLink()) throw symlinkRefusal(dir, treeRoot);`).

**Rule violated.** Contract S1 exit criterion, contract/expected.md:57 — *"Each new guard is removed once and
a test fails."* This guard, removed entirely, fails no test.

**Concrete failure scenario.** Delete the check; every source-path refusal still works, because
`preflightSource` (bundle-sync.mts:710-721) calls `assertNoSymlinkPath` on every synced folder and every
directly-read source file first.

```
$ cd probe/mutant3 && node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
    --test-name-pattern='refuses linked sync source path' ai-framework/scripts/bundle-sync.test.mts
✔ refuses linked sync source path ai-framework/rules (428.497875ms)
✔ refuses linked sync source path ai-framework (435.567792ms)
✔ refuses linked sync source path VERSION (418.036322ms)
✔ refuses linked sync source path README.md (414.026584ms)
✔ refuses linked sync source path .codex (416.098458ms)
✔ refuses linked sync source path .claude/settings.json (437.952299ms)
✔ refuses linked sync source path .project/skills (436.901052ms)
✔ refuses linked sync source path ai-framework/workflow/overview.md (438.045584ms)
ℹ tests 8
ℹ pass 8
ℹ fail 0
```

**Interpretation.** This is not a defect — `preflightSource` is the stronger, earlier guard and it covers
every case `walk()` covered. But the contract asks that each new guard be mutation-tested, and this one is
not independently pinned. Either delete the redundant check (the code is clearer for it) or add a test that
exercises it in isolation. I would delete it, and note the deletion in the changelog.

**Marked.** introduced by this change.

---

### F5 — acknowledged — the doctor's "could not read" message for a JSON file comes in two different shapes

**File:line** `ai-framework/scripts/workflow-doctor.mts:213` (`matches()`) versus
`ai-framework/scripts/workflow-doctor.mts:106-107` (`jsonFailure()`).

**Rule.** Contract S2 rule 5 (contract/expected.md:40-42) asks for a *fixed* message that names the file.
The JSON-parsing checks honour that; the `matches()` text check does not use the fixed form.

**What the code does.** The task asked specifically for this comparison, so here it is verbatim.

`jsonFailure()` (line 106-107) produces the fixed pair:

```ts
const jsonFailure = (file: string, error: unknown): string =>
  `${file}: ${error instanceof SyntaxError ? "invalid JSON" : "could not read file"}`;
```

`matches()` (line 207-215) instead interpolates the raw OS error:

```ts
record("fail", relativePath, `could not read: ${error.message}`);
```

**Concrete output** (probe `probe/doctor-messages-probe.mjs`, `.claude/settings.json` replaced by a
directory so it cannot be read):

```
--- .claude/settings.json [invalid-json] exit=1
      [fail] name=Claude startup wiring | detail=".claude/settings.json: invalid JSON"
      [fail] name=Claude capture wiring | detail=".claude/settings.json: invalid JSON"
      [fail] name=.claude/settings.json | detail=".claude/settings.json: invalid JSON"

--- .claude/settings.json [unreadable] exit=1
      [fail] name=Claude startup wiring | detail=".claude/settings.json: could not read file"
      [fail] name=Claude capture wiring | detail=".claude/settings.json: could not read file"
      [fail] name=.claude/settings.json | detail=".claude/settings.json: could not read file"
      [fail] name=.claude/settings.json | detail="could not read: EISDIR: illegal operation on a directory, read"
      [fail] name=.claude/settings.json | detail="could not read: EISDIR: illegal operation on a directory, read"
```

The same file therefore yields **"could not read file"** from the JSON checks and
**"could not read: EISDIR: illegal operation on a directory, read"** from the `matches()` checks.

**Blast radius — checked, and it is contained.** With a symlink to an unreadable file *outside* the project
(probe `probe/doctor-link-probe.mjs`), the OS error names the **symlink path inside the project**, not the
outside target, and the outside content never appears:

```
=== [b] symlink to unreadable outside file, exit= 1
    contains the OUTSIDE path? false
    contains 'SECRET-OUTSIDE-CONTENT'? false
       fail | .claude/settings.json | "could not read: EACCES: permission denied, open '/private/var/.../.claude/settings.json'"
```

The existing test `doctor omits outside JSON text when Claude settings is a link`
(workflow-doctor.test.mts:172-186) covers exactly that and passes.

**Assessment.** Not a leak of outside content and not of parser text, so it is arguably outside contract rule
5's wording ("contains **parser text** for a JSON file it reads"). But it is the one place where the doctor's
JSON messages are not the fixed form the contract asks for, and it leaks an OS-level error string into the
report. I would route `matches()`'s read failure through `jsonFailure` too, so a JSON file the doctor cannot
read always says *"<file>: could not read file"*.

**Marked.** present in released behavior (the `matches()` read-error branch predates this change; the
`jsonFailure` helper is new in this change and simply was not applied here).

---

### F6 — acknowledged — the sweep test cannot see a value echo from `.project/skills/modes.json`

**File:line** the sweep test's fixture at `ai-framework/scripts/workflow-doctor.test.mts:116`
(`[".project/skills/modes.json", '{"schemaVersion":1}', [".project/skills/modes.json"]]`), and the echo site at
`ai-framework/scripts/skill-defaults.mts:103` (`shown(caveman.default)`) reached through
`ai-framework/scripts/workflow-doctor.mts:630`.

**Rule.** Contract S2 rule 5 and the sweep's own promise (contract/expected.md:61-63): the sweep replaces
*each JSON file in a fixture, one at a time*, with invalid text holding a marker, and requires the marker
nowhere in the output.

**What the code does.** The sweep's `.project/skills/modes.json` fixture is `'{"schemaVersion":1}'`. That
value parses and is schema-valid, so it never reaches the branch that echoes a file value into the report.

**Concrete output** (probe `probe/modes-value-probe.mjs`, fixture `{"schemaVersion":1,"caveman":{"default":"MarkerS2"}}`):

```
=== exit: 1 | marker in output? true
    fail | .project/skills/modes.json | "invalid: Invalid caveman.default: \"MarkerS2\""
```

`shown()` (skill-defaults.mts:59-62) truncates to 40 printable ASCII characters, so at most 40 characters of
the project's own file reach the report. The file is the project's own, not an outside file.

**Also verified.** A *parser*-text leak on the same path does **not** reach the output — the doctor's
`jsonFailure` catches it. Mutation of `skill-defaults.mts:97` to rethrow with the parser message still
produced `"invalid: .project/skills/modes.json: invalid JSON"` and no marker in the output. So the released
code is safe; only the sweep's reach is narrower than the contract asks for.

**The test that is missing.** Add a sweep case whose `.project/skills/modes.json` fixture carries a value
(`{"schemaVersion":1,"caveman":{"default":"MarkerS2"}}`) so the sweep exercises the value-echo branch, or
widen the sweep's assertion from "no marker in the output" to "no value from the file in the output".

**Marked.** introduced by this change (the sweep test and the `jsonFailure` helper are new).

---

## Contract rules with no test at all

| Contract rule | Where | Status |
|---|---|---|
| S1.2 — linked/non-plain `.project` or status file refused before the first change | bundle-sync.mts:664-687 | covered (`bundle-sync.test.mts:114-133`) |
| S1.2 — "A refused status file is never treated as *first sync*" | bundle-sync.mts:675 | covered (the refusal throws, so the run never reaches the manifest) |
| S1.2 — the new status file is written to a new file and moved into place | bundle-sync.mts:689-708 | covered (`bundle-sync.test.mts:181-192`, the hard-link case) |
| S1.3 — a linked or wrongly-typed source path refuses the run | bundle-sync.mts:710-721 | covered (`bundle-sync.test.mts:135-155`, 8 cases) |
| S1.3 — a linked `VERSION` is refused | bundle-sync.mts:713 (`directPaths`) | covered (one of the 8) |
| S1.3 — the source root itself may be a link | bundle-sync.mts:317-329 | covered (`bundle-sync.test.mts:194-205`) |
| S1.3 — a linked leaf file inside a synced source folder is skipped, not refused | bundle-sync.mts:214-231 | covered (same test); also verified by `probe/nested-link-probe.mjs` |
| S1.4 — **all three** case-rename names checked before any rename | bundle-sync.mts:759 | **NOT implemented** (F1) |
| S1.4 — a refusal renames nothing | — | test exists but fails (F1) |
| S1 — trust notice in text output, preview and apply | bundle-sync.mts:144, 835, 839 | covered (`bundle-sync.test.mts:207-216`) |
| S1 — the JSON output carries the trust fact as one added field | bundle-sync.mts:835 | covered (same test) |
| **S2 — trust sentence and new-tool upgrade command in the guides** | README.md:103-106, versioning-and-sync.md:12-19, workflow-doctor.md:74-77 | **NO TEST** (F3) |
| S2.5 — no parser text for any JSON file the doctor reads | workflow-doctor.mts:106-107 | covered by the sweep (`workflow-doctor.test.mts:107-170`); verified by mutating `jsonFailure`, the `parseJson` call site, both `.codex/hooks.json` branches, the inline hook parse, the legacy routes file, and `checkSkillJson` — each mutation fails the sweep |
| S2.5 — the sweep's list comes from walking the fixture, not from the code | workflow-doctor.test.mts:144-147, 148 | covered structurally |
| S2.5 — the linked-file case prints nothing of the outside file | workflow-doctor.mts | covered (`workflow-doctor.test.mts:172-186`) |
| problem 1 — doctor `--fix` must not copy content from outside the project | workflow-doctor.mts:502-547 | covered (`workflow-doctor.test.mts:597-654`, 7 cases) |
| problem 1 — doctor `--fix` must not overwrite existing files | workflow-doctor.mts:549-564 | covered (`workflow-doctor.test.mts:582-592`, `656-672`) |
| **S1.3 — the apply-time destination refuses a link (no outside write)** | bundle-sync.mts:455 | **NO TEST** (F2) |

### Mutations that kill no test

| Guard removed | File:line | Result |
|---|---|---|
| `assertNoSymlinkPath(destination)` in `applyEntry` | bundle-sync.mts:455 | 86/87 pass — **outside file overwritten**, no test fails (F2) |
| `walk()`'s top-level symlink check | bundle-sync.mts:217 | 8/8 source-path tests still pass (F4) |
| `assertNoSymlinkPath` on the case-rename **current** name | bundle-sync.mts:759 | 2/2 case-rename tests fail — **killed correctly** |
| `preflightSource` entirely | bundle-sync.mts:718-720 | 5/8 fail — **killed** |
| `directPaths` from `preflightSource` | bundle-sync.mts:712-717 | 3/8 fail (VERSION, `.claude/settings.json`, `.project/skills`) — **killed** |
| `syncStatusStat` follows a symlink instead of refusing | bundle-sync.mts:664-672 | 2/4 fail — **killed** |
| `writeSyncStatus` writes in place instead of temp+rename | bundle-sync.mts:689-708 | 1/1 fail (hard-link test) — **killed** |
| `jsonFailure` re-emits the parser message | workflow-doctor.mts:106-107 | sweep fails — **killed** |
| `parseJson` call site re-emits the parser message | workflow-doctor.mts:239 | sweep fails — **killed** |
| both `.codex/hooks.json` branches re-emit the parser message | workflow-doctor.mts:254, 262 | sweep fails — **killed** |
| inline hook parse re-emits the parser message | workflow-doctor.mts:347 | sweep fails — **killed** |
| legacy routes file re-emits the parser message | workflow-doctor.mts:855 | sweep fails — **killed** |
| `checkSkillJson` re-emits the parser message | workflow-doctor.mts:115 | sweep fails — **killed** |
| `skill-defaults.mts` legacy modes parse re-emits the parser message | skill-defaults.mts:97 | sweep **passes** — not killed (F6) |
| trust sentence + upgrade command removed from 3 guides | README.md, versioning-and-sync.md, workflow-doctor.md | both suites unchanged — not killed (F3) |

---

## What I tried that did not work

- **Looking for an outside-write via the case-rename temp path.** I expected `fs.rename(current, temp)` to
  follow the link and clobber the outside file. It does not — `rename(2)` replaces the link itself. The
  probe confirmed "outside diffs: (none)". The defect is a contract violation and a destroyed link, not an
  outside write.
- **Finding a linked source folder that reaches outside.** A symlinked *subdirectory* inside a synced source
  folder (`source/ai-framework/rules/linked -> outside/secret`) is silently skipped, not refused
  (`probe/nested-link-probe.mjs`: "exit: 0", "outside content copied into project? false"). The contract's
  "Unchanged" clause (contract/expected.md:36-37) explicitly allows this, so it is not a finding.
- **Making the linked `VERSION` leak outside text.** The contract claims (contract/expected.md:30-31) that a
  linked `VERSION` puts outside text into the status file. The release refuses it: `VERSION` is in
  `directPaths` (bundle-sync.mts:713) and `preflightSource` runs before the status file is written, so the
  refusal happens first. The claim describes the pre-fix behavior; the fix is present.
- **Mutating the guide text and expecting the doctor's own doc checks to notice.** My first mutant tree was
  missing `.codex/hooks.json` and the `.claude/` fixtures, which produced 18 spurious doctor failures that
  had nothing to do with the mutation. I rebuilt the mutant as a full `rsync` copy of the work folder and
  the doctor suite then went 121/121 — which is how F3 was established rather than a false positive.
- **`bun test` without an explicit file path.** `bun test ai-framework/scripts/bundle-sync.test.mts` walks
  the whole tree and picked up my own mutated copies under `probe/`, producing 19 failures that were not the
  pristine tree's state. Scoping it to `./ai-framework/scripts/...` gave the honest 1-failure result.

## Notes and limits

- The review is of the code **as it stands** in the work folder; I did not diff against the 2.64.0 release
  (the checkout was out of scope), so "introduced by this change" is inferred from the shape of the new
  code, the new test names and the contract, not from a diff.
- `VERSION` is still `2.64.0` and `CHANGELOG.md` has no entry for this change, so the release has not been
  cut. The contract's "Coordinator, after S2" list (re-running the five reproductions against release
  2.64.0, the pre-ship verifier, `opencode-service.mts free`) is coordinator work, not test-coverage work,
  and I did not attempt it.
- I did not run `node ai-framework/hooks/scripts/pre-ship-verify.mts` or `opencode-service.mts free`; both
  are coordinator steps.
- The doctor tests were run with the injected-dependency harness (`main(["--json"], deps)`), never with
  `--live-opencode` and never with `opencode`.
- Everything under `probe/` is disposable; the mutant trees were removed after use and the probes were left
  in place so the coordinator can re-run them.
