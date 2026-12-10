# Configuration

← [Back to README](../../README.md)

Runtime, model routing and Orca multi-agent settings, all read from the project-root `ai-workflow.toon`.

## Choose the script runtime

Scripts use Node by default. Workflow settings live in the project-root `ai-workflow.toon`, which holds no
secrets and is the file the workflow reads for them (never `.env`). Copy
[ai-workflow.example.toon](../templates/ai-workflow.example.toon) to `ai-workflow.toon`. A project that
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
(see [Checking a project without running its code](untrusted-projects.md)).
Orca multi-agent dispatch is off unless `integrations.orca.multiAgent` (legacy `AI_WORKFLOW_ORCA_MULTI_AGENT`) is `true` (see
[Orca mode](#orca-mode-multi-agent) below); any other value keeps the normal workflow.
Run scripts as `node ai-framework/scripts/<name>.mts` on Node 22.18 or later. Node 22.12–22.17 requires
`--experimental-strip-types --disable-warning=ExperimentalWarning` before the script path;
the shipped hooks include these flags. A Node launch with `AI_WORKFLOW_RUNNER=bun` starts Bun
for the same TypeScript entry. See [Runtime details](../scripts/runtime/README.md)
and [upgrading existing installs](versioning-and-sync.md).

## Model configuration

`ai-workflow.toon` (`schemaVersion: 3`) carries a `models` block that maps each vendor's capability
profile (`fast`, `standard`, `deep`) to a model id. Copy
[`ai-framework/templates/ai-workflow.example.toon`](../templates/ai-workflow.example.toon)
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
[`ai-framework/integrations/harnesses.md`](../integrations/harnesses.md).

## Orca mode (multi-agent)

*Automatic start added in 2.20.0, 2026-10-08. Proven live for Claude Code only.*

Orca mode lets one agent (the coordinator, for example Claude) hand scopes to other agents (Codex, OpenCode) running
in [Orca](https://www.onorca.dev). It is off by default; with it off, every phase runs exactly as before, silently.

**Turn it on**

1. Install the Orca app and the worker CLIs you want (`codex`, `opencode`), and make sure `orca` on your `PATH` is the real binary.
2. In `ai-workflow.toon`, set `integrations.orca.multiAgent: true` under `schemaVersion: 3` (or set the `AI_WORKFLOW_ORCA_MULTI_AGENT` environment variable).
3. In the same file, set `integrations.orca.enabled: true` and choose the workers and coordinator-to-worker roles; see
   [ai-workflow.example.toon](../templates/ai-workflow.example.toon). No separate `.project/orchestration.json` is needed. The earlier flat `engines` / `orchestration` layout (schemaVersion 1) is no longer loaded; `config-migrate.mts --force` does not convert it: it replaces the unsupported v1 file with one built from the legacy JSON files or the defaults and keeps a backup, so re-apply the old values by hand (`engines.orca` is now `integrations.orca.engine`, `orchestration.*` is now `integrations.orca.*`).
4. Restart nothing: the Claude Code hook in [hooks.json](../hooks/hooks.json) is picked up from `.claude/settings.json`.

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
and see "Surviving Orca updates" in [Orca vendors](../integrations/orca-vendors.md#surviving-orca-updates) for what is
tolerated, what still fails closed, and how to add the new shape as a test.

**Scopes that need an MCP server.** In `/plan`, a scope that needs an MCP server declares `needs: mcp:<id>, ...` (ids from
`integrations.mcp`). Orca then sends it only to a vendor whose fresh `access.json` row (under 24 hours old, newer than the
toon) is `connected` for every needed server. When no worker qualifies and the coordinator does, the coordinator runs the
scope itself, recorded in the ledger and ended with `orca-run.mts coordinator-done`; otherwise the dispatch stops with the fix.
Today no worker qualifies yet (worker access is proven per vendor and none is proven), so every MCP scope runs on the
coordinator or stops. `/build` reruns `mcp.mts check`, with your approval, when a planned scope has `needs`. See
[MCP routing](../integrations/orca-vendors.md#mcp-routing).

**Limits.** Workers share your checkout, so check each worker's diff; only Claude Code triggers the automatic check today
(Codex, OpenCode and Cursor triggers, and a start block inside each phase skill, are later work); a hook entry copied
without the `AI_WORKFLOW_RUNNER=node` prefix can fail open if the configured runner is missing. Details, exit codes and
the full decision table: [Orca vendors](../integrations/orca-vendors.md#automatic-start-every-workflow-phase).

