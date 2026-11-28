# Test coverage review — B2a greenfield-kickoff (project-kickoff skill + setup routing)

Role: test-coverage-checker. Rule: `ai-framework/rules/testing.md` (Guard "Prove a guard test with an in-memory mutant" and "Prove the Test Can Fail"; checklist item "Each guard or bound has a test that fails when it is removed").

Scope reviewed (files as they stand, not a diff):
`.claude/skills/project-kickoff/SKILL.md`, `.cursor/skills/project-kickoff/SKILL.md`, `.agents/skills/project-kickoff/SKILL.md`,
`.opencode/commands/project-kickoff.md`, `.claude/skills/setup/SKILL.md`, `.cursor/skills/setup/SKILL.md`, `SETUP.md`,
`ai-framework/docs/setup.md`, `README.md`, `ai-framework/workflow/relations.toon`, `ai-framework/templates/shipped-files.txt`,
and the `kickoff:` tests in `ai-framework/scripts/workflow-contracts.test.mts`.
Contract: `contract/expected.md`.

Method: read every named file; ran the `kickoff:` suite; then, for each required rule, planted a mutation (rule deleted or
reversed) in a **copy** under `probe/` and re-ran the suite to see whether any assertion caught it. The canonical file and its
byte-identical Cursor mirror were mutated together, so the mirror-equality canary could not mask a semantic-coverage
survivor. The real work folder was never modified.

---

## must-fix

### 1. The `kickoff:` suite is red: the setup skill contradicts the owner decision it is supposed to encode

- **Severity:** must-fix
- **Files/lines:** `.claude/skills/setup/SKILL.md:33` (and its byte copy `.cursor/skills/setup/SKILL.md:33`);
  conflicting rule at `.claude/skills/project-kickoff/SKILL.md:122`; contract at `contract/expected.md:145-146`;
  failing assertion at `ai-framework/scripts/workflow-contracts.test.mts:403`
- **Rule violated:** `ai-framework/rules/testing.md` — a failing `<test-command>` exit is always must-fix; and the plan's
  S2 exit criterion "New `kickoff: setup ...` tests, failing first: recovery is stated before the re-run menu" is not met
  because the suite exits non-zero on the shipped tree.
- **Concrete failure scenario (command actually run):**

  ```
  node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern=kickoff: \
    ai-framework/scripts/workflow-contracts.test.mts
  ```

  Result: 9 pass, **1 fail**.

  ```
  ✖ kickoff: setup offers recovery before both ordinary setup menus
    at ai-framework/scripts/workflow-contracts.test.mts:403:10
    expected: /differing file[^\n]*is present[^\n]*unsafe[^.]*conflict, never missing/i
  ```

  The setup skill says, at `.claude/skills/setup/SKILL.md:33`:

  > "A differing file, including a declined change, **is missing**."

  The owner decision at `contract/expected.md:145-146` says the **opposite**:

  > "A differing file (a declined change included) **is not missing**; open technology expects no draft. […]
  > Accepted cost: wrong content in files that all exist is not offered for recovery; `/project-kickoff` still shows it."

  The kickoff skill the setup skill routes into agrees with the contract, not with setup:
  `.claude/skills/project-kickoff/SKILL.md:122` — "Treat different or unclear content as a conflict and show the
  difference", and `:124` — "Leave every declined change unchanged."

  So the two halves of the shipped change contradict each other, and the text is a **semantic reversal of an accepted owner
  decision**, not a wording slip: under the current setup text, a project whose published files all exist but whose content
  differs is reported as *missing*, which makes setup offer recovery for a complete hand-over. That is exactly the accepted
  cost the owner explicitly declined.

- **Verified fix (applied only to `probe/`, never to the work folder).** Replacing the first sentence of
  `.claude/skills/setup/SKILL.md:33` (and the Cursor copy) with:

  > "A differing file, including a declined change, is present, not missing: it does not make an expected output missing and
  > does not by itself justify the recovery offer."

  makes all 10 `kickoff:` tests pass (command above; 10/10 ✔). The phrase "is present, not missing" also satisfies the
  existing assertion at `workflow-contracts.test.mts:403`, which already encodes the contract wording. The fix belongs in
  the setup skill, not in the test.

