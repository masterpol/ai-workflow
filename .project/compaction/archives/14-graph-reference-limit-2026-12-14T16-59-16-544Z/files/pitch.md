# Pitch: 14-graph-reference-limit

**Date**: 2026-12-11  •  **Appetite**: small-batch
**Stack**: backend (workflow scripts)

## Problem

Maintainers who add a few file mentions to the docs can make the workflow doctor fail, and the doctor only says "invalid knowledge entries". The graph check allows 400 references and counts mentions the graph then throws away.

Measured on 2.81.0 (counted / boilerplate / kept):

| Checkout | Counted | Boilerplate | Kept |
|---|---|---|---|
| Clean, no skills installed | 337 | 90 | 247 |
| One or two skills installed | 386 | 139 | 247 |
| Maintainer's checkout, with local files | 397 | 139 | 258 |

The first installed skill creates `.project/skills/registry.json`, which 49 files already name. A second skill added nothing.

## Knowledge consulted

- `entities/graphify`: one script builds the graph behind every knowledge lookup, so a false failure blocks several phases
- `patterns/a-pitch-can-pass-its-own-tests-and-break-on-the-real-file`: the clean clone passed and the real checkout failed, so test both states
- `issues/default-graphify-query-can-hide-knowledge-entries`: do not hide entries to get under a limit
- `decisions/add-skill-git-ignores-installed-skill-packages`: installed skills are local, so CI and clean clones never see this count

## Solution sketch (breadboard, NOT wireframe)

**Places**: `graphify-refs.mts` (derives and limits references), `graphify.mts` (check and report)

**Affordances per place**:
- `graphify-refs.mts`: apply the total limit to the references left after files named by more than 20 sources are dropped
- `graphify.mts --check`: print "N of 400 references"; write the failing limit to stderr, which the doctor already shows

**Connections**: docs → mentions → drop boilerplate → count → check → doctor message

## Rabbit holes

**Resolved here**:
- Raise the limit instead? → No. It hides growth, and boilerplate would still use a third of it.
- Can a flood still get through? → One target named everywhere is dropped from the graph. One file naming many targets hits the per-file limit of 20. Everything else still counts toward 400.

**Pushed to /plan as risk** (owner: planner):
- Writing the limit to stderr under `--check --json` must not break a reader that expects empty stderr
- A test must cover a checkout that has `registry.json`. Keep all test edits in `graphify.test.mts`: with the changelog and version files, the pitch is already at 5 files

**Pushed to no-go**:
- Fewer boilerplate pointers in skills and agents (pitch 15, Track E)

## No-gos (this pitch)

- ✗ Changing the limits: 400 in total, 20 per file, 20 sources for boilerplate
- ✗ Rewording docs to lower the count
- ✗ Changes to the Graphify package or its scan

## Critique findings

Skipped: small-batch with no AI-prompt scope.

## Bet decision

☑ **Bet** (→ /plan). Owner, 2026-12-11.
☐ Re-shape — named gap:
☐ Pass — moved to `.project/pitches/_parked/14-graph-reference-limit/`; reason:
