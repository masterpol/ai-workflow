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

Run 2026-12-08 with native subagents (`orca=normal`); reports in `critique-reports/`. Dispositions are the owner's, at the bet.

| ID | Perspective | Severity | Type | Finding | Disposition |
|----|-------------|----------|------|---------|-------------|
| S1 | skeptic | high | rabbit hole | Access rows come from the coordinator's checkout and home; Claude local scope is keyed by project realpath and untracked `.mcp.json` is absent from worktrees | Acknowledged at bet: carried to /plan as a risk |
| S2 | skeptic | high | rabbit hole | `resolveAssignment` rotation, resume, ledger reason vocabulary, per-server exclusion and empty-pool coordinator fallback are unspecified | Acknowledged at bet: carried to /plan as a risk |
| S3 | skeptic | medium | rabbit hole | 09b sync/remove can leave `access.json` rows for servers no longer in the toon; staleness is by time only | Acknowledged at bet: carried to /plan as a risk |
| H1 | historian | high | missed knowledge | `retry-only-on-positive-proof-of-a-clean-failure`: `mcp-unavailable` may free a task only with positive proof | Acknowledged at bet: carried to /plan as a risk |
| H2 | historian | high | missed knowledge | `a-load-balancer-that-never-charges-a-failed-launch-picks-it-forever` | Acknowledged at bet: carried to /plan as a risk |
| H3 | historian | high | missed knowledge | `orca-workers-differ-from-the-coordinator-environment`: workers may reuse the coordinator checkout, against the pitch's premise; probe in the worker env | Acknowledged at bet: carried to /plan as a risk |
| H4 | historian | high | missed knowledge | `the-mcp-access-check-reads-vendors-and-never-grants-on-doubt`: probe in the worker's environment | Acknowledged at bet: carried to /plan as a risk |
| H5–H8 | historian | medium | missed knowledge | least-load composition, recheck under claim lock, unproven ownership after refused launch, slot cap on rotation | Acknowledged at bet: carried to /plan as a risk |
| A1 | appetite | medium | scope | 16 files projected (cap 15), about 800 lines; fold the access read into `orca-dispatch.mts` to fit | Acknowledged at bet: carried to /plan as a risk |
| X1, X2 | cross-pitch | high | sequencing | `mcp.mts` and the build gate: pitch says after A1, `plan-a2.md` says after A2a or A2b | Acknowledged at bet: carried to /plan as a risk |
| X3–X8 | cross-pitch | medium | sequencing | `writeMcpSection` split, `access.json` schema freeze, `mcp.md`, release files, relations and shipped list, 06 syncs | Acknowledged at bet: carried to /plan as a risk |

## Bet decision

- [x] **Bet** (2026-12-08): owner chose Bet over the recommended Re-shape. Every critique finding is acknowledged and carried to
  `/plan` as a risk with an owner: S1/H3/H4 (worker environment and worktree fact) and S2/H1/H2/H7/H8 (retry, rotation and
  ownership) need a decision or spike in `/plan` before any dispatch code; S3, H5, H6 fold into exit criteria; A1 is answered by
  putting the access read in `orca-dispatch.mts`. Sequencing (X1, X2, X6): `/plan` and build start after 09b ships its remaining
  tracks (the owner asked for 09b first, then 10). The open "only Claude can report `connected`" question is decided in `/plan`.
