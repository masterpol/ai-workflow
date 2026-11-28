# Cross-pitch conflict check: greenfield-kickoff B2a

## Result

I found no must-fix or should-fix conflict. One file, `SETUP.md`, overlaps with the shaped, not yet bet, pitch 07 (`archify-local-library`). All other comparisons show no shared file in the recorded plans.

Paths under `pitches/`, `status.md`, `b2a-tracked.diff` and `b2a-new-files.txt` are relative to the review work folder. Other paths are the repository paths named in the diff, with new-side line numbers calculated from its hunk headers.

## Change set

- Tracked (8): `.claude/skills/setup/SKILL.md`, `.cursor/skills/setup/SKILL.md`, `README.md`, `SETUP.md`, `ai-framework/docs/setup.md`, `ai-framework/scripts/workflow-contracts.test.mts`, `ai-framework/templates/shipped-files.txt`, `ai-framework/workflow/relations.toon`.
- New (4): `.agents/skills/project-kickoff/SKILL.md`, `.claude/skills/project-kickoff/SKILL.md`, `.cursor/skills/project-kickoff/SKILL.md`, `.opencode/commands/project-kickoff.md` (`b2a-new-files.txt:1-4`).

The 42 added and removed lines in the two setup skill diffs are identical. I did not compare the full files.

## Findings

### F1. acknowledged: pure overlap on `SETUP.md` with pitch 07

- **Location:** `SETUP.md:215` (also hunks starting at lines 60, 87, 239, 339 and 412); `pitches/07-archify-local-library/pitch.md:25`.
- **Rule:** cross-pitch file ownership. Two pitches claim the same file, so they need a stated merge order. No coding rule is violated.
- **Ownership evidence:**
  - Pitch 07, line 20: "**Places**: `add-skill` install/update, `workflow-doctor`, project `.gitignore`, bundle `.gitignore` / setup docs."
  - Pitch 07, line 25: "Bundle `.gitignore` / `SETUP.md`: keep the canonical rules visible so fresh installs and manual setups inherit them."
  - B2a changes `SETUP.md:215` to "Copy missing scaffold files from `ai-framework/templates/project/` into `.project/`. Preserve existing files." The next item, line 216, is "**Merge the bundle's root `.gitignore` rules into the project root `.gitignore`.**"
- **Concrete failure scenario:** pitch 07 is built from a `SETUP.md` without B2a, most likely editing the `.gitignore` item in Step 3. Its edit then touches text next to B2a's changed line. If a conflict is resolved by taking pitch 07's side, "Preserve existing files" or "Seed an empty backlog if absent" (line 217) could be lost, and setup could again be read as allowing an overwrite of existing project files. This is a projection: pitch 07 has no plan or diff in the supplied records, and its bet boxes are unchecked (`pitches/07-archify-local-library/pitch.md:57-59`).
- **Action:** no B2a patch. Land B2a first. Pitch 07 then starts from the new `SETUP.md` and names `SETUP.md` in its plan.
- **"Setup docs":** line 20 could also cover `ai-framework/docs/setup.md`, which B2a changes. Line 25 names only `SETUP.md`, so I treat the second file as possible overlap, not proven.

### F2. acknowledged: adjacent overlap between kickoff recovery and installed skill packages (pitch 07)

- **Location:** `.claude/skills/setup/SKILL.md:35`; `pitches/07-archify-local-library/pitch.md:23`.
- **Rule:** none violated. This is a shared behavior boundary, not a shared edit.
- **Text:** B2a's recovery inventory uses `shipped-files.txt`, `ai-framework/templates/project/`, the install guide and the kickoff destinations to recognize workflow artifacts. It says "Keep checking unexpected entries inside workflow directories" and "Unknown entries or areas that cannot be safely inventoried leave absence of code unconfirmed." Pitch 07 handles packages under `.project/skills/packages/` and per-skill wrapper folders such as `.claude/skills/archify/`.
- **Possible scenario (unverified):** a project has an installed package with script files when a kickoff publication is only partly written. The listed recognition sources do not name the skill registry. An agent could then treat those files as unrecognized and not offer recovery. This would fail toward no recovery offer rather than toward a write. I did not check whether the install guide already identifies these paths, because I had only its diff.
- **Action:** pitch 07's shaping or plan should check this. It does not block B2a on cross-pitch grounds.

