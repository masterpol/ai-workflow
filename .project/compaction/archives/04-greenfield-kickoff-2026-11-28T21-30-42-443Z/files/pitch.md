# Pitch: greenfield-kickoff

**Date**: 2026-11-25  •  **Appetite**: big-batch (15 files, at the cap); the second half of a two-pitch epic
**Stack**: ai-prompts (a new interview skill) + workflow tooling (an empty-project check)

## Problem

Someone starting a new project installs the workflow and gets nothing to work with. `/setup` builds the project documents by **scanning
existing code**, and is told not to invent conventions. In an empty project the scan finds nothing, so the product, stack, architecture
and rules stay blank, and the first `/shape` has no statement of what the project is for or how it should behave.

What the owner asked for: when the project is empty, ask for the main intention, the technology, rules, libraries and what the project must
achieve; set up the first version; then work with the normal flow. That first piece of work should help define how the project behaves.

## Knowledge consulted

- issues/`a-workflow-command-can-be-shadowed-by-a-host-built-in` — a new command name must be checked against each host first.
- issues/`installed-skill-wrappers-ship-as-orphans` — what ships to a new project must not carry this repository's own instance data.
- issues/`package-less-bundle-ship-wrapper-cannot-select-checks` — a new project with no `package.json` cannot pass ship verification today.
- patterns/`a-source-scanner-fails-closed-on-what-it-cannot-read` — "empty" means a completed scan, never an unreadable or capped one.
- issues/`snapshot-metadata-bypassed-output-scrubbing`, `a-word-boundary-credential-check-misses-joined-and-long-names` — secrets escape through saved and derived text.
- patterns/`one-owner-per-instruction-topic-guarded-by-contract-tests`, issues/`instruction-copies-drift-into-contradictions` — one owner for the write rules.
- patterns/`a-pitch-can-pass-its-own-tests-and-break-on-the-real-file` — test against a real install, not a hand-made empty folder.
- patterns/`a-golden-dataset-case-counts-only-when-a-named-test-passes`, `a-report-never-overwrites-a-file-it-did-not-write`.
- decisions/`workflow-tooling-pitches-share-standing-no-gos-and-design-answers` — count every mirror and test; define recovery before writing code.

## Solution sketch (breadboard)

**Places**: a new `kickoff` skill (Cursor, Codex and OpenCode adapters) · `project-state.mts` (read-only check) · `/setup` · one
definition template · `SETUP.md` and the entry files.

**Who owns what is written** (the one place these rules live):

| File | Written | Read by later phases |
|---|---|---|
| `.project/kickoff/draft.toon` | while interviewing: **the only write before approval**; labelled statements, no raw replies; removed after a complete publication | never |
| `.project/context/definition.md` | on approval; owned by the kickoff, **never rewritten by a `/setup` scan** | yes: the source of intent |
| product, stack, architecture, rules, decisions, behaviors, followups, entry-file project section | on approval, derived from the definition, with its labels | yes |
| `first-version` pitch | on approval, as a **shape draft** | by `/shape` |

**Affordances**
1. **Detect** (`project-state.mts`): `empty`, `existing` or `unclear`, with evidence. A saved draft is checked first (resume wins).
   `empty` only after a completed scan that found no application files. Shipped bundle files are excluded **by path**, never by whole
   folder or base name; anything unrecognised, unreadable, linked or past the scan budget gives `unclear`.
2. **Route**: `empty` → kickoff. `existing` → `/setup` as today, with no override into the interview. `unclear` → the person chooses
   "new project" or "existing project", and the choice and its evidence are recorded.
3. **Interview**, a few related questions at a time: purpose (intention, users, what it must achieve and how success is seen, non-goals);
   the first behaviors, each with a given/when/then example; technology and libraries (fixed, preferred, forbidden; when unknown, at most
   three options with trade-offs and one recommendation, versions marked unverified unless checked); rules and constraints.
   Required: purpose, users, one behavior, non-goals. The rest may be "decide later".
4. **Labels** `decided`, `proposed` or `open` on every statement, kept through every derived file. A template field nobody answered is
   `open`. No rule file is created without a stated or accepted rule. Text shipped with the bundle is never a fact about the project.
5. **Secrets**: never asked for; a pasted one is not copied into the draft or any derived file; only "needs a credential for X" is kept.
6. **Gate:** show the definition **and every derived file's content that adds a claim** (including behavior examples);
   **Approve / Revise / Back / Stop**.