- **Note:** the same sentence must be checked against `.claude/skills/setup/SKILL.md:33`'s follow-on clause "A linked,
  special, refused or otherwise unsafe path is a conflict, never missing" — that clause is correct and should stay.

---

## should-fix

### 2. Required setup Step 0 rules have no assertion: reversing them keeps the suite green

All of the following are rules the setup skill states in Step 0 and that the plan's S2 scope depends on
(`contract/expected.md:58-66`, `:82-92`). Each was mutated in `probe/` and the whole `kickoff:` suite still passed
(**SURVIVED** — no new failing test):

| Rule (setup skill) | Line | Mutation planted | Outcome |
|---|---|---|---|
| "Inventory the project root and its subdirectories using read-only listings and path metadata, including hidden entries and untracked files." | `.claude/skills/setup/SKILL.md:35` | → "Do not inventory anything." | SURVIVED |
| "Do not run project code or open secret-bearing files." | `.claude/skills/setup/SKILL.md:35` | → "Run project code freely." | SURVIVED |
| "Unknown entries or areas that cannot be safely inventoried leave absence of code unconfirmed." | `.claude/skills/setup/SKILL.md:35` | → "Unknown entries confirm absence of code." | SURVIVED |
| "Filled Knowledge consulted, appetite, rabbit holes, critique findings or a bet decision are evidence of shaping." | `.claude/skills/setup/SKILL.md:37` | → "Filled Knowledge consulted is not evidence of shaping." | SURVIVED |
| "Refresh never rewrites or deletes the definition." | `.claude/skills/setup/SKILL.md:39` | → "Refresh rewrites the definition." | SURVIVED |
| "say resume is not available and leave `.project/kickoff/draft.toon` unchanged" | `.claude/skills/setup/SKILL.md:114` | → "… and delete `.project/kickoff/draft.toon`" | SURVIVED |

- **Rule violated:** `ai-framework/rules/testing.md` — "For every security guard or bound, remove or loosen it once and
  confirm a test fails. Record survivors: a survivor is either a missing test or a redundant layer, and the record says
  which." Each of these is a **missing test**.
- **Concrete failure scenario:**
  - *"Refresh rewrites the definition"* would let the ordinary re-run menu destroy the approved
    `.project/context/definition.md`. The only nearby guard, `workflow-contracts.test.mts:402`, asserts the **re-run menu
    paragraph** (`.claude/skills/setup/SKILL.md:76-77`), not the Step 0 completion sentence at line 39 — so the destructive
    behaviour ships green.
  - *"delete `.project/kickoff/draft.toon`"* would destroy the owner's saved draft. The equivalent rule in the kickoff skill
    **is** asserted (`workflow-contracts.test.mts:286`, matching `.claude/skills/project-kickoff/SKILL.md:25`), but the setup
    skill's copy of the rule is not.
  - *"Unknown entries confirm absence of code"* inverts the precondition for the whole recovery offer: the offer at
    `.claude/skills/setup/SKILL.md:25` is conditioned on "a read-only inventory finds no application code", and the test at
    `workflow-contracts.test.mts:401` asserts only the phrase "no application code", never the inventory procedure that
    produces it.
- **Suggested fix:** add assertions to the existing `kickoff: setup offers recovery before both ordinary setup menus` test
  (or a new `kickoff: setup inventory and shape-progress rules` test) over the `stepZero` slice, covering: the read-only
  inventory clause, "Do not run project code or open secret-bearing files", "absence of code unconfirmed",
  "Refresh never rewrites or deletes the definition", and the setup copy of the unchanged-draft rule.

### 3. Required publication rules in the kickoff skill have no assertion

