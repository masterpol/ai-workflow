# Pitch: 10-mcp-aware-routing

**Date**: 2026-12-07, updated 2026-12-08  •  **Appetite**: big-batch (depends on `09a-mcp-access-check`, shipped as 2.67.0, and on
`09b-manage-mcp` track A1, which moves the server list into `ai-workflow.toon`; build after A1 ships)
**Stack**: backend (Orca dispatch scripts), workflow docs and skills

## Problem

When a task needs an MCP server, Orca can hand it to a worker vendor that has no access to that
server. The worker gets stuck or improvises halfway through, and the run ends in a dead end instead
of going to a vendor that can do the work.

## Knowledge consulted

- [scripts/orca-dispatch.mts `resolveAssignment`, `buildAdmit`] — the place to change: the worker is
  already chosen from a role pool with `skip` for unusable members; MCP needs become another filter.
- [issues/status-dispatch-ready-false-is-not-launch-authority] — constrains: when no vendor qualifies,
  stop and ask with the reason; never fall back silently to ordinary subagents.
- [patterns/a-gate-spawns-exactly-what-it-probed] — applies: the vendor that passed the access filter is
  the vendor that is spawned; access is decided per pair (coordinator, worker), not globally.
- [issues/a-failed-stage-of-any-type-is-not-positive-proof] — applies: `unknown` access is not access.
- [decisions/opencode-agent-id-comes-from-the-installed-agent-list] — similar shape: decide from what is
  installed and observed, not from what the policy hopes.
- [issues/a-vendor-status-command-is-not-a-read-only-probe] (09a) — vendor status commands have side effects or report less
  than they seem: Codex `auth_status` means stored credentials, not a connection; OpenCode's list disagrees with its config.

## Solution sketch (breadboard, NOT wireframe)

**Places**

1. `plan.md` scope template — new optional field `needs: mcp:<server-id>, ...` per scope. Server ids must exist in the
   coordinator's `ai-workflow.toon` `integrations.mcp.servers` (09b A1); an unknown id stops the dispatch.
2. `orca-dispatch.mts` — `resolveAssignment` filters the role pool by `.project/mcp/access.json` (09a), read on the
   coordinator's checkout and passed to dispatch; workers never read the toon or `access.json` themselves.
3. `/plan` and `/build` playbooks — `/plan` asks which scopes need an MCP; `/build` reruns
   `mcp.mts check` when access data is stale before dispatching those scopes.
4. `orca-vendors.md`, `harnesses.md` — document the rule.

**Affordances**

- Scope declares `needs`. Dispatch keeps only pool members whose access is `connected` for every
  needed server.
- None qualify, but the coordinator itself has access → run the scope on the coordinator and record
  why.
- Nobody has access → stop before any work starts, with the exact fix per vendor (from part A's
  `check`), and the usual Approve / Revise / Stop choice.
- A worker that reports an MCP failure mid-task → attempt marked failed with reason `mcp-unavailable`;
  retry rotates to the next qualifying vendor, never to the same one.

**Connections**

`/plan` writes `needs` → `/build` refreshes access if stale → dispatch filters pool → spawn the
qualifying vendor, or the coordinator, or stop and ask. Never dispatch to a vendor without proven
access.

## Rabbit holes

**Resolved here** (with answer):
- No qualifying worker → coordinator if it has access, otherwise stop and ask; no silent fallback.
- Access `unknown` or `needs-approval` → treated as no access for routing.
- Server ids come from the coordinator's toon: `ai-workflow.toon` is Git-ignored and Orca worktrees do not get it (09b
  critique X4), so the coordinator resolves ids and access before dispatch.
- Refreshing one vendor is safe: since 09b A1 S2, `check --vendor <id>` replaces only that vendor's rows in `access.json`
  (09b critique X2). The file has one `checkedAt`, the time of the last `check` run.

**Open, must be decided at this pitch's shaping** (from 09a finding 7 and 09b critique X3):
- Under the current contract only Claude Code can report `connected`. A healthy Codex server is `unknown`
  (`vendor-reports-config-only`), OpenCode is `unknown` (its list disagrees with its config), Cursor is unverified. With
  "`unknown` is not access", every MCP scope would route to a Claude worker or the coordinator. Options: accept that; find a
  Codex command that really connects (none found in 09a); or add an opt-in state such as "authenticated, unverified" that
  routing may use only with the owner's per-project consent.

**Pushed to /plan as risk** (with named owner):
- Orca workers run in other worktrees and processes: a project server in `.mcp.json` reaches a worker
  only if the file is in that worktree and the worker's session trusts it. Verify with one live
  dispatch per vendor before relying on `access.json` taken from the main checkout.
- How fresh access data must be (time window, or rerun on every `/build` start).
- Non-Orca runs (Claude subagents, sequential passes): same filter, coordinator-only.

**Pushed to no-go** (deferred):
- Automatically installing a missing server for a vendor during dispatch.

## No-gos (this pitch)

- ✗ Installing or editing MCP configs or the toon's MCP list (`09b-manage-mcp` owns that).
- ✗ Inferring MCP needs from task text; scopes declare them.
- ✗ Changing load balancing beyond the access filter.

## Critique findings (auto-populated by /critique for big-batch + AI scopes)

(Not run yet: runs before this pitch's own bet, after `09b-manage-mcp` track A1 ships, because its inputs come from 09a and
A1. Inputs already known: 09b critique X3, X4, X9 in `../09b-manage-mcp/critique-reports/crosspitch.md`. Shared files with
09b: `mcp.mts`, `integrations/mcp.md`, `shipped-files.txt`, `relations.toon`, `CHANGELOG.md`, `VERSION`.)

## Bet decision

☐ **Bet** (→ /plan)  
☐ Re-shape — named gap: {…}  
☐ Pass — moved to `.project/pitches/_parked/10-mcp-aware-routing/`; reason: {…}
