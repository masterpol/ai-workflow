# Pitch: 11-state-multi-page

**Date**: 2026-12-09  •  **Appetite**: epic, decomposed into three tracks (A big-batch, B small-batch, C big-batch)
**Stack**: backend (Node `.mts` collectors) + skill playbook; Track C adds an AI-prompt scope

> Status: **bet 2026-12-09** (Track A to /plan). Owner said "plan now", taken as accepting the recommended answer to all four decisions.

## Problem

An owner who runs `/state` on an app built with the workflow gets one page: workflow version, pitches, knowledge,
skills and, at project depth, the schema, folder tree and stack. They still cannot see from it where the app is
deployed and who owns each piece, how a change gets to production, how agents act in the project, what to do in an
incident, how a request travels through the code, or how the modules depend on each other. Today they would have to
draw each of those by hand, and nothing keeps those drawings tied to evidence.

## Knowledge consulted

- [decisions/archify-renders-the-state-report] constrains: only `validate` and `deliver` for `explainer`; never
  `code-analysis`, `preview`, `start`, `pr`, `story`; every number and name comes from the collector; no model text in the page.
  This pitch must reopen two of those rules on purpose (code analysis, possibly model text), not by drift.
- [decisions/state-project-depth-for-installed-projects] applies: depth by detection, two of the explainer's four diagrams
  are already used, ownership by receipt hash, `bundle-sync` reset is the one exception to "sync never touches `.project/`".
  A multi-page report multiplies drafts, receipts and the reset's file set.
- [patterns/a-report-over-an-untrusted-tree-runs-only-bundle-code] constrains: running Archify's code-analysis extractor over the
  project is new code reading an untrusted tree; it must be proven to parse only, never execute or load project config/plugins.
- [patterns/a-report-never-overwrites-a-file-it-did-not-write] applies to every new page and its receipt.
- [issues/a-real-schema-breaks-a-naive-erd] applies: real CI and deploy configs will break naive parsers the same way
  (anchors, matrix jobs, templated values); budget and fail closed to `stale`.
- [patterns/allow-list-untrusted-labels-at-ingest-and-at-render], [patterns/parse-untrusted-values-and-re-emit-them] apply to every
  label lifted from CI, deploy and source files.

## What Archify already gives us (pinned v3.3.0, installed) and what this pitch uses that is new

Already used: `explainer` validate/deliver, compact `erd` and `tree` diagrams.

New to the workflow (verified in the installed package unless noted):

| Archify feature | Where | Used for |
|---|---|---|
| Native diagram types `architecture`, `workflow`, `sequence` delivered as their own pages | `schemas/*.schema.json` | One page per view, no four-diagram cap |
| `drilldowns` (up to 12 child pages per node) and `parentHref` (Back control) | `schemas/common.schema.json` | The multi-page navigation, natively |
| Recipes `deployment-ownership`, `agent-tool-call`, `delivery-workflow`, `incident-runbook`, `api-request` (cache-miss) | `recipes/scenarios.mjs`, `examples/` | Shape and questions for each page |
| `meta.engineering_profile: deployment-ownership` | guide (v3.3.5); check in v3.3.0 | Ownership boundaries on the deployment page |
| Code Analysis `prepare` → offline `repo.analysis.html` with the **Atlas** (the "star map") | `modules/code-analysis`, `docs/USAGE.md` | Dependency star map page |
| Architecture layout repair (crossing-line receipt signal, one position-only edit) | `references/architecture-layout-repair.md` | Quality step on architecture pages, not a page |
| `source:<id>` cells: hover a node to see the file and pinned lines | `references/explainer-authoring.md` | Evidence on every node of the new pages |

Upstream is at v3.3.5 (released 2026-12-06): planarized layouts, a reworked dependency atlas (3.3.1), `validate --with-layout`.
Our pin is v3.3.0 at 22.5 of `add-skill`'s 25 MiB cap. A bump is a separate decision (rabbit hole below).

## Solution sketch (breadboard)

**Places**

1. `.project/reports/state/` — one folder per delivery: `index.html` plus one HTML per page, one draft and one receipt per page.
2. `index` — a native `architecture` "report map" whose nodes are the pages; each node drills down to its page. The current
   explainer content is kept unchanged as the **Overview** page (one of the drilldowns).
3. Page collectors — new `ai-framework/scripts/facts-pages.mts` (one function per page), called from `facts-gather.mts`.
4. `/state` playbook Step 3–4 — writes all drafts, then validates every page before delivering any (all-or-nothing).
5. `bundle-sync` reset — extends from two files to the folder, still proved file by file by receipt hash.

**Pages, their evidence and when they appear**