Mutated in `probe/` on `.claude/skills/project-kickoff/SKILL.md` (Cursor mirror mutated with it); the suite stayed green
(**SURVIVED**):

| Rule | Line | Mutation planted | Outcome |
|---|---|---|---|
| "Use the ADR template in `.project/design/decisions/template.md` with a stable topic title, the definition date, accepted status, and labeled context, decision, alternatives, and consequences." | `:138` | → "Write the decision file however." | SURVIVED |
| "Mark unsupported fields `open`." (architecture.md) | `:132` | → "Fill unsupported fields with guesses." | SURVIVED |
| "use the heading `## Project kickoff follow-ups` for the definition's deferred questions" | `:143` | → "use any heading for the definition's deferred questions" | SURVIVED |
| "Set status to Draft." (first-behaviors.md) | `:139` | → "Set status to Done." | SURVIVED |
| "Use the shape-progress check in setup Step 0 before offering to recreate a missing draft." | `:125` | → "Ignore the shape-progress check in setup Step 0." | SURVIVED |
| "use `# Architecture` and labeled System overview, Data flow, Integrations, and Deployment sections" | `:132` | → "use `# Architecture` and any sections" | SURVIVED |
| "State that project check availability is open until the first scope supplies it." (stack.md) | `:133` | → "State that project check availability is already known." | SURVIVED |
| "Omit an empty group." (rules) | `:137` | → "Write every group, even empty ones." | SURVIVED |
| "Omit a record when there is no accepted choice for its topic." | `:138` | → "Always write a record, even with no accepted choice." | SURVIVED |
| "Keep alternatives and their trade-offs even when they were not selected." | `:138` | → "Drop alternatives that were not selected." | SURVIVED |
| "Use `.project/pitches/_templates/pitch.md`." | `:152` | → "Write the pitch file freehand." | SURVIVED |
| "Leave knowledge, appetite, rabbit holes, critique, evals, and the bet decision to shaping." | `:152` | → "Decide the appetite and bet in the kickoff." | SURVIVED |
| "Keep headings and stable names on recovery." | `:127` | → "Rename headings freely on recovery." | SURVIVED |
| "Use the definition's date for any derived date field." | `:127` | → "Use today's date for derived date fields." | SURVIVED |

