# Code review: greenfield-kickoff B2a

## Scope

Reviewed the changed files as they stand in the review folder:

- `.claude/skills/project-kickoff/SKILL.md` and its `.cursor`, `.agents`, `.opencode` adapters
- `.claude/skills/setup/SKILL.md` and its `.cursor` copy
- `SETUP.md`, `ai-framework/docs/setup.md`, `README.md`
- `ai-framework/workflow/relations.toon`
- `ai-framework/templates/shipped-files.txt`
- `ai-framework/scripts/workflow-contracts.test.mts`
- Cross-checked against `contract/expected.md` and the unchanged scripts present in the review folder (`project-state.mts`, `setup-validator.mts`, `pre-ship-verify.mts`).

The review folder is a partial copy: many unchanged source files (phase docs, most agents, `harnesses.md`, the full runtime tree, `project-state.test.mts`, `graphify-relations.mts`, etc.) are absent. Because of that, running the full `workflow-contracts.test.mts` suite fails with `ENOENT` for unrelated unchanged files. The kickoff-specific contract tests run far enough to judge.

## Findings

### must-fix — publication write order contradicts the contract and the contract test

- **File:** `.claude/skills/project-kickoff/SKILL.md:115`
- **Also in:** `.cursor/skills/project-kickoff/SKILL.md:115` (byte-identical Cursor copy)
- **Rule violated:** contract/expected.md lines 173–180 (publication order: `definition.md` first, whole; then derived files; then `first-version`); also `ai-framework/scripts/workflow-contracts.test.mts:346`.
- **Failure scenario:** The skill currently says:
  > "On approval, write the derived files, then `definition.md`, whole, then `first-version` if applicable."
  This is the opposite of the contracted order. The contract requires the definition to be written first so it exists as the source of truth before any derived file is created; otherwise a crash after derived files but before `definition.md` leaves derived files with no matching definition for recovery. The docs agree with the contract: `ai-framework/docs/setup.md:51` says kickoff "writes `.project/context/definition.md`, derives context docs…"
- **Evidence:**
  ```sh
  node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern="kickoff: write in order" ai-framework/scripts/workflow-contracts.test.mts
  ```
  fails with:
  > AssertionError: The input did not match the regular expression `/write `definition\.md` first, whole[^.]*then the derived files[^.]*then `first-version`/i`.

  The actual input contains: `write the derived files, then \`definition.md\`, whole, then \`first-version\``.
- **Fix:** Change `.claude/skills/project-kickoff/SKILL.md:115` to:
  > "On approval, write `definition.md`, whole, then the derived files, then `first-version` if applicable."
  Then regenerate the Cursor copy so it stays byte-identical.

## What was verified and passed

- Kickoff skill line count: 156 lines, under the 300-line ceiling.
- Section order matches the contract and the test: Start and route check → Interview → Labels → Secrets → Definition format → Gate → Publication and recovery → Hand-over.
- Required answers, labels, secrets rules, gate wording, recovery conditions, README-only-when-missing rule, open-technology hand-over, and `checks.toon` format all match the contract and pass their respective `kickoff:` contract tests.
- Setup skill routes `empty` and "New project" to `/project-kickoff`, removes all "not available yet" wording, places recovery before the ordinary menus, and skips Step 5 on the kickoff branch.
- Cursor copies of `project-kickoff/SKILL.md` and `setup/SKILL.md` are byte-identical to the canonical files.
- `relations.toon` and `shipped-files.txt` include the new skill/adapters.
- `pre-ship-verify.mts` agrees with the `checks.toon` format described in the skill (`schemaVersion: 1`, `name`/`argv`/`required`/`timeoutMs`, `diff-sanity` reserved, timeout range 1,000–3,600,000).
- `setup-validator.mts` checks for bare `<...>` placeholders in prose, matching the skill's "replace every placeholder" rule.

## Unverified due to partial review folder

- Full `workflow-contracts.test.mts` pass/fail (many `ENOENT` failures for absent unchanged files).
- `project-state.test.mts` with `UPDATE_SHIPPED_FILES=1` (`project-state.test.mts` is not in the review folder).
- `graphify-relations.mts --check`, `workflow-doctor.mts`, `setup-validator.mts` end-to-end, `pre-ship-verify.mts`, and the coordinator route-replay/validator-check exits.

These are marked unverified because the required unchanged files or the full installed scaffold are not present in the review tree.