| Page | Archify type | Evidence (read as text, bounded) | Appears when |
|---|---|---|---|
| Overview (existing) | explainer | unchanged | always |
| Deployment ownership | architecture + deployment-ownership profile | `Dockerfile`, `compose*.yml`, `fly.toml`, `vercel.json`, `netlify.toml`, `render.yaml`, k8s manifests, CI deploy jobs | at least one deploy target found; else the map says "no deployments found" and there is no page |
| Delivery workflow | workflow | `.github/workflows/*.yml` jobs and `needs:` edges, plus the workflow's own ship gates | CI config or workflow installed |
| Agent tool-call loop | workflow | the project's agent setup: `.claude/agents`, `relations.toon`, hooks wiring, permission allow/deny lists (names only) | workflow installed |
| Incident runbook | workflow | the workflow's hotfix and fix gates, plus project runbook docs listed by path | workflow installed |
| API request chain | sequence | route → handler → service → store, traced in source | **[Bryan] decision 1** |
| Dependency star map | Code Analysis Atlas (its own offline page) | static import graph of the source | **[Bryan] decision 2** |

**Connections**: collector → drafts (atomic, owned by hash) → Archify `validate` each → `deliver` each → `index.html`
links to every delivered page; each page's Back returns to the index. A page that cannot be built is dropped from the map
with its reason (same status rules as today: `unavailable` says why, `stale` says "at least").

## Decisions for the owner

1. **[Bryan] Who writes the API request chain?** A generic, deterministic trace of routes to stores does not exist across
   stacks. Options: (a) the model traces it from source with a `source:` citation on every step, which is an AI-prompt scope
   (golden eval required, critique required) and reverses "no model text in the page" for this one page, labelled
   "proposed, not observed"; (b) only frameworks we can parse (for example Next.js or Express route files) get a page;
   (c) cut it. **Recommended: (a), as Track C, after A ships.**
2. **[Bryan] Dependency star map via Archify Code Analysis.** It is static parsing, but it is new third-party code reading the
   project tree, and its TS/Java/Go adapters may need toolchains. **Recommended: yes, as Track B, behind a spike that proves
   it never runs project code or loads project plugins; if the spike fails, the page is cut.**
3. **[Bryan] Layout repair is not a page.** It is Archify's fix for crossing lines in an architecture diagram.
   **Recommended: apply it as a quality step to the map and deployment pages, not as its own page.**
4. **[Bryan] Archify pin.** **Recommended: stay on v3.3.0** unless the Track B spike shows the 3.3.1+ atlas is needed; a bump
   re-measures the 25 MiB cap first.

## Tracks

- **A (big-batch)**: the multi-page folder, report map with drilldowns, Overview page kept as is, all-or-nothing validate,
  per-page ownership and reset, and the four deterministic pages (deployment ownership, delivery workflow, agent loop,
  incident runbook). Layout repair as a step.
- **B (small-batch)**: dependency star map. Spike S0 first.
- **C (big-batch, AI-prompt)**: API request chain, if decision 1 is (a).

## Rabbit holes

**Resolved here**
- How do pages link? → Archify's own `drilldowns` and `parentHref`; no custom HTML. Explainer links are HTTP(S) only, so the index is
  a native diagram, not an explainer.
- Four-diagram cap → each view is its own page; the Overview keeps its two diagrams.
- "Only if the app has deployments" → presence of deploy evidence decides; an empty result is reported, never guessed.

**Pushed to /plan as risk**
- ~~Does v3.3.0 accept `engineering_profile: deployment-ownership`?~~ Yes (`schemas/architecture.schema.json`), but it is a fail-closed review mode that the recipe says to enable only on request. Leave it unset.
- Partial delivery: if page 4 fails `validate`, what does the owner see? Proposal is all-or-nothing; /plan confirms.
- CI and deploy parsing over real repos (anchors, matrices, templated values) → budgets, `stale` on anything not understood.
- Bundle's own checkout: it has no deployments or app API; which pages show at `simple` depth.
- `bundle-sync` reset over a folder of receipts, keeping the pinned-descriptor rules.

**Pushed to no-go**
- Archify `story`, video and `pr` modes.
- Floating or auto-updating the Archify pin.

## No-gos (this pitch)

- ✗ No change to the Overview page's content or facts contract.
- ✗ No `preview`, `start` or local server; pages are static files.
- ✗ No project code run, no database, no network (update check stays off).
- ✗ No vendored or trimmed Archify.
- ✗ No editing of `status.md`, `runs/` or pitch records from `/state`.

## Critique findings

Not run. Track A is big-batch, so /critique would auto-fire before the bet; the owner moved straight to /plan
("plan now", 2026-12-09). Logged here as an owner-directed skip. The appetite (about 15 source files plus vendor mirrors)
is the finding an appetite-auditor would most likely raise; /plan records it as a risk.

## Bet decision

☑ **Bet** (→ /plan), 2026-12-09, Track A first. Decisions taken as recommended: (1) API request chain is model-traced with
citations, as Track C (AI-prompt scope, golden eval and critique before its own bet); (2) star map via Archify Code Analysis,
Track B, behind a no-project-code spike; (3) layout repair is a quality step, not a page; (4) Archify stays pinned at v3.3.0.
Critique skipped by owner direction (see above).
☐ Re-shape — named gap: {…}
☐ Pass — moved to `.project/pitches/_parked/11-state-multi-page/`; reason: {…}

## Close (2026-12-10)

Tracks A (2.74.0) and B (2.79.0) shipped. Track C: ☑ **Pass**, by the owner after five security cycles; moved to
`.project/pitches/_parked/11c-state-request-chain/`.
