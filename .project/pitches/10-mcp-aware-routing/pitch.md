# Pitch: 10-mcp-aware-routing

**Date**: 2026-12-07  •  **Appetite**: big-batch (part B; depends on `09a-mcp-access-check` shipping first)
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

## Solution sketch (breadboard, NOT wireframe)

**Places**

1. `plan.md` scope template — new optional field `needs: mcp:<server-id>, ...` per scope.
2. `orca-dispatch.mts` — `resolveAssignment` filters the role pool by `.project/mcp/access.json`
   (from part A).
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

**Pushed to /plan as risk** (with named owner):
- Orca workers run in other worktrees and processes: a project server in `.mcp.json` reaches a worker
  only if the file is in that worktree and the worker's session trusts it. Verify with one live
  dispatch per vendor before relying on `access.json` taken from the main checkout.
- How fresh access data must be (time window, or rerun on every `/build` start).
- Non-Orca runs (Claude subagents, sequential passes): same filter, coordinator-only.

**Pushed to no-go** (deferred):
- Automatically installing a missing server for a vendor during dispatch.

## No-gos (this pitch)

- ✗ Installing or editing MCP configs (`09b-manage-mcp` owns that).
- ✗ Inferring MCP needs from task text; scopes declare them.
- ✗ Changing load balancing beyond the access filter.

## Critique findings (auto-populated by /critique for big-batch + AI scopes)

(Not run yet: runs before this pitch's own bet, after `09a-mcp-access-check` ships, because its inputs
come from part A.)

## Bet decision

☐ **Bet** (→ /plan)  
☐ Re-shape — named gap: {…}  
☐ Pass — moved to `.project/pitches/_parked/10-mcp-aware-routing/`; reason: {…}
