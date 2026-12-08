# Pitch: 09a-mcp-access-check

**Date**: 2026-12-07 (re-shaped from `09-mcp-registry` after critique; first version kept as `pitch-v1-before-split.md`)
**Appetite**: big-batch (projected about 12 files and 1,400 LOC including tests)
**Stack**: backend (Node `.mts` scripts), workflow docs
**Order**: build after `07-archify-local-library` ships (both edit `workflow-doctor.mts`, finding X1). `09b-manage-mcp` and
`10-mcp-aware-routing` both depend on this pitch.

## Problem

A project that uses MCP servers has no record of which servers it expects, and nobody can tell which vendor (Claude Code,
Codex, OpenCode, Cursor) can actually reach which server until a task fails halfway through. Before anything installs servers
or routes work by them, the workflow needs one trustworthy, read-only answer to "who can reach what".

## Knowledge consulted

- [scripts/add-skill.mts, skill-registry.mts, skill-vendors.mts, integrations/skills.md] — vendor discovery to reuse; the
  install lifecycle itself moves to `09b-manage-mcp`.
- [patterns/a-doctor-check-stays-offline-and-the-live-check-is-its-own-command] — constrains: the doctor reads saved results and
  their age; only `mcp.mts check` probes (K1).
- [issues/a-leftover-opencode-service-stalls-the-workflow-doctor, issues/opencode-debug-config-loads-project-plugins] — a vendor
  CLI call can stall or start background work after it returns (S1).
- [patterns/opt-in-before-runtime-discovery, issues/a-probe-child-ran-a-bare-command-with-the-parent-path] — absolute-PATH
  executable resolution, sanitized child environment, forged-executable tests (K6); report each layer separately.
- [issues/a-headless-cli-follows-pwd-not-the-process-cwd] — per-vendor cwd, PWD and stdin rules (K7).
- [patterns/capture-the-real-receipt-before-designing-recovery] — capture real probe output per vendor before the parser (K8).
- [issues/a-failed-stage-of-any-type-is-not-positive-proof] — unparseable output is `unknown`, never `connected`.
- [issues/history-projections-can-leak-hidden-values] — hand-added servers may hold literal tokens; report them by name only (K3).
- [rules/security.md §9, issues/hardening-a-shared-reader-made-its-writer-destructive] — one guarded reader; refused or
  unparseable is its own outcome, never "missing" (K4).
- [patterns/untrusted-text-reaches-the-terminal-through-error-messages, patterns/allow-list-untrusted-labels-at-ingest-and-at-render]
  — vendor CLI output and server names are untrusted text (K11, K13).
- [rules/machine-data-format.md] — TOON scope test for the two data files (K12).
- Full critique: `critique-reports/` (four reports) and the table below.

## Solution sketch (breadboard, NOT wireframe)

**Places**

1. `.project/mcp/registry` (JSON or TOON per the K12 test) — Git-tracked list of the MCP servers this project expects, edited by
   hand in this pitch: server id, transport, and the vendors expected to reach it. Names only; no commands with secrets, no values.
2. `ai-framework/scripts/mcp.mts` — read-only CLI: `list` and `check`.
3. `ai-framework/scripts/mcp-vendors.mts` — per-vendor config readers (project and user scope) and probe adapters.
4. `.project/mcp/access.json` — Git-ignored, machine-local result of the last `check`.
5. `ai-framework/integrations/mcp.md` — the contract: registry fields, `access.json` schema with a version stamp and the state
   vocabulary, probe rules per vendor, and that vendor MCP configs are project instance data, never bundle-shipped (X5).
6. `workflow-doctor.mts` — offline check.

**Affordances**

- `list [--json]` — offline. Per expected server and vendor: `declared` (which config, project or user scope) or `not-declared`;
  plus hand-added servers found in vendor configs that the registry does not list, by name only.
- `check [--json] [--vendor V]` — explicit live step. For each vendor whose CLI passes the probe acceptance test, runs its own
  status command and maps the answer to one state: `connected`, `failed`, `needs-auth`, `needs-approval`, `unsupported`,
  `not-declared` or `unknown`. Each result records the scope and config that defined the server (S3), plus a fix line drawn from a
  fixed template (for example the vendor's own login command), never from echoed CLI text. Writes `access.json` atomically.
- Doctor — reads the registry and `access.json`: reports missing declarations and a stale or absent `access.json` as warnings with
  the command to run. No `.project/mcp/` at all → `info`, never `fail` (X4).

**Connections**

Human edits the registry → `list` shows which vendor configs lack a server → human fixes configs by hand (until 09b) → `check`
probes and writes `access.json` → doctor shows age and gaps offline → part B later routes on `access.json`.

## Rabbit holes

**Resolved here** (with answer):
- Doctor probing → never; doctor is offline (K1).
- Secrets → the registry holds no values; `list`, `check` and `access.json` never copy args, env or headers from any config, only
  names and states (K3).
- Unparseable, refused or oversize config → its own outcome (`config-unreadable`), never treated as not declared (K4).
- Probe output → mapped to a fixed state set; unknown shapes and quick exits become `unknown`; CLI text is never echoed raw (K11).
- Missing vendor CLI → `unknown` for that vendor, never a failure of the whole check.

**Pushed to /plan as risk** (with named owner: /plan, first scope):
- Probe spike per vendor, before any parser scope (K8): the exact status command, cwd, PWD and stdin rules (K7), real output for
  connected, failed and needs-auth, and a side-effect test in a temporary home and project (S1). A vendor with no side-effect-free
  status command is config-only, and its state is `unknown` with the reason.
- Executable resolution: absolute PATH entries only, with forged `./claude`, relative and empty PATH tests (K6).
- Same server name defined at both project and user scope: which one each vendor uses, and how the result shows it (S3).
- Registry format: TOON or JSON by the K12 test.

**Pushed to no-go** (deferred):
- Installing, connecting or removing servers → `09b-manage-mcp`.
- Routing by access → `10-mcp-aware-routing`.

## No-gos (this pitch)

- ✗ Writing to any vendor config.
- ✗ Network calls or a public-registry search.
- ✗ A new skill or slash command (no mirrors in this pitch).
- ✗ Starting MCP servers or calling their tools.
- ✗ Reading `.env` or copying any config value other than server names.
- ✗ Live probes from the doctor.

## Critique findings

Critique ran on the first version (`pitch-v1-before-split.md`, table there; reports in `critique-reports/`). Disposition for this
pitch:

- **Addressed here:** A1, A2 (split), A4 and X2 (`access.json` Git-ignored, `.gitignore` in scope), K1, K3, K4, K6, K7, K8, K11,
  K12, K13, S1, S3, X1 (ordering after 07), X4, X5, X6 (schema in `integrations/mcp.md`, fixture test).
- **Moved to `09b-manage-mcp`:** A3, K2, K5, K9, K10, K14, K15, S2, X3 (no skill or relations entry here).
- **Acknowledged:** X7 (no shared file).

## Bet decision

☑ **Bet** (→ /plan) — 2026-12-07. The owner dismissed the bet question and invoked `/plan`; recorded as the bet.  
☐ Re-shape — named gap: {…}  
☐ Pass — moved to `.project/pitches/_parked/09a-mcp-access-check/`; reason: {…}
