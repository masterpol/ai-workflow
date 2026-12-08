# Deviations: 07-archify-local-library

## Plan

- File count 6 against the small-batch cap of 5 (shared helper in `skill-vendors.mts`); logged at /plan.

## S1 (2026-12-08, Orca worker `ctx_81c3ad26c296`, run `run_1622bd8e4e50`)

- **Added `--expect-gitignore <hash>`** to `add-skill`. Preview returns `gitignoreHash` (`absent` when there is no file); apply
  with the flag refuses if `.gitignore` changed since the preview. Without the flag, the transaction's own expected-hash check
  still refuses an edit made during apply. Reason: preview and apply are separate CLI runs, so the plan's "changed between
  preview and apply" case needs the preview's hash. S3 documents the flag.
- `skillIgnoreRules` always returns `.project/skills/packages/`, even for a registry with no project-scope skills. S2's doctor
  check must decide "no installed project skills → pass" before asking for rules.
- Ignore-line matching: comment, negation and glob lines are skipped (treated as not covering); a parent directory line
  covers its children, as planned.
- Tests: 50 → 57 in `add-skill.test.mts` and `skill-vendors.test.mts`, all passing on the coordinator's rerun.

## S3 (2026-12-08, coordinator, written while S2 ran)

- **Two more files:** `.claude/skills/add-skill/SKILL.md` and its byte copy `.cursor/skills/add-skill/SKILL.md` (steps 5–6:
  show the `.gitignore` rules at preview and pass `--expect-gitignore` on apply). Without this, the playbook never uses the
  S1 guard. File count is now 8 code and doc files against the small-batch cap of 5; LOC stays far under budget.

## S2 (2026-12-08, Orca worker `ctx_bf027c2abbde`)

- Fix text names `add-skill.mts update <id> --scope project --apply`, because `add-skill` refuses a command without `--scope`.
- A symlinked or non-file `.gitignore` with installed project skills records `fail` (not only a missing rule).
- "Global-only skills → pass" is tested as an empty project registry plus `global.json`: a global-scope entry inside the
  project registry is invalid, so the planned fixture could not exist.
- Doctor test file: 134/134 on the coordinator's rerun.

## S3 whole-suite run (2026-12-08)

- **installed-upgrade test failed** with the new check: its fixture installs a skill with the old (b26b45b) `add-skill`, which
  wrote no ignore rules, so after the upgrade the doctor reported the three wrapper rules missing. This is the intended effect on
  real projects (the `../LAH` case). The test now runs the upgraded `add-skill update` (preview, then `--apply` with
  `--expect-gitignore`) before the doctor, and asserts the three rules. 10th changed file; noted in the 2.66.0 entry.
- **"the shipped manifest matches Git" fails** only because of 09a's five uncommitted MCP files (`git ls-files --others` lists
  them, `shipped-files.txt` does not; 09a S5 adds them). Pitch 07 adds no new files. Passes once 09a's files are committed with
  their manifest lines, or when 07 is committed without them.
