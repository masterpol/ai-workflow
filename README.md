# AI Workflow

**A portable, ShapeUp-style development workflow for AI coding agents.**

Drop it into any project and your agent stops working as an open-ended chat. Work moves through named phases
(shape, plan, build, audit, ship) with human approval gates, specialized review subagents, stack-aware coding rules
and a knowledge graph that remembers what the project has already learned. One source drives
**Claude Code, Cursor, Codex and OpenCode**, so the team can use whichever tool it has.

[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](https://github.com/masterpol/ai-workflow/blob/main/LICENSE)
[![Changelog](https://img.shields.io/badge/changelog-CHANGELOG.md-informational.svg)](https://github.com/masterpol/ai-workflow/blob/main/CHANGELOG.md)
![Node.js 22.12+](https://img.shields.io/badge/node-%E2%89%A522.12-339933.svg)
![Works with Claude Code, Cursor, Codex and OpenCode](https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Cursor%20%7C%20Codex%20%7C%20OpenCode-8A2BE2.svg)

## Why

AI agents are fast, but left alone they skip framing, forget past mistakes, review their own work loosely and drift
from one session to the next. This workflow gives them the structure a disciplined team would use:

- **Shape before you build.** Every piece of work starts with a framed problem, an appetite (how much time it deserves),
  named rabbit holes and explicit no-gos.
- **You stay in control.** Each gated phase ends with **Approve / Revise / Back / Stop**. The agent never advances on
  its own.
- **Reviews are independent.** Audits fan out to dedicated reviewers (code, security, tests, UX, i18n, evals) instead
  of the author grading itself.
- **Lessons compound.** Decisions, patterns and issues go into a queryable knowledge graph, and recurring issues are
  promoted into rules during cooldown.

## Features

- **Five-phase pipeline** with adaptive gates for small-batch, big-batch, bug-fix and hotfix work.
- **30 skills** (phase playbooks and utilities) and **16 subagent role prompts**, such as `security-reviewer`,
  `code-reviewer`, `architect`, `skeptic` and `eval-runner`.
- **17 stack-agnostic rule files** for coding, security and architecture. `/setup` fills them in for your actual stack.
- **Knowledge graph** built by [Graphify](https://github.com/Graphify-Labs/graphify) over your code, docs and
  decisions, queried before raw searches.
- **Cost-aware model routing** that maps each role to a `fast`, `standard` or `deep` model profile per vendor.
- **Project state pages** (`/state`) and an **offline token report** by pitch and vendor, rendered with
  [Archify](https://github.com/tt-a1i/archify).
- **External skills and MCP servers** managed once for every vendor, with a preview and your approval before each write.
- **Optional multi-agent mode** through [Orca](https://www.onorca.dev): a coordinator hands scopes to Codex or OpenCode
  workers.
- **Self-checking install**: a workflow doctor, a setup validator and 70+ test files.

## Supported tools

| Tool | Entry file | Phase commands | Subagents |
|------|------------|----------------|-----------|
| Claude Code | `CLAUDE.md` | `.claude/skills/` | `.claude/agents/` |
| Cursor | `AGENTS.md` | `.cursor/skills/` | `.cursor/agents/` |
| Codex | `AGENTS.md` | `.agents/skills/` | `.codex/agents/` |
| OpenCode | `AGENTS.md` | `.opencode/commands/` | `.opencode/agents/` |

The `.claude/` files are canonical. OpenCode and Codex get thin pointers to them, and Cursor gets byte copies. When a tool lacks native
commands or parallel dispatch, it opens the same playbook and runs the roles one after another, with the same gates.
See [One source, every vendor](ai-framework/docs/vendors.md).

## Quick start

**Requirements:** Node.js 22.18 or later (22.12 works with flags; Bun is optional) and one of the supported tools.
[uv](https://docs.astral.sh/uv/) is needed for the knowledge graph.

1. Get the bundle:

   ```bash
   mkdir ai-workflow-portable
   curl -L https://github.com/masterpol/ai-workflow/archive/refs/heads/main.tar.gz | tar xz --strip-components 1 -C ai-workflow-portable
   ```

   Use the archive, not a clone: a clone also carries this repository's own `.project/` records and built graph, and
   setup would treat your project as already set up. From a clone, export first with
   `git archive HEAD | tar x -C <folder>`.

2. Install it into your project in one of two ways:
   - **Folder-in-project:** move the `ai-workflow-portable` folder inside your project, open the project in your AI
     tool and ask it to "read `ai-workflow-portable/SETUP.md` and set up the workflow."
   - **Copy-to-root:** copy the bundle's contents to your project root and open the project. Setup starts on its own
     because `.project/` does not exist yet.

3. Setup scans the project, generates its context and stack-specific rules, and tells a new project from an existing
   one. A new project gets a short `/project-kickoff` interview about its purpose, users and first behaviors.

4. Verify the install:

   ```bash
   node ai-framework/scripts/setup-validator.mts
   node ai-framework/scripts/workflow-doctor.mts
   ```

5. Start your first piece of work with `/shape` (or `/shape-lite` for a small task, `/fix` for a known bug).

Full steps, OpenCode model setup and troubleshooting: [Set up](ai-framework/docs/setup.md).

## How it works

```
(brainstorm) → /shape → /critique → bet → /plan → /build → /audit → /ship-pitch
                                                            every 5 ships → /cooldown
```

| Phase | Purpose |
|-------|---------|
| `/shape` | Frame the problem, set the appetite, name rabbit holes and no-gos (`/shape-lite` for small tasks) |
| `/critique` | Red-team a big or AI-facing pitch with parallel perspective subagents before you bet on it |
| `/plan` | Split the bet into independent scopes, each with checkable exit criteria |
| `/build` | Execute scope by scope with hill-chart tracking and evidence before "done" |
| `/audit` | Parallel review: code, security, test coverage, UX, i18n, evals and cross-pitch conflicts |
| `/ship-pitch` | Reconcile the pitch with what was built, extract knowledge and compact status |
| `/cooldown` | Promote recurring issues to patterns and rules, prune knowledge and triage the backlog |

Utilities around the pipeline include `/resume`, `/switch` and `/checkpoint` for picking work back up, `/search` for
knowledge lookups, `/state` for a project snapshot and `/pitch-compress` to keep history small.

**Key ideas**

- **Subagents are role prompts.** A tool with native dispatch runs them in parallel; one without adopts each prompt as
  a focused pass. Roster and model profiles: [Harnesses](ai-framework/integrations/harnesses.md).
- **Rules stay portable.** `ai-framework/rules/` holds universal principles with placeholders. `/setup` writes your
  stack's version to `.project/rules/`, and the portable files are never edited per project.
- **The knowledge graph is real.** `.project/knowledge/` holds decisions, patterns, entities and issues. Query it with
  `node ai-framework/scripts/graphify.mts query "<question>"`. See [Knowledge Graph](ai-framework/docs/knowledge-graph.md).
- **Generated and canonical data stay apart.** Pitches, designs and knowledge entries are records you keep; project
  specifics, `.project/rules/` and the graph are regenerated, never hand-edited.

Read more in [The pipeline](ai-framework/docs/pipeline.md) and
[`ai-framework/workflow/overview.md`](ai-framework/workflow/overview.md), which holds the full gate matrix.

## Project layout

```
ai-framework/      Portable core: workflow/, rules/, scripts/, hooks/, integrations/, templates/, docs/
.claude/           Canonical skills, subagents and hooks (Claude Code)
.cursor/ .agents/  Cursor and Codex skill adapters
.codex/ .opencode/ Codex and OpenCode configuration and role adapters
.project/          Per-project records: context, rules, knowledge, pitches, runs, status
AGENTS.md          Entry point for Cursor, Codex and OpenCode
CLAUDE.md          Entry point for Claude Code
SETUP.md           Install steps the agent follows
```

Full inventory: [What you get](ai-framework/docs/what-you-get.md).

## Configuration

Workflow settings live in the project-root `ai-workflow.toon`, which holds no secrets (the workflow never reads
`.env`). Start from [ai-workflow.example.toon](ai-framework/templates/ai-workflow.example.toon). It controls:

- **Script runtime:** Node by default, or Bun with `runtime.runner: bun`.
- **Model routing:** the model id for each vendor's `fast`, `standard` and `deep` profile.
- **Orca multi-agent mode:** off by default. When on, every phase checks that Orca can launch workers and stops to ask
  if it cannot. There is never a silent fallback.
- **MCP servers:** the server names every vendor should reach, managed with `/manage-mcp`.

Details: [Configuration](ai-framework/docs/configuration.md), [MCP servers](ai-framework/integrations/mcp.md),
[Skills](ai-framework/integrations/skills.md) and [Orca vendors](ai-framework/integrations/orca-vendors.md).

## Security

- Agents never read or commit secret files such as `.env`, `credentials.json` or `settings.local.json`.
- Every write to skills, MCP servers or archived pitches shows a preview and waits for your approval.
- The setup validator and workflow doctor read a project's files without running its code, but the workflow's own
  scripts and hooks do run. Use `--fix`, `--live-opencode` and bundle sync only on projects you trust. Read
  [Checking a project without running its code](ai-framework/docs/untrusted-projects.md) before pointing the workflow
  at a tree you do not trust.
- The token report reads usage numbers only (tokens, cost, model, session id, time), never prompts, responses or
  credentials. See [Token Consumption](ai-framework/docs/token-consumption.md).

## Documentation

| Topic | What it covers |
|---|---|
| [Set up](ai-framework/docs/setup.md) | Install, what setup does, OpenCode model setup |
| [Configuration](ai-framework/docs/configuration.md) | Script runtime, model routing and Orca multi-agent mode |
| [The pipeline](ai-framework/docs/pipeline.md) | Phases, gates and the core skills |
| [One source, every vendor](ai-framework/docs/vendors.md) | Canonical sources and per-vendor adapters |
| [What you get](ai-framework/docs/what-you-get.md) | Bundle inventory and the read-only `workspace-report.mts --local` view |
| [Knowledge Graph](ai-framework/docs/knowledge-graph.md) | Graphify (uv) project graph: code, docs, decisions, patterns, issues |
| [State report](ai-framework/integrations/state-report.md) | `/state` pages and report map, facts contract, the pinned Archify install |
| [Token Consumption](ai-framework/docs/token-consumption.md) | Pinned ccusage token report by pitch and vendor (offline) |
| [Skills](ai-framework/integrations/skills.md) | `/add-skill`: install, update, enable, disable and remove external skills |
| [MCP servers](ai-framework/integrations/mcp.md) | Server list, access check, sync, registry install, connect and `/manage-mcp` |
| [Orca vendors](ai-framework/integrations/orca-vendors.md) | Multi-agent dispatch, role pools, ledger and MCP routing |
| [Workflow Doctor](ai-framework/docs/workflow-doctor.md) | Diagnose and safely repair an installed workflow |
| [Setup Validator](ai-framework/docs/setup-validator.md) | Verify generated context, entry files and mirrors |
| [Checking untrusted projects](ai-framework/docs/untrusted-projects.md) | What the checks run, what they never run, and the limits |
| [Version Log & Bundle Sync](ai-framework/docs/versioning-and-sync.md) | Changelog and updating an installed project |
| [Testing](ai-framework/docs/testing.md) | Running the bundle's own tests |
| [How to improve this flow](ai-framework/docs/extending.md) | When and how to extend the workflow |
| [Design notes](ai-framework/docs/design-notes.md) | Rationale and safety notes |

## Updating

Pull a newer release, then preview and apply the changes to an installed project from its root:

```bash
node "/path/to/new-release/ai-framework/scripts/bundle-sync.mts" --source "/path/to/new-release"
```

Sync never touches project records under `.project/` (it keeps only its own `.bundle-sync.json` there) and flags `README.md` and `SETUP.md` for manual review instead of overwriting them.
Release notes are in [CHANGELOG.md](https://github.com/masterpol/ai-workflow/blob/main/CHANGELOG.md). See [Version Log & Bundle Sync](ai-framework/docs/versioning-and-sync.md).

## Contributing

Contributions are welcome, and this repository is developed with its own workflow.

1. Open an issue describing the problem or idea before large changes.
2. Shape the change (`/shape` or `/shape-lite`), then build it on a branch.
3. Edit the canonical files in `.claude/` and `ai-framework/`, and refresh the vendor mirrors in the same change
   (see [One source, every vendor](ai-framework/docs/vendors.md)).
4. Run the checks before opening a pull request:

   ```bash
   node ai-framework/scripts/run-tests.mts
   node ai-framework/scripts/setup-validator.mts
   node ai-framework/scripts/graphify.mts --check
   node ai-framework/scripts/graphify-relations.mts --check
   ```

5. Record structural changes (a new or changed skill, agent, rule, script, template or hook) with the `changelog`
   skill, which updates `VERSION` and `CHANGELOG.md`.

See [How to improve this flow](ai-framework/docs/extending.md) and [Testing](ai-framework/docs/testing.md).

## License

Released under the [Apache License 2.0](https://github.com/masterpol/ai-workflow/blob/main/LICENSE).
