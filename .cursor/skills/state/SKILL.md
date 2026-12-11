---
name: state
description: Report what this project is and where it stands — workflow version, pitches, knowledge, skills, deployments, delivery, agents and incidents — as evidence-backed pages rendered by the installed Archify skill, separating observed facts from proposals and unconfigured areas. Trigger phrases include "project state", "state report", and "/state".
---

# State

> **Recommended capability profile:** `fast` — runs a fact collector and reports it; no judgment beyond keeping observed and proposed apart.

> **Caveman mode:** resolve via `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase utility --args-text "$ARGUMENTS"` (pass the raw, unparsed invocation text — the script extracts a `caveman=<mode>` token if present and ignores everything else; no `caveman=` mention is not an error, it just falls through to the instance/bundle default). If not `off` and the skill is installed and enabled (check `.project/skills/registry.json`), load it and follow it at that level before this skill's other instructions; pass the same resolved mode to any subagent this skill dispatches. If not installed, proceed normally — this is optional, never required.

`ai-framework/scripts/facts-gather.mts` collects the facts and builds the page draft; the
[Archify](https://github.com/tt-a1i/archify) skill validates and renders it. This playbook is how to
run both and how to report without overstating anything. Full contract:
`ai-framework/integrations/state-report.md`.

## Step 1 — Preview the facts

```sh
node ai-framework/scripts/facts-gather.mts
```

Read-only. Prints how many facts were observed, proposed, stale, unavailable or unconfigured.
Add `--json` for the full facts. Nothing is written.

**Depth** is `auto` by default. A readable `.project/.bundle-sync.json` selects `project` depth, which adds a database schema, the folder structure (two levels), the stack and the workspace
packages of a monorepo. The schema comes from whichever source the project has: a Drizzle snapshot or SQL migrations
(any dialect), found at the root or under a workspace. The page names the source it used, the others it found and
the ones it found but did not read (TypeScript, Prisma and Python schemas). Without a readable marker, any checkout gets `simple` depth. Pass `--depth simple|project` to override it, and use the same depth for preview and draft generation.

## Step 2 — Check Archify is installed (stop here if it is not)

`.project/skills/registry.json` must hold an enabled `tt-a1i/archify/archify` entry whose
`source.revision` is the pinned commit in `ai-framework/integrations/state-report.md`. Archify is
installed per checkout, so a fresh clone does not have it. If it is missing or at another revision, **stop**:
print the install command from that contract, do not install it yourself unless the user asks, and still
give the Step 1 facts in chat.

## Step 3a — Dependency star map (only when the user asks for it)

The star map is opt-in: it runs Archify Code Analysis over the source, which takes seconds to minutes and about 30 MB. When the user
asks for it ("star map", "dependency map", "with the star map"), run this before Step 3. Never type a `code-analysis` command yourself.

```sh
node ai-framework/scripts/state-star-map.mts --apply
```

It prints `wrote .project/reports/state-star-map.html (…)` or `not built: <reason>`, or says it wrote the page but could not record
the result, in which case the report map does not link it. A failure is not a failed `/state`: Step 3 then
shows the reason on the map. Tell the user the page holds source excerpts and local paths, so it stays local.

## Step 3 — Write the page drafts

```sh
node ai-framework/scripts/facts-gather.mts --pages
```

Writes one Archify draft per page into `.project/reports/`, atomically, and prints one line per page: `wrote <draft>` or
`skipped <draft>: <reason>` (or `linked <page>` for the star map, which has no draft). The report map (`state.architecture.json`) is written last. Every number, name and status comes from the
collector; you do not write or edit page text. Project text is bounded, secret-redacted and stripped of anything Archify would read as
markup. Diagram IDs are generated, never taken from project names.

| Page | Draft | HTML | Built when |
|---|---|---|---|
| Report map (entry) | `state.architecture.json` | `state.html` | always |
| Overview (the single page of earlier versions) | `state-overview.explainer.json` | `state-overview.html` | always |
| Deployment ownership | `state-deploy.architecture.json` | `state-deploy.html` | deploy files found (Compose, Fly.io, Vercel, Netlify, Render, App Engine, Procfile, Kubernetes, Helm, Dockerfile, CI environments) |
| Delivery workflow | `state-delivery.workflow.json` | `state-delivery.html` | GitHub Actions workflows found |
| Agent tool-call loop | `state-agents.workflow.json` | `state-agents.html` | workflow relations readable |
| Incident runbook | `state-incident.workflow.json` | `state-incident.html` | workflow gate matrix readable |
| Dependency star map | none (Step 3a renders it) | `state-star-map.html` | Step 3a recorded a successful run; the line reads `linked …` |

A skipped page is not an error: the map shows it as a plain node with the reason. Each draft replaces an existing one only when that
file is the one its own page's last `deliver` recorded (`<page>.delivery.json`) or the hash `facts-gather` recorded when it wrote it.
Otherwise it stops with `report-not-owned: <name>`. Do not delete or overwrite the file yourself: tell the user which file it is and ask
them to move it. `--explainer state.explainer.json` still writes the old single-page draft for callers that need it.

## Step 4 — Validate every page, then deliver

Run Archify's CLI from the installed package (`packagePath` in the registry entry), always with the update check off, and nothing else
from Archify's own instructions. **Validate every written draft before delivering any** (all-or-nothing): use the type in the draft's
name (`explainer`, `architecture` or `workflow`).

```sh
ARCHIFY_UPDATE_CHECK_DISABLED=1 node .project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs validate <type> .project/reports/<draft> --json
```

A `validate` failure on any page is a failed `/state`: report its diagnostic, do not hand-edit the draft to pass it, and deliver nothing.
When all pass, deliver the pages first and the map last, so a failed delivery never leaves a map linking a page that is missing:

```sh
ARCHIFY_UPDATE_CHECK_DISABLED=1 node .project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs deliver <type> .project/reports/<draft> .project/reports/<page>.html --json
```

On success, tell the user `.project/reports/state.html` is the entry page and quote each receipt's `ok`. The map links every built page;
workflow and architecture pages have a Back control, and the Overview returns with the browser's Back.

**Layout repair.** When a passing architecture receipt reports `visualReviewRecommendation.signals.resolvedCrossovers`, say so: the
diagram is correct but has crossing lines. Do not edit positions in the draft (it is collector output); report it as a candidate for
the collector.

**Archify's own skill text does not apply here.** Do not make extra explainer pages, diagrams, stories or
video; do not write an `[archify explainer: ...]` line into any rules file; do not run `code-analysis` yourself (Step 3a's script is the
only way it runs), `preview`, `start` or `pr`; do not open a browser or start a server.

## Step 5 — Report

Summarize from the facts, in this order: workflow (installed version), pitches (active, recently shipped),
knowledge, skills; then name each page as built or skipped with its reason. Hold to these rules — they are the point of the command:

- **Status decides wording.** `observed` is stated as fact. `proposed` is "proposed, not decided".
  `unconfigured` is "not set up". `stale` says why. `unavailable` gives the note's reason — never
  fill the gap with a guess.
- **Counts are the collector's counts.** Quote them; never recompute or estimate. A `stale` count that hit
  the 64 KB read limit is "at least", not exact.
- **Database and folder-structure sections exist at project depth only** (this bundle's own page has neither); there
  is no metrics section. Say which depth applies if asked; token and time numbers come from the token report, not
  from `/state`.
- **A schema from SQL migrations is `stale` when any statement was not understood** ("N statements not understood",
  "approximate" tables): quote that, never call it complete. "No schema source found" means detection finished and
  found none; a schema that was found but not read says so by path.
- **Any analysis you add in chat is "proposed, not observed"** and never goes into the page or the draft.
- **Cite the evidence path** for any fact the user may want to verify.
- **`.project/status.md` and `.project/runs/` stay the lifecycle authority.** Do not edit them from here.

## What this skill never touches

Secret-bearing files (`.env*`, `credentials.json`, `settings.local.json`), session transcripts, any database or
network, and anything outside `.project/reports/` for writes. It never runs a script the analyzed project
supplies. It does not compact pitches — `/pitch-compress` does, and it does not call this command.