## Classification by pitch

| Pitch | State in the records | Class | Evidence |
|---|---|---|---|
| 07-archify-local-library | shaped, no bet (`status.md:11`) | **Pure overlap** (`SETUP.md`), plus F2 | Pitch lines 20, 23, 25. Its `add-skill`, `workflow-doctor` and `.gitignore` edits touch no file in the B2a change set. |
| 06-workflow-v3-rollout | shaped, no bet (`status.md:10`) | **Adjacent** (release order), no recorded source edit in this repository | Pitch line 21 places the work in each project's `ai-framework/`, `.project/` and `ai-workflow.toon`. Line 24 runs `bundle-sync`. B2a adds four shipped files and changes setup text that a later sync could carry. |
| 05-workspace-recovery | draft (`status.md:9`) | **Disjoint** | Pitch lines 13-22 name `legacy-upgrade.mts`, `pitch-archive.mts`, `ledger-schema.mts` and `done-work.md`. None is in the change set. |
| 03-knowledge-distill (not active) | passed and parked (`status.md:25`) | **Disjoint** on named files | `pitches/03-knowledge-distill/plan.md:9` names `knowledge-load.mts`, its test and `selective-knowledge.md`. The re-shape (`pitch.md:122-123`) names the cooldown skill, its mirror and phase doc. The older breadboard (`pitch.md:38`) proposes a `distill` skill and adapters. If revived, that might also need `shipped-files.txt` and `relations.toon`, but this is my inference and no record says so. `hill.md:7` shows R1 not started. |
| fix-graph-query-hides-knowledge (not in the active table) | only a bug-fix log supplied | **Disjoint** | `log.md:26` limits it to `ai-framework/scripts/graphify.mts` and its test. B2a changes neither. `SETUP.md:342` only adds a command that runs the script. |

## Merge order

1. **B2a (pitch 04) first.** It is recorded as built (`status.md:8`), while 05, 06 and 07 have no recorded build. It still needs this audit to finish, and it is recorded as uncommitted.
2. **Pitch 07 after B2a**, starting from B2a's `SETUP.md`. This follows the implementation order too (`status.md:13`, lower numbers first). Pitch 07 also "builds on the v2.62.0 doctor (merge pending)" (`status.md:11`), and `status.md:29` records draft PR #18 as not merged. That is a separate prerequisite for pitch 07. I did not check the current state of the PR or branch ancestry.
3. **Pitch 06:** if the rollout should include project kickoff, pin a release that contains B2a. `status.md:20` says it "follows the next version". Its records do not require B2a.
4. **Pitch 05 and parked 03:** the supplied records give no file-based ordering with B2a. The numeric order still places 05 after 04.

B2b is the later part of pitch 04 (`status.md:8`). I treated it as the same pitch, not as cross-pitch contention. No B2b plan was supplied.

## Method and what did not work

- Commands, run in the work folder: `grep -n '^diff --git' b2a-tracked.diff`; `cat` or `cat -n` on the supplied pitch records, `status.md` and the new-file list; and a `grep -rnE` over `pitches status.md` for `workflow-contracts|shipped-files|relations\.toon|project-kickoff|skills/setup|ai-framework/docs/setup|README`.
- That last search returned one line, `pitches/03-knowledge-distill/plan.md:30`, which mentions the project README for stack-specific rules. It claims no edit to the root `README.md`. The search did not find `SETUP.md` because the pattern omitted it. A broader search that included `SETUP\.md` found pitch 07 line 25.
- A short isolated Python script (`python3 -I`) calculated the new-side line numbers and compared the two setup skill diffs.
- The first full read of the diff was too large to display inline, so I read the relevant parts again in smaller ranges. I did not display the Cursor hunks separately. The script comparison covers their changed lines.

## Limits and unverified items

- The change set is only what the diff and new-file list name. They contain no `.project/` records or `graphify-out/` files, so I did not assess overlap on those. `status.md` is also an input here, and I cannot tell from these inputs whether it is part of the change.
- I did not receive the contents of the four new files. Their comparison is by path only.
- Only pitch files present in the work folder were compared. Pitches 05, 06 and 07 have no plan there. Pitch 06 refers to `consolidation-carry.md` and `readiness.md`, which were not supplied, so edits recorded only in those files are unverified.
- I ran no tests and no `opencode` command.
