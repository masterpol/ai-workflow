# Plan: 11-state-multi-page (Track A)

**Pitch**: pitch.md  •  **Appetite**: big-batch (Track A of an epic; Tracks B and C get their own plans)  •  **Hill**: hill.md

Track A delivers a multi-page `/state` report: a native "report map" entry page that drills down to the
unchanged Overview and to four evidence-built pages (deployment ownership, delivery workflow, agent tool-call loop,
incident runbook). Every page is built by bundle code from facts, validated and delivered by pinned Archify v3.3.0.

## Facts found at /plan that shape the scopes

- Archify drilldown `href` is **same-directory only** (`relativeHtmlHref`: no `/`). So every page lives flat in
  `.project/reports/`, which also keeps the existing `writeReport` directory checks.
- `drilldowns.diagram_type` allows only `architecture|workflow|sequence|dataflow|lifecycle`, but it is optional, so the map
  can link the explainer Overview (and, in Track B, the Code Analysis page) by omitting it.
- `parentHref` (authored Back) exists for architecture, dataflow, lifecycle and sequence, **not workflow**. Three of the four
  new pages are workflows; their Back relies on the runtime `?from=` parameter. S0 proves it.
- The explainer cannot link local pages (HTTP(S) links only), so the entry page must be a native diagram. `state.html`
  becomes the map; the Overview moves to `state-overview.html`.
- Archify writes one `<page>.delivery.json` receipt per delivered HTML. Ownership and the `bundle-sync` reset already work
  by receipt hash, so they generalize per page.
- `engineering_profile: deployment-ownership` exists in v3.3.0 but is a fail-closed review mode; leave it unset.

## Page set and file names (all in `.project/reports/`)

| Page | Draft | HTML | Type | Built when |
|---|---|---|---|---|
| Report map (entry) | `state.architecture.json` | `state.html` | architecture | always |
| Overview | `state-overview.explainer.json` | `state-overview.html` | explainer (current content) | always |
| Deployment ownership | `state-deploy.architecture.json` | `state-deploy.html` | architecture | deploy evidence found |
| Delivery workflow | `state-delivery.workflow.json` | `state-delivery.html` | workflow | CI config or workflow installed |
| Agent tool-call loop | `state-agents.workflow.json` | `state-agents.html` | workflow | workflow installed |
| Incident runbook | `state-incident.workflow.json` | `state-incident.html` | workflow | workflow installed |

A page that is not built appears on the map as a plain (non-drilldown) node saying why ("no deployments found").

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S0 | Spike: Archify multi-page navigation | `.project/analysis/2026-12-09-state-multi-page-spike.md`, scratch fixtures (not committed) | 0 code | — | — | no: needs the installed package and judgment on results | — |
| S1 | Page writer and ownership | `facts-gather.mts`, `facts-gather.test.mts` | 150 | S0 | — | no: shared contract every later scope uses | — |
| S2 | Report map and Overview split | `facts-pages.mts` (new), `facts-pages.test.mts` (new), `facts-gather.mts` (wire-up) | 250 | S1 | — | no: defines the page contract S3–S5 plug into | — |
| S3 | Deployment ownership collector | `facts-deploy.mts` (new), `facts-deploy.test.mts` (new) | 350 | S2 | S4, S5 | yes: disjoint new files, pure parser, clear test exit | standard |
| S4 | Delivery workflow collector (CI jobs and `needs`) | `facts-ci.mts` (new), `facts-ci.test.mts` (new) | 300 | S2 | S3, S5 | yes: disjoint new files, pure parser, clear test exit | standard |
| S5 | Agent loop and incident runbook pages | `facts-pages.mts`, `facts-pages.test.mts` | 200 | S2 | S3, S4 | no: edits S2's files; run on the coordinator | — |
| S6 | Playbook, contract, reset and release | `.claude/skills/state/SKILL.md` (+ `.agents`, `.cursor`, `.opencode` mirrors), `ai-framework/integrations/state-report.md`, `ai-framework/templates/project/reports/README.md`, `bundle-sync.mts`, `bundle-sync.test.mts`, `workflow-doctor.mts` (if it names report files), `CHANGELOG.md`, `VERSION` | 200 | S3, S4, S5 | — | no: cross-cutting, needs all pages known | — |

Source files touched: about 13, plus 3 playbook mirrors and the release pair. At the top of big-batch (see Risks).

## Exit criteria per scope (machine-checkable, ≥1 per scope)

Shorthand: `T=node --experimental-strip-types --disable-warning=ExperimentalWarning --test`,
`AX=ARCHIFY_UPDATE_CHECK_DISABLED=1 node .project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs`.

### S0 — Spike: Archify multi-page navigation
- In a scratch folder, hand-written fixtures: one architecture map with `drilldowns` to a workflow child and an explainer child,
  and the children. `$AX validate architecture map.json --json`, `$AX validate workflow child.json --json`,
  `$AX validate explainer overview.json --json` each exit 0.
- `$AX deliver …` for each child, then the map, exit 0, and each writes `<name>.delivery.json`.
- Answers recorded in the spike note (`test -f .project/analysis/2026-12-09-state-multi-page-spike.md`):
  (a) does `validate` require a drilldown target to exist on disk (decides delivery order); (b) does a workflow child
  opened from the map show a working Back via `?from=`; (c) does a drilldown with no `diagram_type` open an explainer page;
  (d) does `deliver` overwrite its own earlier output and receipt in place.
- Stop rule: if (b) fails, workflow pages get a "Report map" node that drills back instead; if (a) blocks, deliver children
  first. Either is recorded as a deviation, not a re-shape.

### S1 — Page writer and ownership
- `writeReport` accepts exactly the six draft names in the table (allow-list, not a looser regex); any other name still throws.
- Ownership of each draft is proved by its own `<page>.delivery.json` `specification.sha256` or its `.written-sha256` marker;
  the existing `report-not-owned` message names the page.
- `$T ai-framework/scripts/facts-gather.test.mts` exit 0, with new cases: each allowed name; a foreign name; one page owned and
  another not (only the unowned one refuses); symlinked receipt refused.
- `--explainer` keeps working as an alias that writes the Overview, so existing callers do not break.

### S2 — Report map and Overview split
- New `--pages` option writes every buildable draft in one run and prints one line per page (written or skipped with reason).
- Map draft: one node per page; built pages carry a single drilldown to their HTML; unbuilt pages carry the reason as sublabel;
  `layout.mode: "auto"`; all labels pass through the existing `clean()`; IDs generated (`p1`, `p2`…), never from names.
- Overview draft is byte-identical to today's `--explainer` output for the same facts (snapshot test).
- `$T ai-framework/scripts/facts-pages.test.mts ai-framework/scripts/facts-gather.test.mts` exit 0.
- `$AX validate architecture` on the map draft from this checkout exit 0 (run by the scope, output quoted in hill.md).

