# Plan: five reproduced link problems in sync and doctor (2.64.1)

**Pitch**: [pitch.md](pitch.md)  •  **Appetite**: big-batch  •  **Hill**: [hill.md](hill.md)

Bet by the owner 2026-11-28. The pitch's claim, non-claims and no-gos are the contract.

## Size

**7 of 15 files**, plus the version files at release. About 460 changed lines expected (130 already built). **Stop and return to the owner**
over 600 lines, at an eighth source or doc file, or if a fix needs a change outside these two scripts.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S0 | Problem 1: doctor templates | `workflow-doctor.mts`, its test, one message in `bundle-sync.mts` and its test | 130 | — | — | done and audited | — |
| S1 | Problems 2, 3, 4 and the trust notice in sync's output | `ai-framework/scripts/bundle-sync.mts`, `bundle-sync.test.mts` | 170–250 | S0 | — | Yes: one worker, clear checks. | standard |
| S2 | Problem 5 and the three guides | `ai-framework/scripts/workflow-doctor.mts`, its test, `ai-framework/docs/versioning-and-sync.md`, `ai-framework/docs/workflow-doctor.md`, `README.md` | 90–130 | S1 (guides describe its behavior) | — | Yes: one worker. | standard |

One writer at a time in this checkout.

## Behavior

### S1
- **2.** In preview and apply, before reading the status file and before the first change: `.project`, when present, must be a real folder and
  `.project/.bundle-sync.json`, when present, a real plain file, each judged without following links. Otherwise the run stops with a fixed
  message naming the project-relative path. A refused status file is never treated as "first sync". The new status file is written to a new
  file in the same folder and moved into place.
- **3.** Every source path sync lists, hashes or copies from is reached without a link in any part below the source root, including the
  synced folders, the individually checked files and `VERSION` (confirmed 2026-11-28: a linked `VERSION` puts outside text into the status
  file). A link refuses the run before any change. **The source root itself may be a link.**
- **4.** Before any rename in an apply, the current name, the final name and the temporary name of every case rename are checked for a link in
  any folder below the project root. A refusal renames nothing.
- **Trust notice:** text output, preview and apply, says that sync runs the project's skill-sync script and is for trusted projects only; the
  JSON output carries the same fact as one added field.
- Unchanged: which files sync, conflict handling, existing report-reset checks, and linked leaf files inside a synced source folder, which are
  skipped today (a skipped link is not a refusal).

### S2
- **5.** No doctor result, in text or JSON, contains parser text for a JSON file it reads: the message is fixed and names the file. Known
  places: the JSON validity check, both `.codex/hooks.json` branches, the inline hook parse and the legacy routes file; any other that the
  sweep test finds is fixed too. Pass and fail results, and the exit code, stay as they are.
- **Guides:** sync and its preview run the project's code, so use them only on trusted projects; an upgrade has these fixes only when started
  with the **new** release's sync tool, with the exact command, run from the project root; a project's own 2.64.0 tool does not.

## Exit criteria

`T` = `node --experimental-strip-types --disable-warning=ExperimentalWarning --test`.

### S1
- New tests fail first, each on the effect itself; then `T ai-framework/scripts/bundle-sync.test.mts` and `bun test` on it exit 0.
- Each refusal test: a clean run on the same fixture succeeds first; the changed run reports the refusal; the outside folder is unchanged by
  bytes **and names**; no marker appears in the project or output; and the project tree is unchanged (nothing applied).
- Cases: linked status file, linked `.project`, non-plain status file; linked synced folder, linked parent of one, linked `VERSION`; case
  rename through a linked folder (name outside unchanged); a **linked source root** still syncs, passing the unresolved path; the status file
  replacement leaves a hard-linked old status file's other name unchanged.
- Each new guard is removed once and a test fails.
- Existing assertions are kept; any change is listed with its reason.

### S2
- New tests fail first. A sweep replaces **each JSON file in a fixture, one at a time**, with invalid text holding a marker, runs the doctor
  in text and JSON, and requires the marker nowhere in the output and a failed or warned result for that file when the doctor reads it. The
  list comes from walking the fixture, not from the code. It must catch the known places.
- The linked-file case from the pitch prints nothing of the outside file.
- `T` and `bun test` on `workflow-doctor.test.mts` exit 0.
- `grep` finds the trust sentence and the new-tool upgrade command in the guides.

### Coordinator, after S2
- **The five reproductions plus the `VERSION` case**, rerun on temporary projects with release 2.64.0 and with the fixed tools: each happens
  on the release and not on the fix.
- A normal sync of a temporary project from the fixed source, preview then apply, gives the same files as release 2.64.0 does from the same
  source content.
- The documented new-tool upgrade command works from a disposable 2.64.0 project.
- `node ai-framework/hooks/scripts/pre-ship-verify.mts` exits 0, then `node ai-framework/scripts/opencode-service.mts free --json`.
- No build, typecheck, lint or i18n command exists. No AI-prompt scope.

## Blast radius

| Changed | Consumers | Handling |
|---|---|---|
| Sync refusals and output | installed-upgrade and runtime upgrade tests; tests pinning report-reset and linked-source-root behavior | full verifier; keep those assertions |
| Sync JSON gains a field | tests that compare JSON shape | additive; update only if a test fails and say why |
| Doctor messages | doctor tests that pin refusal and parse wording; setup validator runs the doctor | keep names and statuses; only detail text changes |
| Guides | doctor's documentation checks | doctor run |

From a search and the critique's consumer traces on 2026-11-28; no separate `/impact` run.

## Risks

| Risk | Scope | Spike? | Mitigation |
|---|---|---|---|
| A real project has a linked `.project` or synced source folder and sync now stops | S1 | No | Fixed message; release notes say so |
| Refusal comes after an earlier change | S1 | No | Checks run before the first change; tests compare the whole project tree |
| Another route in the same class turns up | S1, S2 | No | Record it in the follow-up; add it here only if the owner agrees |
| The reviewers' broad concerns read as covered | all | No | Claim list in the pitch; release notes repeat the non-claims |

Rules: `ai-framework/rules/security.md` §9 and checklist G, `testing.md`. `.project/rules/` holds no companion.

## Review

`/audit`: code, security and test coverage, none by the implementer's vendor. Security reruns the six cases. The cycle count follows the
big-batch cap of three; S0's earlier cycle is not counted against it.

## Living-spec deviations log

- At plan time: the linked `VERSION` case is added to problem 3 (same class, reproduced).
- Audit: owner raised the stop limits to 700 lines and 10 source or doc files for the must-fix in `skill-defaults.mts` and `skill-vendors.mts`.
- S1: 263 changed lines against an estimate of 170 to 250 (total stop limit not reached). A damaged status file keeps counting as a first sync.
