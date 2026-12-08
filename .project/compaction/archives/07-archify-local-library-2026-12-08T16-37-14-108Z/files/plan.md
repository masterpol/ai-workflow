# Plan: 07-archify-local-library

**Pitch**: pitch.md  •  **Appetite**: small-batch  •  **Hill**: hill.md  •  **Planned**: 2026-12-07

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | `add-skill` writes the ignore rules | `ai-framework/scripts/skill-vendors.mts` (helper), `ai-framework/scripts/add-skill.mts`, `ai-framework/scripts/add-skill.test.mts` | ~170 | — | — | yes: self-contained files, clear test exit; Orca worker | standard |
| S2 | Doctor check `.gitignore (skill packages)` | `ai-framework/scripts/workflow-doctor.mts`, `ai-framework/scripts/workflow-doctor.test.mts` | ~130 | S1 (shared helper) | — | yes: disjoint from S1's files once the helper exists; Orca worker | standard |
| S3 | Docs and release | `ai-framework/integrations/skills.md`, `CHANGELOG.md`, `VERSION` | ~30 | S1, S2 | — | no: coordinator runs the release commands and whole-suite checks | — |

Code and doc files: 6 (5 code plus `skills.md`), one over the small-batch cap of 5. The shared helper lives in
`skill-vendors.mts`, which the doctor already imports, so the two scripts cannot drift apart. `CHANGELOG.md` and
`VERSION` are release records written by `changelog.mts`. Logged as a planned deviation; total stays well under 500 LOC.

## Design

- **Helper** `skillIgnoreRules(entries)` in `skill-vendors.mts` returns the literal rules for project-scope skills: always
  `.project/skills/packages/`, plus each enabled or disabled skill's wrapper directory taken from its recorded adapter paths
  (for example `.claude/skills/archify/`). Global-scope skills return nothing (their files live outside the project).
- **add-skill**: on every project-scope write (`install`, `update`, `enable`, `disable`), the missing rules join the same
  transaction as one append-only `.gitignore` operation, with the current file hash as its expected value. Existing lines are
  never removed or reordered. A missing `.gitignore` is created. The preview lists the rules it would add. `remove` leaves the
  rules in place: an ignore rule for a path that no longer exists is harmless, and removing it could expose a leftover file.
  `.gitignore` never becomes an owned file in the registry entry.
- **Doctor**: a new check `.gitignore (skill packages)`, next to the eval-data check. No registry or no project-scope skills →
  `pass` ("no installed skills"). Registry present → `fail` naming each missing rule and the fix (`add-skill update <id> --apply`,
  or add the line by hand). Offline: reads files only, never runs Git or `add-skill`.

## Exit criteria per scope (machine-checkable, ≥1 per scope)

### S1 — `add-skill` writes the ignore rules
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/add-skill.test.mts ai-framework/scripts/skill-vendors.test.mts` exit 0.
- New tests, each asserting file content after `--apply`:
  - install into a project with no `.gitignore` creates one with `.project/skills/packages/` and every wrapper directory;
  - install into a `.gitignore` that already holds unrelated lines and one of the rules keeps every existing line in order and
    appends only the missing rules (byte-compare the prefix);
  - a second install or update adds no duplicate lines;
  - preview (no `--apply`) leaves `.gitignore` unchanged and reports the rules;
  - global scope does not touch the project `.gitignore`;
  - `remove` leaves the rules;
  - a `.gitignore` changed between preview and apply is refused by the transaction's expected-hash check, not overwritten;
  - a symlinked `.gitignore` is refused (security §9 guarded write), never followed.
- `grep -c "\.gitignore" ai-framework/scripts/add-skill.mts` ≥ 1.

### S2 — Doctor check
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workflow-doctor.test.mts` exit 0.
- New tests: no registry → `pass`; registry with Archify and full rules → `pass`; missing packages rule → `fail` naming it;
  missing one wrapper rule → `fail` naming that path only; global-only skills → `pass`; no `.gitignore` with installed
  skills → `fail`.
- `node ai-framework/scripts/workflow-doctor.mts` in this checkout still reports no new `fail` (this repo's `.gitignore`
  already ignores Archify and caveman).

### S3 — Docs and release
- `ai-framework/integrations/skills.md` states that project-scope installs append the ignore rules and the doctor checks
  them: `grep -n "\.gitignore" ai-framework/integrations/skills.md` returns at least one line.
- `node ai-framework/scripts/changelog.mts` records a minor version; `VERSION` changed.
- Whole suite: `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/*.test.mts` exit 0.
- `node ai-framework/scripts/setup-validator.mts` exit 0; `node ai-framework/scripts/graphify.mts --check` and
  `node ai-framework/scripts/graphify-relations.mts --check` exit 0 (rebuild the graph first if a doc edit makes it stale).

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| Rule format that works for both Git and the doctor's parser | S1, S2 | no | Write literal directory rules (`path/`), and have the doctor compare normalised lines (trim, ignore comments and blank lines, accept with or without leading `/`). A broader hand-written rule (for example `.project/skills/`) is accepted when it is a parent directory rule of the required path; anything cleverer (globs, negations) is reported as missing, with the exact line to add. |
| Failing the doctor for wrapper paths of skills not installed in this checkout | S2 | no | Resolved in this plan: wrapper rules are required only for skills the registry lists at project scope. |
| `.gitignore` written outside the registry's transaction could leave a half state | S1 | no | One operation in the same `transact` call, with expected hash; recovery covers it like any other operation. |
| Tracked files stay tracked after the rule is added (the `../LAH` case) | S1, S2 | no | No-go for cleanup. The doctor's fail text and `skills.md` say to run `git rm -r --cached <path>` by hand. |
| 09a S4 also adds a doctor check | S2 | no | 09a waits for this pitch to ship (owner decision 2026-12-07), so there is no parallel edit. |

## Parallel dispatch plan

- Sequential: S1 → S2 → S3. S2 imports the S1 helper, and S3 documents both.
- Orca is `ready` (coordinator claude; workers codex, claude, opencode). S1 and S2 can each go to one worker on a `standard`
  model; the coordinator collects, reruns the exit commands itself, and releases the worker. S3 stays with the coordinator.

## Living-spec deviations log

(Empty at /plan time. /build appends as plan diverges from reality.)