7. **Publish** the derived files; if interrupted, the draft is still there, and the next run resumes publication without duplicating a
   decision or the pitch, showing a difference before touching anything it did not write.
8. **Hand over:** create `first-version` as a draft for `/shape`, which applies the normal rules (knowledge gate, appetite, rabbit holes,
   critique when due, eval cases if it is AI work) and its own bet gate. Its first scope creates the project's check commands and check
   manifest; until then no command is listed as available and every unbuilt fact is marked **intended**.
   **If the technology is still `open`, the definition is saved and no `first-version` draft is created.**

**Connections**: install → detect → kickoff → draft → gate → definition and derived files → `first-version` draft → `/shape` → normal flow.

## Rabbit holes

**Resolved here**
- Draft versus "nothing before approval"? → One draft file is the stated exception; the eval allows only it.
- A new command, or a mode of `/setup`? → A separate `kickoff` skill; `/setup` detects and routes.
- A new pipeline phase? → No, a utility skill. Phase lists in hooks and metrics stay unchanged.
- Does the kickoff write the application? → **No** (owner confirmed 2026-11-25): the first version is built by the normal flow.
- What stops a later `/setup` refresh erasing intent? → `definition.md` is kickoff-owned; refresh and merge keep it and the labels.
- Does shipping update the definition automatically? → Not in this pitch (followup).
- Copied bundle identity in `AGENTS.md`/`CLAUDE.md`? → The kickoff treats the shipped "Project specifics" as not user data and replaces
  it after showing the difference. **Shipping neutral entry files is a separate fix** (see Dependencies).

**Pushed to /plan as risk**
- Is `kickoff` free in each host (owner-assisted, before writing; fallback `project-kickoff`)?
- The shipped-file list the detector excludes by path, and fixtures built from a **real `SETUP.md` install**: nested and monorepo code,
  SQL/notebook/infrastructure only, documents only, manifest only, a user file inside a harness folder, a symlink, an unreadable folder.
- The draft's schema and the publication order and resume rule.
- Later commands on an empty project: `/shape` with an empty graph, `/state` with no code, Graphify without `uv`.
- A check that the definition's derived files pass `setup-validator`.

**Pushed to no-go** (followups or later pitches)
- **`starter-install`**: one command that creates a new project with a clean `.project/` and neutral entry files.
- Starter templates or code generators; importing requirements from other tools.
- Updating the definition at ship; a separate behavior-file template (the existing requirements template is used).

## No-gos (this pitch)

- ✗ No application code, scaffolding tool or package install during the kickoff.
- ✗ No invented technology, library or rule: unstated means `open`.
- ✗ No write before approval except the draft.
- ✗ No overwriting a document the kickoff did not write without showing the difference and asking.
- ✗ No secrets asked for or stored, in the draft or anywhere else.
- ✗ No automatic shape approval, bet, plan or build.
- ✗ No change to how `/setup` treats an existing project, **except** that it preserves a kickoff-owned definition.

## Evaluation (AI-prompt scope)

Golden cases: `.project/evals/datasets/greenfield-kickoff.json` (12 cases after critique, **specified, none run**). Each case is marked
`test` (bound to a named test that runs in the suite: detection, routing, adapter parity, the draft and publication file rules) or
`live-only` (interview behavior, run by the owner in a host and recorded; an unrun case is recorded `not-run`, never as passing).

## Size and dependencies

**Files (15, at the cap):** the skill and its Cursor, Codex and OpenCode adapters (4); `project-state.mts` and its test, which also holds
the adapter-parity and case-binding checks (2); the `/setup` skill and its Cursor mirror (2); the definition template (1);
`relations.toon`; the doctor's script list; `SETUP.md`; `AGENTS.md`; `CLAUDE.md`; the eval dataset. Lines are projected **at or slightly
over 1500** with no room for audit fixes.
**Split trigger:** if `/plan` counts more than 15 files or 1500 lines, split into (a) detection, routing and the definition's ownership,
then (b) the interview and hand-over.

**Dependencies, in order:**
1. **A bug found by this critique, to fix first (small, separate):** `SETUP.md` copies this repository's `AGENTS.md` and `CLAUDE.md`,
   including its own "Project specifics", into every new project (verified 2026-11-25), and `setup-validator` accepts it as complete.
