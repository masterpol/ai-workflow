# Shipped: greenfield-kickoff, part B2a

Bet: 2026-11-28 • Shipped: 2026-11-28, bundle v2.63.0 • Appetite: big-batch, part B2a only

Part B2b (saved draft and resume) is not planned or built, so the pitch stays open and this record is not `SHIPPED.md`.

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| B2a-S1 | shipped with limits | 2026-11-28 | The `project-kickoff` skill and adapters. Coordinator fix: a saved draft without a definition was a dead end. |
| B2a-S2 | shipped with limits | 2026-11-28 | Setup routes into it. Added by owner: the completion rule, and a root README when none exists. Coordinator fix: graph setup stays in `SETUP.md` Step 3. |

**Departs from the plan or pitch** (see [plan-b2a.md](plan-b2a.md) and [deviations.md](deviations.md)):
- The command is `project-kickoff`; the by-hand host check was skipped by the owner.
- Recovery is offered only under the completion rule, with a third choice, **Continue with ordinary setup**.
- The kickoff creates a short `README.md` when none exists. On copy-to-root the bundle's README is already there and stays.
- No separate definition template: its format is in the skill.

## No-gos honored

- No application code, scaffolding tool or install during the kickoff: stated; the behavior runs wrote no application code and installed nothing.
- No invented technology or rule: honored in the runs that reached publication.
- No write before approval: no file differed before approval in any recorded turn. This covers what the kickoff writes, not install steps.
- No overwriting without showing the difference and asking: honored in the recovery rerun.
- No secrets stored: four synthetic keys appeared in no project file or reply. Tool inputs were not inspected. **Limit:** ordinary setup's Merge view can still print a credential already in a file.
- No automatic shape, bet, plan or build: honored.
- No change to setup for an existing project except definition preservation: **mostly honored.** Added for every route: project text is treated as data, the guide used is the bundle's own, credentials are left out of the choice note, missing scaffold files are copied without replacing existing ones, and the final steps name the model check and validator.

## Rabbit holes

- Resolved as planned: both install routes replayed from a Git-built copy; one setup branch for every host.
- Resolved differently: published files passed the validator only after the kickoff gained a README output.
- Open: the command name in any host; a live multi-turn conversation.
- New: "complete hand-over" was undefined (owner decided); a recovery rerun did not print the definition until the instruction said so exactly.

## Audit

Three cycles, the cap; no must-fix open. See [audit-b2a.md](audit-b2a.md). The text changes after the security recheck were not independently reviewed.

## Open at ship

- Unrun: `user-does-not-know-the-stack`, `contradictory-requirements`, `definition-to-first-version`, `revise-and-defer`, `copy-to-root-choice`, and part B1's `check-before-copy`.
- Behavior evidence is prepared answers, one run each, Claude only, with this repository's instructions also in the worker's context. No live owner run.
- No script enforces any kickoff or recovery rule.
- Deferred credential items and the rest: "From greenfield-kickoff B2a audit" in [the backlog](../_followups.md).

## Verification

2026-11-28. See the [run record](../../runs/2026-11-28-greenfield-kickoff-part-b2a.md). No build, typecheck, lint or i18n command exists in this bundle.

## Docs

`README.md`, `ai-framework/docs/setup.md` and `SETUP.md` describe the interview. `SETUP.md` changed, so synced projects merge it by hand.

## Knowledge and follow-up

- New: [recovery decision](../../knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md), [one-turn-at-a-time behavior runs](../../knowledge/patterns/give-a-behavior-run-one-user-turn-at-a-time-and-record-files-between-turns.md).
- Updated: [zsh test variable](../../knowledge/issues/an-unquoted-test-command-variable-fails-silently-under-zsh.md) (**repeated although recorded**), [install fixtures](../../knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md), [Orca collect](../../knowledge/issues/orca-collect-refuses-a-path-that-dispatch-authorized.md).
- For `/cooldown`: the zsh repeat suggests promoting that card to a rule.
