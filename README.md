# Portable AI Development Workflow

A self-contained, tool-agnostic bundle of a ShapeUp-style, 5-phase AI development pipeline —
specialized subagents, coding/security rules, a persistent traversable knowledge graph,
hill-chart progress tracking, and cost-aware model routing. Works with **Claude Code, OpenCode,
Codex, and Cursor** — install once, open with whichever tool you have.

## Concepts (read this first)

- **Phases, not chat.** Work moves through named phases — `/shape → /critique → /plan → /build →
  /audit → /ship-pitch`, with `/cooldown` every 5 ships — instead of open-ended conversation. Each
  phase has a playbook, a purpose, and (for most) a confirmation gate.
- **Confirmation gates.** A gated phase always ends with **Approve / Revise / Back / Stop** —
  the AI never auto-advances through one. Which phases are gated adapts to the work's size
  (small-batch / big-batch / bug-fix / hotfix) — see the gate matrix in
  `ai-framework/workflow/overview.md`.
- **Subagents are role prompts, not magic.** `.claude/agents/*.md` are canonical prompts (e.g.
  `security-reviewer`, `code-reviewer`, `ux-reviewer`, `architect`). A harness with native
  subagent dispatch runs them in parallel; one without just opens the file and adopts it as a
  focused pass. Full roster: `ai-framework/integrations/harnesses.md`.
- **Rules are stack-agnostic on purpose.** `ai-framework/rules/*.md` (17 files) hold universal
  principles with placeholders instead of a named framework. `/setup` fills those placeholders
  with your actual stack's conventions and writes the result to `.project/rules/` — the
  portable rule files themselves never get edited per-project.