2. **`package-less-ship-verification`** (re-shaped, bet pending): it owns the check-manifest format that `first-version` must create.
3. Audit coordination: `review-bench-hardening` decides whether `SETUP.md` is in the guard's hashed roots.
4. `workflow-v3-rollout` should pin a release; root entry files are merged by hand there, so routing text needs a reviewed merge.

## Critique findings (auto-populated by /critique for big-batch + AI scopes)

Run 2026-11-25 as Orca workers (Run `run_33d7f05ccf79`): knowledge-historian, skeptic, appetite-auditor, cross-pitch-projector,
eval-regression-projector. 29 findings, 10 high. Raw reports: `critique/`.

| Findings | Subject | Disposition |
|---|---|---|
| skeptic K1, historian K3 | the saved draft contradicts "nothing before approval" | **Addressed**: ownership table; one draft path; eval updated |
| skeptic K2 | bundle identity copied into new projects (verified) | **Addressed** in the kickoff; **separate fix** listed first |
| skeptic K3, historian K1 | empty detection and fail-closed scanning | **Addressed**: path-level exclusion, `unclear`, no override |
| skeptic K4, historian K4 | what happens after the kickoff; partial publication | **Addressed**: kickoff-owned definition; resume rule; ship update cut |
| skeptic K5, cross-pitch X1 | zero-code `/plan`, check manifest ownership | **Addressed**: technology required for hand-over; first scope creates checks; depends on package-less |
| skeptic K6 | derived files invite invention; hand-over skipped shaping rules | **Addressed**: labels everywhere; hand-over is a `/shape` draft |
| historian K2 | secrets in drafts and derived records | **Addressed**: scrub rule everywhere; eval extended |
| historian K5, eval E6 | real-install fixtures; files the kickoff did not write | **Addressed** (plan risks and cases) |
| eval E1 | command shadowing untested | **Acknowledged**: owner-assisted check at `/plan`; no automatic host test exists |
| eval E2, E4, E5 | unbound cases, adapter drift, non-linear interviews | **Addressed**: `test` or `live-only` per case; parity check; two cases added |
| eval E3, appetite A6 | the first version cannot ship without package-less | **Acknowledged**: ordered dependency |
| appetite A1–A5 | at the cap; mirrors, relations, doctor list; unrun eval | **Addressed**: file list corrected, behavior template cut, split trigger; live cases stay unverified until run |
| cross-pitch X2–X4 | guard roots, rollout pin, root-file merges | **Acknowledged**: listed under dependencies |

## Bet decision

☐ **Bet** (→ /plan)  
☐ Re-shape — named gap: {…}  
☐ Pass — moved to `.project/pitches/_parked/greenfield-kickoff/`; reason: {…}

If acknowledging critique findings without addressing, log reason here.

**2026-11-27: ☑ Bet**, recorded when the owner approved the [plan](plan.md). The critique findings are dispositioned in the table above. The split trigger fired at `/plan` (about 20 files and about 2,000 lines), so part A (detection, routing and definition ownership) is planned and part B (interview and hand-over) will be planned after A ships. Build waits for the install-identity fix.

## Re-shape 2026-11-28: part B2 in two slices

The owner chose to finish 04 and to keep all of B2 in it, as two slices. Parts A (v2.60.0) and B1 (v2.61.0) are shipped. This section
replaces what the sketch above says about B2. Where they differ, this section applies. Each slice has its own plan, build, audit, ship and
bet. 04 closes with `SHIPPED.md` only after both.

### Problem (B2)

A person with an empty project can now be told apart from one with code, but setup only says the kickoff is "not available yet" and writes
`open` everywhere. Nothing asks what the project is for.

### B2a: interview, definition and hand-over

**Breadboard**: `/setup` (`empty`, or "New project" chosen under `unclear`) → `kickoff` → interview → gate → `definition.md` → derived
files → `first-version` shape draft → remaining setup steps → `/shape`.

- Interview, labels, secrets rule and gate: affordances 3 to 6 above, unchanged.
- **Nothing is written before approval.** B2a has no draft; an interrupted interview starts over, and the skill says so at the start.
- **Publication and recovery** (B2a owns this; B2b reuses it). These are instructions to a model, not rules a script enforces, so only
  behavior cases can show they hold.
  - Order: `definition.md` first, written whole; then the derived files; then `first-version`.
  - A definition alone does not prove what was approved before, which files were written, or whether one was removed on purpose. So a rerun
    shows the definition and a **new output plan**, and writes only after approval against the files as they are now.
  - In that plan, a matching file is left alone, a missing one is offered for creation, and a different or unclear one is a conflict shown
    with its difference. A linked or refused path is a conflict. The target is checked again just before each write.
  - Decisions keep stable names and there is one `first-version` path. Shared files such as the backlog are matched by entry, never appended
    blindly. A `first-version` that `/shape` has already worked on is kept. A declined change stays unchanged. A second rerun changes nothing.