### S3 — Deployment ownership collector
- Reads only, bounded and symlink-refusing (reuse `facts-project.mts` helpers): `Dockerfile*`, `compose*.y*ml`/`docker-compose*.y*ml`,
  `fly.toml`, `vercel.json`, `netlify.toml`, `render.yaml`, `app.yaml`, `Procfile`, k8s manifests under `k8s/`, `deploy/`, `charts/`
  (kind, name, image only), and CI jobs whose name or step mentions deploy (from S4's parse, passed in, not re-read).
- Groups: platform → service → stateful dependency (compose `depends_on`, image names matching a fixed list such as postgres, redis).
  Unknown owner is shown as "owner not recorded", never guessed.
- No deploy evidence → fact `unconfigured` ("No deployments found"), no page.
- Any construct not understood (templated values, anchors) → `stale` with count, never dropped silently.
- `$T ai-framework/scripts/facts-deploy.test.mts` exit 0, covering: none found; compose with db; fly + vercel together;
  templated Helm values (stale); credential-shaped env values never copied (reuse `credentialShaped`); symlink refused;
  budget hit gives "at least".

### S4 — Delivery workflow collector
- Bounded, line-based reader for `.github/workflows/*.y{a,}ml` (and `.gitlab-ci.yml` stages, names only): workflow name, `on:` triggers,
  job ids and `needs:` edges, `environment:` names. No YAML library, no expression evaluation; `${{ }}` text becomes inert.
- Graph: trigger → jobs in `needs` order → environments. Matrix and reusable workflows are nodes marked "expands at run time".
- Where the workflow is installed and no CI exists, the page shows the workflow's ship gates only (from `overview.md` gate matrix names).
- `$T ai-framework/scripts/facts-ci.test.mts` exit 0, covering: single job; fan-in `needs` list (both flow and block form);
  anchors and aliases (stale); 100-job budget; a job id shaped like a credential is redacted.

### S5 — Agent loop and incident runbook pages
- Agent loop: phase skills → dispatched agents (from `ai-framework/workflow/relations.toon` and `.project/relations.toon`) →
  permission gate (counts of allow/deny entries from `.claude/settings.json` only; never `settings.local.json`) → hooks (event names
  from the wiring template) → confirmation gate. Names only, no rule text.
- Incident runbook: the hotfix and bug-fix columns of the adaptive gate matrix as steps; project runbook docs
  (`RUNBOOK*.md`, `docs/runbook*`, `docs/incident*`) listed by path as sources, not parsed.
- Every node has a `source:` id pointing at its evidence file.
- `$T ai-framework/scripts/facts-pages.test.mts` exit 0 with cases for both pages, including `settings.local.json` present and
  never read (fs spy).
- `$AX validate workflow` on both drafts from this checkout exit 0.

### S6 — Playbook, contract, reset and release
- `/state` Step 3 runs `--pages`; Step 4 validates **every** draft before delivering any (all-or-nothing); delivers children first,
  map last; reports `state.html` as the entry. Layout repair: when a passing architecture receipt reports
  `visualReviewRecommendation.signals.resolvedCrossovers`, the playbook re-runs the collector with the repair hint, never hand-edits.
- `bundle-sync` reset iterates the page list, each proved by its own receipt; legacy `state.html` explainer delivered by an older
  version is still recognised by hash.
- `$T ai-framework/scripts/bundle-sync.test.mts` exit 0 with a multi-page reset case (one page edited by hand is kept, others removed).
- `node ai-framework/scripts/setup-validator.mts` exit 0; `node ai-framework/scripts/graphify-relations.mts --check` exit 0;
  `node ai-framework/scripts/graphify.mts --check` exit 0.
- Full suite `$T ai-framework/scripts/` exit 0.
- Manual: run `/state` end to end on this checkout and on one installed project; open `state.html`, drill into each page and back.
- `CHANGELOG.md` and `VERSION` updated through `ai-framework/scripts/changelog.mts` (minor bump).

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| Workflow pages have no authored Back (`parentHref` not in workflow schema) | S0, S2 | yes (S0) | `?from=` runtime; fallback map node inside each workflow |
| Partial delivery leaves a map linking missing pages | S6 | no | Validate all, then deliver children first and map last; a failed child delivery leaves the previous map in place |
| Real CI and deploy files break naive parsers (anchors, matrices, templating) | S3, S4 | no | Line-based subset, budgets, `stale` with counts; fixtures from real repos |
| Secrets in env blocks of compose and CI | S3, S4 | no | Never copy values, names only; `credentialShaped` on every label |
| Bundle's own checkout has no deployments or app CI deploy | S2 | no | Map shows "no deployments found"; agent loop, delivery and incident pages still build |
| Appetite at the top of big-batch (~13 source files + mirrors) | all | no | S3 and S4 are self-contained new files; if S6 grows past plan, split reset into a follow-up release |
| Reset over many receipts widens the one `.project/` exception | S6 | no | Same pinned-descriptor rules per file ([[pin-the-descriptor-you-hashed-before-removing-or-replacing]]) |
| Archify 3.3.0 lacks 3.3.5 planarized layouts, so maps may cross lines | S2, S6 | no | Auto layout plus the repair step; pin bump stays a separate decision |

Rules folded in: `ai-framework/rules/` security and report rules (bounded reads, symlink refusal, never run project code,
never read secret files) apply to S3–S5 and are part of their test lists above.

## Parallel dispatch plan

- Serial: S0 → S1 → S2 on the coordinator.
- Then S3 and S4 in parallel (subagents, `standard` model, disjoint new files) while the coordinator does S5.
- S6 last on the coordinator, after all three land.
- Write scripts and tests run on the Mac (Remote Control session), not the cloud mount.

## Later tracks (own plans, after Track A ships)

- **Track B — Dependency star map** (small-batch): spike that `code-analysis prepare` on a fixture repo runs no project code
  (no `tsconfig` plugins, no build scripts, no network); then a map node linking `repo.analysis.html`. Lifts the
  "never `code-analysis`" rule in the state contract for `prepare` only.
- **Track C — API request chain** (big-batch, AI-prompt): model-traced sequence with a `source:` on every step, labelled
  "proposed, not observed"; golden eval case at `.project/evals/datasets/` and `/critique` before its bet.

## Living-spec deviations log

- 2026-12-09 S0: the Overview (explainer) has no in-page Back; explainer pages lack `resolveParentHref` and allow only HTTP(S)
  links. Readers return with the browser's Back. Workflow pages do get Back through `?from=`, so no fallback node is needed.
- 2026-12-09 S0: Archify does not check that drilldown targets exist; delivery order (children first, map last) is ours.
- 2026-12-09 S5: node `sources` need `meta.repository` with a 40-hex revision, which would mean reading `.git`. Evidence paths go in
  each node's `explanation` (hover text) instead. Labels are cut to 22 and sublabels to 30 characters, because Archify refuses text
  that does not fit a workflow node.
- 2026-12-09 S3/S4: run on the coordinator one after the other, not as parallel subagents. Orca is on and `ready` here, and the
  build playbook forbids a silent fallback to ordinary subagents while Orca is requested; two parser scopes do not justify an Orca run.
- 2026-12-09 S4: GitLab CI is not read (GitHub Actions only), and a project without CI gets no delivery page ("No CI workflows
  found") rather than a page of the workflow's ship gates; the incident page already draws those gates.
- 2026-12-09 S3: CI jobs that deploy to a named environment form their own "CI deploy environments" group; they are not wired to
  services, because nothing in the files says which service a job deploys. A root Dockerfile counts only when nothing else is found.
- 2026-12-09 S6: layout repair is report-only. Archify's repair edits node positions in the draft, but drafts are collector output that
  `/state` never hand-edits, and every page uses auto layout; the playbook names a crossing-lines signal instead. The reports README in
  this checkout already differed from the template and was left alone.
- 2026-12-09 S6: the manual browser check (open `state.html`, drill into each page and back) was not run: the browser pane refused both
  `file://` and a loopback server. The run on an installed project was not done either, to avoid writing into another repository.

---

# Plan: Track B (dependency star map), 2026-12-10

**Appetite**: small-batch. Gates are taken as the owner's pre-approved recommended picks (2026-12-10, "Run through, recommended
picks"). Spike S0 passed: `.project/analysis/2026-12-star-map-spike.md`. `T` = `node --experimental-strip-types
--disable-warning=ExperimentalWarning --test`. No build, typecheck or lint command exists.

**Facts from the spike that shape the scopes**
- `archify code-analysis prepare <root> --out <dir>` writes a self-contained `analysis/repo.analysis.html` (about 6 MB, no
  external resource) plus about 25 MB of JSON. Without `--ir`, `--pr` or `--config` it spawns only read-only `git` calls (and,
  for Go, `go mod edit -json` on a temp copy of `go.mod`).
- Archify drilldown links are same-folder only (`relativeHtmlHref`: no `/`). So the page must sit flat in `.project/reports/`:
  `state-star-map.html`.
- The page embeds local absolute paths (repo root, output folder) in its "re-run" hints, and quotes source lines as evidence.
  It is a local page like every other `/state` page (Git-ignored), never committed or shared as is.

**Decisions taken here (recommended picks)**
- One new script, `ai-framework/scripts/state-star-map.mts`, runs `prepare` itself. The spike's conditions are code, not
  playbook prose:
  - fixed arguments (`code-analysis prepare <root> --out <work> --locale en`), never `serve`, `start`, `--pr`, `--ir` or `--config`;
  - an allow-listed environment: `HOME`, `PATH` (and `SystemRoot`, `TEMP`, `TMP` on Windows), `ARCHIFY_UPDATE_CHECK_DISABLED=1` and
    `NODE_OPTIONS=--max-old-space-size=4096`; nothing else from the caller's environment;
  - a timeout (180 s) and an output cap.
- The work folder is `.project/reports/.state-star-map/`. The script creates it with an owner marker and refuses one it did not
  create, or a link. It copies `analysis/repo.analysis.html` to `.project/reports/state-star-map.html` through the shared
  `writeOwned`, plus a small `state-star-map.json` result (status, language, files analyzed, findings, generated at, git revision
  when readable). A failed run records its reason there and leaves any earlier page in place.
- Failure reasons are Archify's diagnostic code only when it matches `^[a-z0-9][a-z0-9/-]{0,79}$`; otherwise a fixed reason.
  No message text from Archify or the project is echoed.
- `facts-gather --pages` adds a "Dependency star map" node to the report map. It is built when `state-star-map.json` says `ok`
  and `state-star-map.html` is a regular file, and it drills down to that page. Otherwise it is a skipped node whose reason is
  the recorded failure or "not prepared (run state-star-map.mts)". The collector never runs Archify. No draft is written for
  this page, so Step 4 validates and delivers nothing new.
- The star map is opt-in per run (Step 3a of `/state`), because it costs seconds to minutes and 30 MB of disk. bundle-sync does
  not reset it.
- The Archify pin stays at v3.3.0 (pitch decision 4).

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| B1 | Star map runner | `ai-framework/scripts/state-star-map.mts` (+ test) | ~220 | — | B2 | no: Orca is `ready` here, and a two-file scope does not justify an Orca run (same as Track A S3/S4) | — |
| B2 | Map node | `facts-pages.mts`, `facts-gather.mts` (+ tests) | ~80 | — | B1 | no (as B1) | — |
| B3 | Playbook, contract, release | `.claude/skills/state/SKILL.md` (+ `.cursor` byte copy), `ai-framework/integrations/state-report.md`, `shipped-files.txt` | ~60 | B1, B2 | — | no: real Archify run on this Mac | — |

## Exit criteria per scope (machine-checkable)

**B1**
- `T ai-framework/scripts/state-star-map.test.mts` exit 0, with tests that:
  - the spawned command and arguments are exactly the fixed list, and the environment holds only the allow-listed keys even
    when `GH_TOKEN`, `GITHUB_TOKEN`, `ARCHIFY_GO` and `GIT_DIR` are set in the caller's environment;
  - a work folder without the owner marker, or a link in its place, is refused and nothing is spawned;
  - a non-zero exit, a timeout, unparsable output and an Archify `error` status each record a bounded reason and keep the
    earlier page;
  - a hostile diagnostic code is replaced by the fixed reason;
  - a user's own `state-star-map.html` is refused (`report-not-owned`).
- `grep -c "process.env" ai-framework/scripts/state-star-map.mts` is 0 (the environment comes through `deps`).

**B2**
- `T ai-framework/scripts/facts-pages.test.mts ai-framework/scripts/facts-gather.test.mts` exit 0, with tests for the built
  node (drilldown `state-star-map.html`), the skipped node with the recorded reason, the "not prepared" node, and no draft
  written for this page.

**B3**
- Live, in a clean clone of this branch with Archify linked in: `node ai-framework/scripts/state-star-map.mts --root <clone>
  --apply` exit 0, then `facts-gather.mts --root <clone> --pages` writes a map whose star map node drills down, and Archify
  `validate architecture` on that map exits 0.
- `git check-ignore -q .project/reports/state-star-map.html` and `.project/reports/.state-star-map/` exit 0.
- `cmp .claude/skills/state/SKILL.md .cursor/skills/state/SKILL.md` exit 0.
- `node ai-framework/scripts/docs-links.mts ai-framework/integrations .claude/skills/state` reports 0 broken links.

## Risks

| Risk | Scope | Spike? | Mitigation |
|------|-------|--------|------------|
| A large tree (or a nested worktree) runs out of the default heap | B1 | done (S0) | fixed 4 GB heap; a crash is a recorded reason, not a failed `/state` |
| Another process edits files during the run (`extract/source-changed`) | B1 | done (S0) | recorded reason; rerun |
| Archify's own `rmSync` of `analysis.previous` inside the work folder | B1 | no | it only ever acts inside our marked folder |
| The page shows source lines and local paths | B3 | no | stated in the contract; Git-ignored like every `/state` page |
| A Go project needs `go` on `PATH` | B1 | no | `extract/go-unavailable` becomes the recorded reason |

## Dispatch plan

All three scopes run on the coordinator, one after another (Orca is `ready`; no silent fallback to ordinary subagents).
- 2026-12-10 B3 (Track B): the spike's "never `--config`" became "only the script's own config". In a clean clone a run with no config
  analyzed 337 files, because Archify does not honour `.gitignore` and mapped the installed Archify package itself. On this checkout it
  ran out of memory even at 8 GB, because the TypeScript adapter captured about 10k eval-run `.ts` copies. The script now writes
  `analysis-config.json` into its marked work folder: Archify's bundled default excludes, read from the pinned package because a config
  array replaces the default one, plus the workflow's own folders. The project still cannot supply a config, and nothing but `exclude`
  is set, so `duplicates`/jscpd stays off. Result: 95 files in 3.7 s (clean clone) and 7.8 s (this checkout).
- 2026-12-10 audit (Track B): the B1 exit criterion "a user's own page is refused (`report-not-owned`)" is met as the recorded reason `page-not-owned` (the shared writer's `report-not-owned` message is mapped to a fixed reason; Archify-style text is never recorded).
- 2026-12-10 audit (Track B): Archify now writes only into a fresh `mkdtemp` run folder inside the marked work folder, pinned and
  re-checked around the spawn, because the security review showed a shipped work folder with a copied marker and an `analysis`
  symlink could steer Archify's writes outside it. The plan's single fixed work folder as `--out` is replaced by this.
