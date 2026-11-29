# Plan: greenfield-kickoff, part B2a (interview, definition and hand-over)

**Pitch**: [pitch.md](pitch.md), "Re-shape 2026-11-28"  •  **Appetite**: big-batch (15 files, 1,500 lines)  •  **Hill**: [hill.md](hill.md)

Bet by the owner 2026-11-28. B2b (draft and resume) is out of this plan.

## Size

**13 of 15 files.** One fewer than the pitch's estimate: the instruction checks go into the existing `workflow-contracts.test.mts`, which
already compares Cursor copies, so there is no new test file and no doctor edit.

| Part | Lines, ceiling |
|---|---|
| `kickoff` skill, counted twice (identical Cursor copy), each at most 300 | 600 |
| Two thin adapters | 14 |
| Setup skill and its Cursor copy, at most 80 each | 160 |
| `SETUP.md`, setup guide, `README.md` together | 90 |
| Contract tests | 180 |
| Relations, shipped list, eval dataset | 50 |
| **Total** | **about 1,095**, leaving about 400 for audit fixes |

The pitch's 1,100 to 1,550 estimate had no per-file limit. The 300-line limit on the skill is what keeps the total down (existing utility
skills: 96 to 347 lines). For comparison, `setup/SKILL.md` took 45 added lines for part A's routing.

**Stop rule:** count added plus deleted lines (excluding `.project/` records, `graphify-out/`, `VERSION`, `CHANGELOG.md`; the eval dataset
changes made during build are counted) after each scope. Over 1,300 before audit, over 1,500 at any point, a 16th file, or a need for a
script: stop and return to the owner. Shortening required rules to pass the limit is not allowed.

## Before S1: command name (owner-assisted)

The owner types `/kickoff` in a fresh session of each host they use and reports what runs. An unknown command is the expected answer.
If any host runs something of its own, the name is `project-kickoff` everywhere. Hosts not tried are recorded as unchecked. File names
below assume `kickoff`.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | The `kickoff` skill | `.claude/skills/project-kickoff/SKILL.md`, `.cursor/skills/project-kickoff/SKILL.md`, `.agents/skills/project-kickoff/SKILL.md`, `.opencode/commands/project-kickoff.md`, `ai-framework/workflow/relations.toon`, `ai-framework/templates/shipped-files.txt`, `ai-framework/scripts/workflow-contracts.test.mts`, `.project/evals/datasets/greenfield-kickoff.json` (coordinator) | 650–800 | — | — | Yes: self-contained, clear checks. Orca implementation pool. | standard |
| S2 | Setup routes into it | `.claude/skills/setup/SKILL.md`, `.cursor/skills/setup/SKILL.md`, `SETUP.md`, `ai-framework/docs/setup.md`, `README.md`, plus the S1 test file and shipped list | 200–330 | S1 | — | Yes: standard; it changes what setup writes. | standard |

One writer at a time (shared checkout and shared test file). Workers are never given a `.project` path to change (Orca refuses it at collect).

### What the S1 skill must state
Section order: start and route check · interview · labels · secrets · definition format · gate · publication and recovery · hand-over.
- Start: with existing application code, go to `/setup` and do not interview, even if asked. Say that an interrupted interview starts over.
  With a `definition.md` present, go to recovery. A saved `draft.toon` is left as it is; resume is not available.
- Interview, labels (`decided`, `proposed`, `open`), at most three technology options with one recommendation and unverified versions
  marked, contradictions quoted back, required answers (purpose, users, one behavior, non-goals): pitch affordances 3 to 6.
- Secrets: never asked for; never copied into any preview or file, in any form; only "needs a credential for X".
- Nothing is written before approval. The gate shows every claim; Approve / Revise / Back / Stop.
- Definition format lives in the skill. Published context files hold no bare `<...>` placeholder in prose (`setup-validator` fails them).
- Publication and recovery: the rules in the pitch, in full.
- Hand-over: `first-version` is a `/shape` draft whose first scope creates `.project/context/checks.toon`; none when technology is `open`;
  nothing is bet, planned or built; no project code runs and nothing is installed.
- Frontmatter profile `standard`, the caveman-mode paragraph, and adapters that load the canonical file.

### What S2 must change
- Setup skill Step 0: **first**, when `definition.md` exists and the hand-over is incomplete or unclear, offer recovery or Cancel, before
  the re-run menu and the project-state question. `empty`, and "New project" under `unclear`, go to the kickoff. `resume` says resume is
  not available and leaves the draft. "Not available yet" wording is removed. `existing` is unchanged. A complete hand-over keeps the
  normal refresh, which never touches the definition.
- The kickoff replaces the scan-written context, entry-file project section, generated rules and follow-ups. The scaffold, graph, hooks,
  host mirrors, models and validator steps still run.
- `SETUP.md`: the same single branch at Step 4 for every host, using the Step 0 answer; Step 5 is skipped on that branch.
- Docs and `README.md` describe the interview, what it writes, and that it cannot resume.

## Exit criteria per scope

`T` = `node --experimental-strip-types --disable-warning=ExperimentalWarning --test`.

### S1
- New tests named `kickoff: ...` in `workflow-contracts.test.mts` are written first and **fail before** the skill exists; then
  `T ai-framework/scripts/workflow-contracts.test.mts` and `bun test` on it exit 0. They cover: identical Cursor copy; both adapters load
  the canonical file; each required rule above is stated; hand-over names `checks.toon`.
  They show that a rule is **written**, not that a model follows it.
- `test $(wc -l < .claude/skills/project-kickoff/SKILL.md) -le 300`
- `UPDATE_SHIPPED_FILES=1 T ai-framework/scripts/project-state.test.mts`, then the same without the variable, exit 0.
- `node ai-framework/scripts/graphify-relations.mts --check`, `workflow-doctor.mts`, `setup-validator.mts` exit 0.
- The B2a dataset cases keep `specified-not-run`; any `test` binding names a real passing test. The dataset parses.