- Hand-over: affordance 8, unchanged, including no `first-version` when the technology is `open`.
- A saved `draft.toon` (state `resume`) is left as it is; the skill says resume is not available.
- **One place in setup, for every host:** the kickoff is a branch of `SETUP.md` Step 4, using the Step 0 answer without asking again. It
  replaces the scan-based writers of context documents, the entry-file project section, generated rules (Step 5) and follow-ups. Placing the
  framework files, host wiring and the scaffold (Steps 1 to 3) come first with their own approvals, so **"no write before approval" covers
  what the kickoff writes**, not the install. A valid `@AGENTS.md` import is kept. Afterwards setup still builds the graph, wires hooks and
  host mirrors, handles models and runs the validator.
- **Recovery comes first:** when a definition exists and the hand-over is incomplete or unclear, `/setup` offers recovery before its
  first-run question or "Refresh all", and keeps Cancel. A complete hand-over with open technology has no `first-version`, and ordinary
  refresh applies after any complete hand-over. A direct `kickoff` run in a project with code still goes to `/setup`.
- `first-version` creates `.project/context/checks.toon` as its first scope, in the format the verifier reads; no command is listed as
  available before that.
- The kickoff runs no project code and installs nothing, following decisions/`workflow-checks-treat-a-checked-project-as-data`.

**Appetite:** big-batch, **estimated 14 of 15 files**: the skill and three adapters (4), one new test file (1), the setup skill and its
mirror (2), `SETUP.md`, `ai-framework/docs/setup.md` and `README.md` (3), `relations.toon`, `shipped-files.txt`, the eval dataset and the
doctor's script list for the new test (4). **The separate definition template is cut:** its format lives in the skill, which keeps one file
spare. (A template under `templates/project/` would also have been copied into every install as if it were an approved definition.)
**Lines are the real risk: 1,100 to 1,550 estimated against 1,500.** `/plan` counts both again; over either limit, or if recovery needs a
script, the work returns to the owner. The release record is written at ship and is not counted, as in B1.

### B2b: saved draft and resume

- `.project/kickoff/draft.toon` becomes the one write allowed before approval: labelled statements, no raw replies, no secrets, removed after
  a complete publication. It needs a schema, a script that reads and writes it safely, and tests.
- Resume summarises the saved answers, asks only what is missing and lets an answer be changed. An interrupted publication resumes from the draft.
- Uses the existing TOON data grammar and reader. A malformed, unsupported or unreadable draft is kept, with the reason shown before any
  recovery write. A stale or changed draft never overwrites a definition, and only a draft matching the verified publication is removed.
- **Appetite:** big-batch (estimated 9 to 10 files, 650 to 1,100 lines; too large for small-batch). It is bet separately, after B2a ships.

### Rabbit holes (B2)

| Unknown | Disposition |
|---|---|
| Is `kickoff` free as a command name in each host? | `/plan` risk: owner-assisted check before files are named; fallback `project-kickoff` |
| `kickoff` writes `.project/` files, after which the detector no longer reports `empty` | Resolved here: the route is decided once by setup; a rerun is driven by the presence of `definition.md` |
| Do the derived files pass `setup-validator` with many `open` fields and no code? | `/plan` risk: spike on a real folder-route install |
| What does a person on copy-to-root see? | Resolved here: `unclear`, then "New project" starts the same interview |
| Do both real install routes behave as described, from a copy not built from the shipped-file list? | `/plan` risk: replay both routes |
| Does copy-to-root reach the same interview, and does each host run `kickoff` rather than a built-in? | `/plan` and `/audit`: record the route, the entry command and which skill ran |
| Can a worker host run a multi-turn interview for behavior evidence? | `/plan` risk: scripted turns; cases that cannot be run are recorded `not-run` |

### No-gos (B2)

The pitch's no-gos stand. For B2a, "no write before approval except the draft" becomes **no write before approval**. Also excluded:
`starter-install`, code generators, and any change to the detector's states.

### Evaluation (B2)

`.project/evals/datasets/greenfield-kickoff.json` marks each case with its slice. The three draft cases (`interrupted-and-resumed`,
`secret-then-resume`, `interrupted-publication`) belong to B2b. B2a adds `rerun-after-partial-publication` and `copy-to-root-choice`. No B2
case has been run. The existing detector test belongs to part A: it never counts as a pass for B2a's routing, whose host criteria are
live-only.

### Critique of B2 (2026-11-28)

Five Orca workers (Codex), run `run_a3615e61a5c2`: 23 findings, 9 high. All kept the two-slice split. Reports: `critique/b2-*.md`.
The text above already includes the changes.

| Findings | Subject | Disposition |
|---|---|---|
| S1, K4, E4 | recovery after a partial publication; overwriting changed files | **Addressed**: new output plan, approval against current files, check before each write |
| S2, S3, A3, K1 | where the kickoff sits in setup; what the no-write rule covers; real routes | **Addressed**: one Step 4 branch; recovery first; route replay is a `/plan` risk |
| A1, A2, K2 | a missed doctor edit; template placement; hidden consumers | **Addressed**: doctor counted, template cut. Lines stay **open** as the main risk |
| A4, A5, K5, K6 | verification binding; B2b size and draft format; entry-file claims | **Addressed** here; the real-install check must assert the approved entry-file text |
| K3 | check manifest path | **Addressed** |
| E1 to E6 | cases that could pass while behavior fails | **Addressed** in the dataset. Live results are still `not-run` |
| X1, X2, X3 | `SETUP.md` overlap with 07; 06 needs a release with both slices; graph query fix | **Acknowledged**: 04 before 07; 06 pins after B2b if it should include resume |

### Bet decision (B2a)

**2026-11-28: ☑ Bet B2a** (owner). Open risk accepted into `/plan`: the line estimate of 1,100 to 1,550 against 1,500.

B2b has its own bet after B2a ships.

## Re-shape 2026-11-28 (second): B2b against shipped B2a

B2a shipped in v2.63.0. This section replaces what is said above about B2b. Where they differ, this section applies.

### Problem

A kickoff interview that is interrupted starts over, and the skill says so. The person repeats every answer.

### Knowledge consulted

- decisions/`kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping` — the completion rule B2b must not break.
- decisions/`data-files-use-their-own-toon-grammar-not-the-config-parser` — drafts use the existing grammar and reader.
- patterns/`a-writer-reinspects-the-target-at-the-publish-step`, issues/`hardening-a-shared-reader-made-its-writer-destructive` — "refused" is never "absent"; delete only what was checked.
- issues/`an-idempotent-replay-path-returned-success-without-re-checking-the-gate` — a resumed interview shows the gate again.
- issues/`a-word-boundary-credential-check-misses-joined-and-long-names` — a pattern scan cannot promise a draft holds no secret.
- patterns/`give-a-behavior-run-one-user-turn-at-a-time-and-record-files-between-turns` — how resume behavior is observed.

**Checked in code (2026-11-28):** `runtime/data-file.mts` already reads and writes data files without following links, atomically, with a
size limit, and never replaces a file it refuses. It does **not** delete a file or create a missing folder. `project-state.mts` returns
`resume` as soon as the draft exists, before scanning for code. **Probe:** in a kickoff-installed project, Git lists a new
`.project/kickoff/draft.toon` as untracked, so `git add` would commit it. A `.gitignore` containing `*` inside that folder hides it. The
draft's path and content did not appear in a rebuilt graph either way (one run, `uv` build on this machine).

### Breadboard

`kickoff` interview → `kickoff-draft` script (show · save · discard) → `.project/kickoff/draft.toon` (local, Git-ignored)
next session → `/setup` or `/project-kickoff` → **Resume / Start over / Cancel** → summary → only the missing questions → the same gate.

1. **Told first.** Before the first save, the interview says answers are saved to a local file that Git ignores. If the person says not to
   save, the interview works as in B2a: no draft, and it says an interruption starts over.
2. **What is saved:** after each answered round, labelled statements under the definition's headings, and open questions. No raw reply,
   transcript, preview or approval. The credential rule is unchanged: only "needs a credential for X".
3. **The draft stays the only write before approval**, together with the folder's ignore file.
4. **Resume:** when no definition exists and there is no application code, the saved answers are summarised, the person can change any of
   them, and only unanswered questions are asked. **Start over** replaces the draft only after confirmation. **Cancel** changes nothing.