- **The knowledge graph is real, not a folder of notes.** `.project/knowledge/` holds
  `decisions/`, `patterns/`, `entities/`, `issues/` entries with frontmatter ids/tags/links.
  [Graphify](https://github.com/Graphify-Labs/graphify), run through [uv](https://docs.astral.sh/uv/),
  turns that plus your code and docs into one graph (`graphify-out/graph.json`) every phase can
  query with `node ai-framework/scripts/graphify.mts query "<question>"`. Install uv once, then run
  `node ai-framework/scripts/graphify.mts setup` — see
  [Knowledge Graph](ai-framework/docs/knowledge-graph.md).
- **One entry file per vendor.** Each tool reads its root entry file at session start.
  Claude Code reads `CLAUDE.md`. OpenCode, Codex and Cursor read `AGENTS.md`.
  On the copy-to-root route, the entry file starts setup when `.project/` is missing.
- **Generated and canonical data stay separate.** `.project/` is a scaffold for both generated
  context/rule companions and canonical project records such as pitches, designs, and knowledge
  entries. Only generated outputs — project specifics, `.project/rules/*`, and
   `graphify-out/graph.json` + `index.md` — should be regenerated instead of hand-edited.
- **Token usage by pitch and vendor, offline.** `node ai-framework/scripts/token-tool.mts install` fetches a pinned,
  checksum-checked [ccusage](https://github.com/ryoppippi/ccusage) into the git-ignored `.project/tools/` (no npm, no install
  scripts); `verify` re-hashes it offline; `report` runs it with `--offline` and telemetry off over your agents' local logs,
  for usage numbers only (tokens, cost, model, session id, time; never prompts, responses or credentials). Sessions are
  tied to a pitch only through the exact session id in the session ledger the capture hooks write, so attribution starts
  at the first ledger entry and older usage shows as `(unattributed)` with its dates. Claude is filtered to this project;
  Codex and OpenCode cover the machine; Cursor is not tracked (it keeps no local token log). The page,
  `.project/reports/tokens.html`, is rendered by Archify and lists what the numbers leave out. The older post-agent
  collector still runs until it is retired. See [Token Consumption](ai-framework/docs/token-consumption.md).
- **A snapshot of where the project stands.** `/state` gathers facts (installed version, active pitches, knowledge
  counts, installed skills, deploy files, CI workflows, the workflow's agents and gates) from a fixed list of project files and
  renders a multi-page report with the [Archify](https://github.com/tt-a1i/archify) skill, which you install per checkout.
  The entry, `.project/reports/state.html`, is a report map that drills down to the Overview, Deployment ownership
  (Compose, Fly.io, Vercel, Netlify, Render, App Engine, Procfile, Kubernetes, Helm, Dockerfile, CI environments),
  Delivery workflow (GitHub Actions jobs and their `needs`), Agent tool-call loop (phase skills, dispatched agents,
  permission counts, hook events) and Incident runbook (hotfix and bug-fix gates, runbook docs); a page with no evidence
  stays on the map with its reason. `node ai-framework/scripts/facts-gather.mts --pages` writes the drafts, and every
  output stays in the git-ignored `.project/reports/`. Every fact carries a status (observed, proposed, stale,
  unavailable, unconfigured) and the file it came from; readers keep names and counts only. Without Archify it stops
  after the facts and prints the install command. See [State report](ai-framework/integrations/state-report.md).
- **History stays small.** After a pitch ships, `/pitch-compress` extracts what is worth keeping into the knowledge
  graph and `.project/done-work.md`, archives the pitch byte-for-byte outside `.project/pitches/`, and deletes the
  original only after you approve a specific preview. The archive can restore it.
- **External skills stay out of Git.** `/add-skill` installs one verified skill (for example from skills.sh) for every
  vendor, with an explicit scope and workflow phases. Project installs add `.gitignore` rules for
  `.project/skills/packages/` and each skill's wrapper folders in the same step, and the doctor's
  `.gitignore (skill packages)` check fails when a rule is missing. See [Skills](ai-framework/integrations/skills.md).
- **One MCP server list for every vendor.** The servers a project expects live under `integrations.mcp` in
  `ai-workflow.toon` (names only, no secrets). `/manage-mcp` walks `node ai-framework/scripts/mcp.mts`: `list` and
  `check` show which vendor can reach which server, `sync` adopts hand-added servers and removes deleted ones, `find`,
  `inspect` and `install` add servers from the official MCP registry, and `connect` shows how to fix one that is not
  connected. Every write has a preview and needs your approval. See [MCP servers](ai-framework/integrations/mcp.md).
- **Orca mode is opt-in.** With `AI_WORKFLOW_ORCA_MULTI_AGENT=true`, workflow phases check that Orca can launch
  workers and stop to ask if it cannot. Off by default; see [Orca mode](#orca-mode-multi-agent).

## Set up

- **Folder-in-project.** Put the `ai-workflow-portable` folder directly inside your project. Open the
  project in your AI tool and ask it to “read `ai-workflow-portable/SETUP.md` and set up the workflow.”
  Setup checks the project before copying files and can tell a new project from an existing one.
- **Copy-to-root.** Copy this bundle's contents to your project root and open the project in your AI tool.
  Setup starts automatically, reports `unclear` and asks whether the project is new or existing.
  If setup does not start, ask it to “read `SETUP.md` and set up the workflow.”

See [Set up](ai-framework/docs/setup.md) for the steps, OpenCode model setup and verification.

The copied `AGENTS.md` and `CLAUDE.md` still describe this bundle in their "Project specifics" section. Setup replaces
that section with your project's own. Check the result with `node ai-framework/scripts/setup-validator.mts`: it fails an
install that kept the bundle's description, and a context, entry or status file that is a link, a special file or over
1 MiB. Your project can keep its own `SETUP.md`. See [Setup Validator](ai-framework/docs/setup-validator.md).

For a new project, setup opens the `/project-kickoff` interview about purpose, users and first behaviors.
On approval, kickoff writes the project definition, context and entry-file specifics, plus applicable rules,
decisions, requirements and follow-ups, and a short `README.md` when the project has none. With a technology choice it also leaves a `first-version` draft for
`/shape`. An interrupted interview starts over. Setup may offer recovery after a partial publication.

## Checking a project without running its code

The setup validator and workflow doctor read a project's files. This is what they and workflow-started Bun do not run:

- **Bun settings.** Workflow-started Bun script, eval and build commands use the bundle's empty Bun and TypeScript
  configs, skip automatic `.env` loading and disable automatic package installation. They skip the project's preloads
  and TypeScript path settings, and Bun scripts no longer receive variables from the project's `.env` files.
- **Bun macros.** The setup validator and workflow doctor never give project source to Bun's parser. Under Bun, or on
  a Node version without type stripping, they report files as not parse-checked. This is a warning: it does not block,
  and those files are not counted as parsed. For syntax checks, set `AI_WORKFLOW_RUNNER=node` and use a Node version
  that supports type stripping.
- **The project's Graphify script.** The doctor runs the Graphify script that ships beside it.
- **OpenCode plugins.** The doctor checks OpenCode adapters from their files. The live check,
  `--live-opencode`, can run the project's plugins and leave an OpenCode service running: use it only in a project you
  trust.

To check a tree you do not trust, start a trusted copy of the workflow script with Node. Set
`AI_WORKFLOW_RUNNER=bun` for the isolated Bun launch or `AI_WORKFLOW_RUNNER=node` to stay on Node. Use
`--fix` and `--live-opencode` only in a trusted project. Repair refuses linked or non-regular templates.

**Not covered.** A project whose own workflow scripts, hooks or harness settings are hostile, because those are the
code being run. A direct `bun <script>` command still loads the working folder's `bunfig.toml` preload and `.env`
before workflow code runs, and its path mappings can replace the script. Your own process environment still applies:
Node honors `NODE_OPTIONS`, and Bun honors `BUN_OPTIONS`, including a preload named there. Tools the workflow calls by
bare name are found through `PATH`. This protection does not make a tree safe to build or test.

Checked with Bun 1.4.5 and OpenCode 2.4.2 on macOS only. See [Workflow Doctor](ai-framework/docs/workflow-doctor.md)
and [Setup Validator](ai-framework/docs/setup-validator.md).

Sync, including the preview, runs the project's own skill-sync script. Use it only on trusted projects.
It does not make an untrusted project safe. To get these link fixes, run
`node "/path/to/new-release/ai-framework/scripts/bundle-sync.mts" --source "/path/to/new-release"`
from the project root. The project's own 2.64.0 tool lacks these fixes.
Sync stops if `.project` or `.project/.bundle-sync.json` is linked or has the wrong file type, or if a
source folder below the source root or a directly read source file is linked. A linked source root
still works, and linked leaf files in synced folders are still skipped.

## Choose the script runtime

Scripts use Node by default. Workflow settings live in the project-root `ai-workflow.toon`, which holds no
secrets and is the file the workflow reads for them (never `.env`). Copy
[ai-workflow.example.toon](ai-framework/templates/ai-workflow.example.toon) to `ai-workflow.toon`. A project that
still has the older `ai_workflow_env.json` or `.project/orchestration.json` is moved over by
`node ai-framework/scripts/config-migrate.mts`. To use Bun, set the runner in
`ai-workflow.toon`:

```
runtime:
  runner: bun
```

or, in the legacy file:

```json
{ "AI_WORKFLOW_RUNNER": "bun", "AI_WORKFLOW_ORCA_MULTI_AGENT": false }
```

Process environment variables override the file. Bun must be installed and available on `PATH`. With the Bun runner,
the setup validator and workflow doctor skip syntax checks and warn
(see [Checking a project without running its code](#checking-a-project-without-running-its-code)).
Orca multi-agent dispatch is off unless `integrations.orca.multiAgent` (legacy `AI_WORKFLOW_ORCA_MULTI_AGENT`) is `true` (see
[Orca mode](#orca-mode-multi-agent) below); any other value keeps the normal workflow.
Run scripts as `node ai-framework/scripts/<name>.mts` on Node 22.18 or later. Node 22.12–22.17 requires
`--experimental-strip-types --disable-warning=ExperimentalWarning` before the script path;
the shipped hooks include these flags. A Node launch with `AI_WORKFLOW_RUNNER=bun` starts Bun
for the same TypeScript entry. See [Runtime details](ai-framework/scripts/runtime/README.md)
and [upgrading existing installs](ai-framework/docs/versioning-and-sync.md).

## Model configuration

`ai-workflow.toon` (`schemaVersion: 3`) carries a `models` block that maps each vendor's capability
profile (`fast`, `standard`, `deep`) to a model id. Copy
[`ai-framework/templates/ai-workflow.example.toon`](ai-framework/templates/ai-workflow.example.toon)
and edit the ids; the example encodes the current defaults. Rules the reader enforces:

- Vendors are `claude`, `opencode` and `codex`; each vendor you list needs all three profiles.
- Each profile is an object with a required `model` and an optional `effort`
  (`low`, `medium`, `high`, `xhigh`), valid for any vendor.
- Unknown vendors, profiles and keys are reported as config problems, never ignored.
- `doctor.modelRouting: bundle` (the default) makes the doctor enforce these routes in the OpenCode
  and Codex adapters; `project` keeps a project's own routes and only checks that they are well formed.

To upgrade a `schemaVersion: 2` file, run `node ai-framework/scripts/config-migrate.mts --dry-run --root .`
to preview, then `--apply`. The conversion keeps every existing value, adds the default `models`
block and backs the original up. Per-vendor details live in
[`ai-framework/integrations/harnesses.md`](ai-framework/integrations/harnesses.md).

## Orca mode (multi-agent)

*Automatic start added in 2.20.0, 2026-10-08. Proven live for Claude Code only.*

Orca mode lets one agent (the coordinator, for example Claude) hand scopes to other agents (Codex, OpenCode) running
in [Orca](https://www.onorca.dev). It is off by default; with it off, every phase runs exactly as before, silently.

**Turn it on**

1. Install the Orca app and the worker CLIs you want (`codex`, `opencode`), and make sure `orca` on your `PATH` is the real binary.
2. In `ai-workflow.toon`, set `integrations.orca.multiAgent: true` under `schemaVersion: 3` (or set the `AI_WORKFLOW_ORCA_MULTI_AGENT` environment variable).
3. In the same file, set `integrations.orca.enabled: true` and choose the workers and coordinator-to-worker roles; see
   [ai-workflow.example.toon](ai-framework/templates/ai-workflow.example.toon). No separate `.project/orchestration.json` is needed. The earlier flat `engines` / `orchestration` layout (schemaVersion 1) is no longer loaded; `config-migrate.mts --force` does not convert it: it replaces the unsupported v1 file with one built from the legacy JSON files or the defaults and keeps a backup, so re-apply the old values by hand (`engines.orca` is now `integrations.orca.engine`, `orchestration.*` is now `integrations.orca.*`).
4. Restart nothing: the Claude Code hook in [hooks.json](ai-framework/hooks/hooks.json) is picked up from `.claude/settings.json`.

**What happens with the switch on.** Before each of the 12 workflow phases (`shape`, `shape-lite`, `critique`, `plan`,
`build`, `audit`, `ship`, `cooldown`, `fix`, `resume`, `switch`, `checkpoint`) the workflow checks that Orca can really
launch workers, using the launch gate, not the status flag.

| Result | What you see |
|---|---|
| Ready | One line, `Orca: ready (coordinator claude, workers codex, opencode)`, then the phase runs |
| Not ready | The phase **stops and asks**: `Orca requested but not ready: <reason>. Fix it, or re-invoke with orca=normal to run this phase without Orca.` There is never a silent fallback |
| `orca=normal` in your invocation | That one call runs without Orca and says so |
| Switch off or unset | Nothing is printed and nothing is probed |

**After an Orca update.** The version check is only a floor (`integrations.orca.engine`, default `>=1.4.224`), so a newer Orca is
never refused for being newer. What can still stop a phase is a change in what the Orca CLI prints. The gate reads only what it
uses and accepts the output shapes Orca is known to print, so renamed fields, a reworded guide, a missing page object or a very
large worker history do not stop it. If a phase still stops, the message names the reason (for example
`worker-identity-unavailable` or `worker-list-too-large`); run the same phase again with `orca=normal` to continue without Orca,
and see "Surviving Orca updates" in [Orca vendors](ai-framework/integrations/orca-vendors.md#surviving-orca-updates) for what is
tolerated, what still fails closed, and how to add the new shape as a test.

**Scopes that need an MCP server.** In `/plan`, a scope that needs an MCP server declares `needs: mcp:<id>, ...` (ids from
`integrations.mcp`). Orca then sends it only to a vendor whose fresh `access.json` row (under 24 hours old, newer than the
toon) is `connected` for every needed server. When no worker qualifies and the coordinator does, the coordinator runs the
scope itself, recorded in the ledger and ended with `orca-run.mts coordinator-done`; otherwise the dispatch stops with the fix.
Today no worker qualifies yet (worker access is proven per vendor and none is proven), so every MCP scope runs on the
coordinator or stops. `/build` reruns `mcp.mts check`, with your approval, when a planned scope has `needs`. See
[MCP routing](ai-framework/integrations/orca-vendors.md#mcp-routing).

**Limits.** Workers share your checkout, so check each worker's diff; only Claude Code triggers the automatic check today
(Codex, OpenCode and Cursor triggers, and a start block inside each phase skill, are later work); a hook entry copied
without the `AI_WORKFLOW_RUNNER=node` prefix can fail open if the configured runner is missing. Details, exit codes and
the full decision table: [Orca vendors](ai-framework/integrations/orca-vendors.md#automatic-start-every-workflow-phase).

## Documentation

| Topic | What it covers |
|---|---|
| [Set up](ai-framework/docs/setup.md) | Install, what setup does, OpenCode model setup |
| [Token Consumption](ai-framework/docs/token-consumption.md) | Pinned ccusage token report by pitch and vendor (offline), and the legacy collector |
| [Workflow Doctor](ai-framework/docs/workflow-doctor.md) | Diagnose and safely repair an installed workflow |
| [Setup Validator](ai-framework/docs/setup-validator.md) | Verify generated context, entry files and mirrors |
| [Testing](ai-framework/docs/testing.md) | Running the bundle's own tests |
| [Knowledge Graph](ai-framework/docs/knowledge-graph.md) | Graphify (uv) project graph: code, docs, decisions, patterns, issues |
| [Version Log & Bundle Sync](ai-framework/docs/versioning-and-sync.md) | Changelog and updating an installed project |
| [What you get](ai-framework/docs/what-you-get.md) | Bundle inventory and the read-only `workspace-report.mts --local` view |
| [One source, every vendor](ai-framework/docs/vendors.md) | Canonical sources and per-vendor adapters |
| [The pipeline](ai-framework/docs/pipeline.md) | Phases, gates and the core skills |
| [How to improve this flow](ai-framework/docs/extending.md) | When and how to extend the workflow |
| [Design notes](ai-framework/docs/design-notes.md) | Rationale and safety notes |
| [Skills](ai-framework/integrations/skills.md) | `/add-skill`: install, update, enable, disable and remove external skills |
| [MCP servers](ai-framework/integrations/mcp.md) | Server list, access check, sync, registry install, connect and `/manage-mcp` |
| [Orca vendors](ai-framework/integrations/orca-vendors.md) | Multi-agent dispatch, role pools, ledger and MCP routing |
| [State report](ai-framework/integrations/state-report.md) | `/state` pages and report map, facts contract, the pinned Archify install and what the report never reads |