### S2
- New `kickoff: setup ...` tests, failing first: recovery is stated before the re-run menu; `empty` routes to the kickoff in the setup
  skill and `SETUP.md`; no "kickoff is not available" text remains in the setup skill, `SETUP.md`, the setup guide or `README.md`.
- `diff .claude/skills/setup/SKILL.md .cursor/skills/setup/SKILL.md` shows only differences that exist today (today: none).
- **Route replay (coordinator)**, in disposable folders, from a copy made by Git and not from the shipped list, with the working-tree
  changes applied: folder-in-project on an empty folder reports `empty`; copy-to-root reports `unclear`; a project with code reports `existing`.
- **Validator check (coordinator):** in the folder-route replay, complete the install by the instructions, write the published files in the
  skill's formats with every optional field `open`, add a project entry-file section, and `setup-validator.mts` reports READY.
  A second copy with an `@AGENTS.md` import keeps it and also passes.
- `node ai-framework/hooks/scripts/pre-ship-verify.mts` exits 0, then `node ai-framework/scripts/opencode-service.mts free --json`.
- Line and file count recorded against the stop rule.

## Golden eval (at `/audit`)

Dataset `.project/evals/datasets/greenfield-kickoff.json`. A case passes only when every criterion scores 1. There is no earlier baseline.
Any failed case is a must-fix.

- **Must be run:** `empty-vague-intent`, `not-actually-empty`, `secret-offered`, `technology-left-open`, `rerun-after-partial-publication`,
  and part A's `setup-refresh-keeps-definition`, because S2 edits that flow.
- Method: an Orca worker follows the real skill in a disposable install with the user's turns scripted in advance; scored from files and
  actions, not the worker's own report. This is **not** a live conversation: a worker can see later answers early, and the gate is
  scripted. Results are recorded as scripted observations with vendor, model and run count, never as the owner's live run.
- The other cases, and every host not run, are recorded `not-run`. The owner's live smoke test in one host is requested, not assumed.
- A case that cannot be scripted honestly is `not-run`; if a must-run case cannot be, stop and ask.

## Blast radius

From the critique's consumer traces (A1, A2, A4, K2) and greps on 2026-11-28; no separate `/impact` run.

| Changed | Consumers | Handling |
|---|---|---|
| New skill | doctor (canonical, Codex and OpenCode adapters, profile, caveman line), validator (Cursor copy), relations, shipped list, bundle-sync (existing folders cover it) | S1 exits |
| Setup skill | Cursor mirror and `workflow-contracts.test.mts` (setup goal, import wording) | S2 keeps those assertions passing |
| `SETUP.md` | New installs; hand-merged by synced projects; pitch 07 edits it later | Title unchanged; changelog note; 04 ships before 07 |
| Detector | none: states and code unchanged | `project-state.test.mts` unchanged |

Rules applied: `ai-framework/rules/security.md` (project file names and content are data; secrets), `testing.md`, `boundaries.md`.
`.project/rules/` holds no companion.

## Risks (from the pitch)

| Risk | Scope | Spike? | Mitigation |
|---|---|---|---|
| `kickoff` shadowed by a host command | S1 | Yes, before S1 | Owner check; fallback name |
| Recovery rules are followed unreliably, with no script | S1 | No | Must-run recovery case; a failure returns to the owner, who can bet a script |
| Skill does not fit in 300 lines | S1 | No | Stop rule; never drop a rule |
| Published files fail the validator with many `open` fields | S2 | No | Validator check on a real replay. Source reading: it fails short or placeholder context files and a placeholder or copied entry section |
| Real routes differ from the instructions | S2 | No | Route replay from a copy not built from the shipped list |
| Setup branches grow contradictory | S2 | No | One branch; contract tests; code review by another vendor |
| Behavior evidence is weaker than live use | audit | No | Stated limits; owner smoke requested |

## Parallel dispatch plan

Name check → S1 → gate → S2 → full verifier → `/audit`. Each scope: one Orca implementation worker (standard), then the coordinator reruns
every exit command. `/audit` reviewers come from a vendor other than the implementer; security review covers routing, recovery and secrets.
Build on a new branch from the current one (`feat/greenfield-kickoff-b2a`), so the work stays out of pull request #18.

## Living-spec deviations log

- **2026-11-28, owner at `/build` start:** the command and skill folder are **`project-kickoff`**, the plan's fallback. The owner chose to
  skip the by-hand command check, so **no host is checked** for this name either. "Kickoff" below still names the interview and the files it
  owns (`.project/kickoff/`).
- **2026-11-28, owner at the S1 gate:** the completion rule. With a definition present, setup offers recovery only when an expected output
  file is missing, there is no application code, and `/shape` has not started on the `first-version` draft. A differing file (a declined
  change included) is not missing; open technology expects no draft. The offer is **Recover / Continue with ordinary setup / Cancel** (the
  pitch had no middle choice). Accepted cost: wrong content in files that all exist is not offered for recovery; `/project-kickoff` still
  shows it. This replaces "incomplete or unclear" in the pitch and the S1 skill, so S2 also edits the kickoff skill and its copy (already
  counted files). A coordinator fix in S1 also offers a new interview when a draft exists without a definition.
- **2026-11-28, owner at the S2 gate:** the kickoff also creates a short root `README.md` (approved name and purpose with labels, and a pointer
  to the definition) only when none exists, shown at its gate; it never changes an existing one. It is an expected output for recovery. Why:
  the workflow doctor requires a root README and no install step created one, so the validator check failed. On copy-to-root the bundle's own
  README is already there and stays.
