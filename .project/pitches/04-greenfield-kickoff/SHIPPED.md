# Shipped: greenfield-kickoff

Bet: 2026-11-27 (part A), later parts bet separately • Closed: 2026-11-28 • Appetite: big-batch, split into parts at the cap

Shipped as parts A (v2.60.0), B1 (v2.61.0) and B2a (v2.63.0). Part B2b (saved draft and resume) was cut by the owner on 2026-11-28.
Each part's record keeps its own detail: [A](SHIPPED-part-a.md), [B1](SHIPPED-part-b1.md), [B2a](SHIPPED-part-b2a.md).

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| A1 | shipped with limits | 2026-11-27 | Read-only project-state check. |
| A2 | shipped with limits | 2026-11-27 | Setup routing and the definition rule. |
| B1-S1 | shipped | 2026-11-27 | Starter-only repositories ask. |
| B1-S2 | shipped with limits | 2026-11-27 | Check before copying on the folder-in-project route. |
| B2a-S1 | shipped with limits | 2026-11-28 | The `project-kickoff` interview. |
| B2a-S2 | shipped with limits | 2026-11-28 | Setup routes into it; recovery rule; README when none exists. |
| B2b | cut | — | Never planned or built. |

## The promised outcome

A person with an empty project can run setup, be interviewed about what the project is for, approve a definition and get project documents
and a first-version draft for `/shape`. **Not delivered:** resuming an interrupted interview. It starts over, and the skill says so.

## No-gos honored

- No application code, scaffolding tool or package install during the kickoff: honored in the observed runs.
- No invented technology or rule: honored in the runs that reached publication.
- No write before approval: honored for what the kickoff writes. The planned draft exception was cut with B2b.
- No overwriting without showing the difference and asking: honored in the observed recovery.
- No secrets stored: observed with synthetic keys; tool inputs not inspected. Ordinary setup's Merge view can still print an existing credential.
- No automatic shape, bet, plan or build: honored.
- No change to setup for an existing project except definition preservation: **not fully met.** Part A added one question on the install routes
  (closed for the folder-in-project route in B1, still true on copy-to-root); B2a added small safety and completion steps for every route.

## Rabbit holes

- Resolved: shipped-file exclusion by path; one setup branch for every host; recovery without a draft.
- Resolved in a later release: the Bun preload security high left open by part A (v2.62.0).
- Open: the command name was never checked in any host; no live multi-turn owner run on any route; copy-to-root reports `unclear` and keeps the bundle's README.

## Why B2b was cut

It would spare repeating one short interview; nothing recorded shows how often that happens, and B2a already recovers an interrupted
publication. The critique ([reports](critique/), run `run_198b13088beb`, 24 findings, 9 high) showed safe saving needs a lock and a changed
writer, safe cleanup has no ownership proof, a resumed copy-to-root run loses the route choice, and evidence needs tool-input traces. It was
not likely to fit the file limit. See the [decision](../../knowledge/decisions/greenfield-kickoff-ships-without-a-saved-draft.md).

## Followups generated

- Saved draft and resume, only if lost interviews become a real complaint.
- The unrun behavior cases, host name check and live owner run; the two credential items from the B2a audit.
- All entries: the greenfield-kickoff sections of [the backlog](../_followups.md).

## Verification

No product change after v2.63.0. The final run is in the [umbrella run record](../../runs/2026-11-28-greenfield-kickoff.md).

## Docs

No further change: `README.md` and the setup guides already say an interrupted interview starts over.