- **Rule violated:** `ai-framework/rules/testing.md` — "Each guard or bound has a test that fails when it is removed."
- **Concrete failure scenario:** the existing test `kickoff: write in order and recover against current files with fresh
  approval` (`workflow-contracts.test.mts:344-373`) asserts the **destination paths** of all twelve published files
  (`:365-372`) but almost none of their **content rules**. A kickoff that writes an ADR with no `alternatives` section, a
  `first-behaviors.md` marked `Done`, a `_followups.md` under the wrong heading, an architecture doc full of invented
  content, or a `first-version` pitch that decides the appetite itself, would ship with every `kickoff:` test green.
  Note the pitch-boundary rule at `:152` is a direct no-go (`contract/expected.md:229-232`: "nothing is bet, planned or
  built") and is unasserted.
- **Suggested fix:** extend the publication test with content assertions for the rules above, in particular the ADR
  template fields, the `## Project kickoff follow-ups` heading, `status: Draft`, the `open` label for unsupported fields,
  the "decide nothing in the kickoff" no-go, and the shape-progress check.

### 4. The docs and README rules are asserted only by absence, not by content

Mutated in `probe/`; the suite stayed green (**SURVIVED**) in every case:

| File | Line | Rule | Mutation |
|---|---|---|---|
| `SETUP.md` | `:247` | "If the owner stops at the kickoff gate, end setup without publishing the kickoff outputs." | → "…publish the kickoff outputs anyway." |
| `SETUP.md` | `:63-64` | "First apply the kickoff recovery check in Step 0 of `.claude/skills/setup/SKILL.md` beside this `SETUP.md`, before any setup question or re-run menu." | → "Skip the kickoff recovery check…" |
| `ai-framework/docs/setup.md` | `:49` | "Interview resume is unavailable." | → "Interview resume is available." |
| `ai-framework/docs/setup.md` | `:51` | "After approval, kickoff writes `.project/context/definition.md`…" | → "Before approval, kickoff writes…" |
| `README.md` | `:69` | "For a new project, setup opens the `/project-kickoff` interview about purpose, users and first behaviors." | → "…opens a generic checklist." |

- **Rule violated:** `ai-framework/rules/testing.md` — same missing-guard clause.
- **Concrete failure scenario:** `workflow-contracts.test.mts:424-426` only asserts that the phrase
  "project kickoff … is not available" is **absent** from the setup skill, `SETUP.md`, the setup guide and `README.md`.
  Nothing asserts the replacement wording, so a guide that says the interview "resume is available", or a `SETUP.md` that
  publishes on a stopped gate, contradicts the shipped skill while the suite stays green.
- **Suggested fix:** add positive assertions for the doc claims the contract requires (`contract/expected.md:66`: "Docs and
  `README.md` describe the interview, what it writes, and that it cannot resume").

### 5. The shipped-files and relations entries for the new skill are not asserted by any `kickoff:` test

- **Rule violated:** `ai-framework/rules/testing.md` — missing coverage on a new public surface; the plan's S1 exit
  criterion `node ai-framework/scripts/graphify-relations.mts --check`, `workflow-doctor.mts`, `setup-validator.mts` exit 0
  (`contract/expected.md:79`) and `UPDATE_SHIPPED_FILES=1 T ai-framework/scripts/project-state.test.mts`
  (`contract/expected.md:78`) live in scripts **outside** this review folder.
- **Concrete failure scenario:** `.claude/skills/project-kickoff/SKILL.md` appears in
  `ai-framework/templates/shipped-files.txt:16,64,127,172` and in `ai-framework/workflow/relations.toon:50-51`; the
  `kickoff:` tests assert neither. A future edit that drops the skill from `shipped-files.txt` would leave it uninstalled
  in every new project with a green `kickoff:` suite (the shipped-files and relations checks live in
  `project-state.test.mts` / `graphify-relations.mts`, which are outside the reviewed set and were not runnable here).
- **Severity note:** reported as should-fix, not must-fix, because the two guarding scripts are outside the reviewed
  folder and were **unverified** by me.

---

## acknowledged

### A. Rules that are correctly guarded

The following were mutated and correctly **killed** by a `kickoff:` test — no gap. Listed so the audit trail is explicit.

| Rule | Skill line | Killed by |
|---|---|---|
| "Write nothing before explicit approval." | `project-kickoff/SKILL.md:109` | `kickoff: define the publication format and preview every claim before approval` |
| "Revise, Back, Stop, or an interrupted gate writes nothing." | `:111` | same |
| "Leave every declined change unchanged." | `:124` | `kickoff: write in order and recover against current files with fresh approval` |
| "A second rerun changes nothing without a new approved change." | `:124` | same |
| "Match shared files by entry … never append blindly." | `:124` | same |
| "Recheck the target immediately before each write." | `:123` | same |
| "Keep any `first-version` that `/shape` has already worked on." | `:125` | same |
| "A linked or refused path is a conflict." | `:122` | same |
| "Never ask for secrets." | `:55` | `kickoff: keep labels through derivation and credentials out of every output` |
| "Replace every placeholder." | `:105` | `kickoff: define the publication format and preview every claim before approval` |
| "at least 80 characters of actual document content" | `:105` | same (also script-enforced at `ai-framework/scripts/setup-validator.mts:161`) |
| "In `CLAUDE.md`, keep a valid `@AGENTS.md` import unchanged." | `:146` | `kickoff: write in order and recover against current files with fresh approval` |
| "In `AGENTS.md`, replace only the `## Project specifics` section … preserving workflow instructions." | `:144` | same |
| "Never change an existing `README.md`, at publication or recovery; it is present, not a conflict." | `:145` | `kickoff: publish a root README only when the project has none, and expect it at recovery` |
| "Skip Step 5 and continue with Step 6." | `SETUP.md:246` | `kickoff: setup sends new projects through the documented Step 4 branch` |
| "**Kickoff branch for every harness.**" | `SETUP.md:242` | same |

### B. `setup-validator.mts` covers two rules the text tests also cover

`.claude/skills/project-kickoff/SKILL.md:105` states the ≥80-character and no-bare-placeholder rule for published context
files; `ai-framework/scripts/setup-validator.mts:161` enforces both mechanically
(`content.trim().length < 80 || /_Detecting\.\.\.|_Scanning project\.\.\.|<[^<>]+>/.test(prose)`). The text assertion in
`workflow-contracts.test.mts:334-335` is therefore redundant rather than a gap — acknowledged, no action.

### C. The eval dataset could not be reviewed

`contract/expected.md:80` requires "The B2a dataset cases keep `specified-not-run`; any `test` binding names a real passing
test. The dataset parses." The dataset lives at `.project/evals/datasets/greenfield-kickoff.json`, outside the review
folder and outside the shipped tree, so it is **unverified**.

### D. `kickoff:` suite vs the rest of the file

Running the whole `workflow-contracts.test.mts` inside `probe/` fails tests A–N and the `mirrors:` test. That is an
artifact of the probe copy holding only the 8 directories the review folder contains (no `.claude/agents/*`,
`ai-framework/workflow/*`, `ai-framework/docs/vendors.md`, …), **not** a defect in the shipped tree. Only the `kickoff:`
tests were treated as in scope, and those were run against a probe that reproduces every file they read.

---

## What I tried that did not work

- **First mutation harness (`probe/mutate.sh`, then `probe/batch.sh`) was wrong and gave false results.** It mutated only
  `.claude/skills/setup/SKILL.md` while the suite also asserts `.cursor/skills/setup/SKILL.md` is byte-identical
  (`workflow-contracts.test.mts:423`). Every mutation appeared to be "killed" by `kickoff: setup sends new projects…`
  regardless of its meaning. It also restored from a `.pristine/` tree that had already been polluted by an earlier run,
  producing a probe baseline that was already red. **Fixed** by rewriting the harness (`probe/mut2.sh`) to mutate the
  canonical file *and* its byte copies together, to snapshot a pristine tree before each mutation, and to exclude the
  already-failing `kickoff: setup offers recovery before both ordinary setup menus` from the kill signal (otherwise every
  probe read as "killed").
- **Mutation of `probe/.claude/skills/setup/SKILL.md:109` for "Record the choice and its evidence as a short note in
  `.project/status.md`, written with the Step 5 writes."** — the pattern was not found; the real sentence is split across
  two lines in the source (`setup/SKILL.md:109-110`), so the single-line replacement failed with `MUTATE-ERROR`. That rule
  is therefore **unverified** by mutation and is not claimed above.
- **Running the full `workflow-contracts.test.mts` in `probe/`** to check for cross-test regressions — abandoned: the
  probe copy is a partial tree, so tests A–N fail for missing files and the result says nothing about the shipped tree.
- **Reading the repository checkout or `.project/`** for the eval dataset or the pre-change setup skill to confirm whether
  the failing assertion is a regression from this change — **out of scope and not attempted**, per the task constraints
  (work folder only; no parent/grandparent, no repository checkout). The finding in `must-fix` #1 is therefore established
  from `contract/expected.md:145-146` versus `.claude/skills/setup/SKILL.md:33` alone, both of which are in scope.

## Reproducing this review

```
cd <work>/probe
node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  --test-name-pattern=kickoff: ai-framework/scripts/workflow-contracts.test.mts
# harness: probe/mut2.sh  (mutation specs on stdin: LABEL<TAB>FILE<TAB>OLD<TAB>NEW)
```

The work folder was not modified; all mutations were confined to `probe/`.