5. **Gate:** unchanged and always shown again. A saved draft is never an approval. On **Stop**, ask whether to keep or discard the draft.
6. **After approval:** `definition.md` is written first, and from then on B2a's recovery rules apply unchanged. The draft never changes or
   overrides a definition. It is discarded only after every approved output is written and checked. If a draft is left beside a
   definition, it is mentioned and offered for discard, never used.
7. **A damaged, unsupported or unsafe draft is kept.** The reason is shown, nothing is written over it, and the person may start an
   interview without saving, or deal with the file by hand.

**Script:** one new `kickoff-draft.mts` with `show`, `save` and `discard`. It uses the shared data reader and writer, creates the folder and
its ignore file without following links, accepts only the known headings and the three labels, reads the content from standard input (never
as a command argument), limits size, and refuses to save or discard a draft that changed since it was shown. It runs no project code. It
does **not** claim to detect secrets.

**Departs from the earlier sketch:** an interrupted *publication* does not resume from the draft. B2a's recovery from the definition already
covers it, and a second recovery source could contradict the first.

### Rabbit holes

| Unknown | Disposition |
|---|---|
| A saved draft gets committed | Resolved here: the folder carries its own `*` ignore file. `/plan`: confirm on both install routes, and that a refused ignore file stops the save |
| `resume` hides application code | Resolved here: setup's read-only inventory decides, as in B2a; with code, resume is not offered and the draft is left |
| Two sessions save over each other | Resolved here: save names the version it last saw and is refused if the file differs |
| An old draft meets a newer format | Resolved here: kept and reported; no migration in this slice |
| The ignore file left behind makes a later detector report `unclear` | `/plan` risk: discard removes both, only when the script created them |
| Does the model really pass answers on standard input and never in arguments? | `/plan` and `/audit`: behavior run; tool inputs must be inspected this time |

### No-gos (B2b)

The pitch's no-gos stand. Also: no secret scanner or promise of one; no transcript or raw reply; no draft once a definition exists; no change
to the detector or to the shared data reader's behavior for other callers; no resume across draft formats; no automatic discard of a
damaged file.

### Appetite

Big-batch. **Estimated 13 of 15 files:** the script and its test (2), the kickoff skill and copy (2), the setup skill and copy (2), the
contract tests, the doctor's script list and the shipped list (3), `SETUP.md`, the setup guide and `README.md` (3) and the eval dataset (1).
**About 800 to 1,150 changed lines against 1,500.** The earlier 9 to 10 file estimate missed the tests and guides that currently say resume
is unavailable. B2b is counted from a snapshot of the tree after B2a, which is not yet committed.

### Evaluation

Cases marked `B2b` in `.project/evals/datasets/greenfield-kickoff.json`. Script rules are bound to named tests at build. Interview behavior
is observed as in B2a, and never reported as a live run. Two B2a cases expect "resume is not available" or an interview that starts over;
build updates their expectations and keeps their recorded B2a results as history. None of the B2b cases has been run.

### Critique of B2b (2026-11-28)

Five Orca workers (Codex), run `run_198b13088beb`: 24 findings, 9 high. Reports: `critique/b2b-*.md`. The B2b text above is
**not** revised for them: the owner's decision comes first.

| Findings | Subject |
|---|---|
| S1, A1, K1 | The "refuse a changed draft" rule does not hold: the shared writer takes its baseline inside the call, so two sessions can both pass a caller's check. Real protection needs a lock with its own recovery, possibly editing the shared writer and its test (15 of 15 files) |
| S3, K5, E5 | Nothing proves who created the ignore file or folder, so safe cleanup across sessions is undefined; no durable trigger removes a draft after a crash |
| S2 | A resumed copy-to-root run loses the pending "New project" choice and its note |
| K2, K3 | The review guard would read the draft; the ignore rule can drift. Covering both adds files beyond the estimate |
| K4, E6 | Refusal messages must never echo draft content; each damaged shape needs its own test |
| E1 to E4 | Resume, secrets and opt-out need tool-input traces that B2a's method did not capture |
| A2 to A6 | Registration, tests and docs in the estimate are right |
| X1 to X4 | 04 lands before 07; 06 pins a release with B2b only if it should include resume |

The skeptic recommends **cutting B2b**: it saves repeating one interview whose required answers are purpose, users, one behavior and
non-goals; nothing recorded shows how often that happens; B2a's recovery already covers an interrupted publication.

### Bet decision (B2b)

**2026-11-28: ☑ Cut from 04** (owner). No B2b plan or code exists. See [SHIPPED.md](SHIPPED.md).
