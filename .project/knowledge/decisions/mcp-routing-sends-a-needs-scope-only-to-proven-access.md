---
id: mcp-routing-sends-a-needs-scope-only-to-proven-access
type: decision
status: accepted
created: 2026-12-08
updated: 2026-12-08
tags: [mcp, orca, dispatch, routing, ledger, workflow-tooling]
related: [the-mcp-access-check-reads-vendors-and-never-grants-on-doubt, two-ownership-predicates-let-a-finished-attempt-reopen-a-gated-task, retry-only-on-positive-proof-of-a-clean-failure, a-load-balancer-that-never-charges-a-failed-launch-picks-it-forever, orca-workers-differ-from-the-coordinator-environment, a-gate-spawns-exactly-what-it-probed, status-dispatch-ready-false-is-not-launch-authority, a-vendor-status-command-is-not-a-read-only-probe]
alternatives: [unverified-authenticated-rows-qualify, time-window-only-freshness, coordinator-fallback-without-a-ledger-record, never-rotate-on-mcp-unavailable]
source: 10-mcp-aware-routing
---

# Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0)

## Summary
2.73.0 (2026-12-08). A plan scope may declare `needs: mcp:<id>, ...` (1–8 distinct server ids; anything else is
`mcp-needs-invalid`, refused before any read). Orca dispatch sends it only to a vendor with proven access to every needed server.
Needs are declared, never inferred from task text. The rule is documented in `ai-framework/integrations/orca-vendors.md` ("MCP
routing"), `mcp.md`, `1-plan.md`, `2-build.md` and the plan template. Builds on [[the-mcp-access-check-reads-vendors-and-never-grants-on-doubt]].

## The rule
1. Every id must be in the coordinator's `ai-workflow.toon` (`mcp-unknown-server`, `mcp-list-unreadable`). Rows for servers not
   in the toon, or for a vendor outside that server's `vendors`, are never read as access.
2. `access.json` must be valid, at most 24 h old by `checkedAt` (a future `checkedAt` is stale) and newer than the toon's mtime;
   else `mcp-access-stale`/`mcp-access-unreadable`, no access for anyone, coordinator included. `/build` reruns a full
   `mcp.mts check` (owner-approved) when a planned scope has `needs`: only a full check resets `checkedAt` and drops removed servers.
3. Only `probe.state === "connected"` qualifies; today only Claude Code can be `connected` ([[a-vendor-status-command-is-not-a-read-only-probe]]).
4. The coordinator qualifies on its own row when the stored home label matches its current env. A worker qualifies only through
   the frozen `WORKER_ACCESS_PROOF` table in `orca-dispatch.mts`, which **ships empty**: the worker environment differs from the
   coordinator's ([[orca-workers-differ-from-the-coordinator-environment]]) and the spike that would prove it could not run. Local-scope
   rows never qualify a worker; a shared-checkout proof is void under `placement.worktree`.
5. The pool is filtered before least load, rotation and `buildAdmit`, on every pass of `prepare` (H5/H6: the claim-time check must
   see the same filtered set, [[a-gate-spawns-exactly-what-it-probed]]). A recorded owner is never reassigned; resume reports
   `ownerUnqualified` with a `humanAction`.
6. No worker qualifies → if the coordinator does, a **coordinator attempt** is reserved in the ledger (route `coordinator`, reason
   `mcp-coordinator-fallback`, unbounded cap so it takes no worker slot, ended by `orca-run.mts coordinator-done`); else
   `blocked: mcp-no-access` with fix ids in `mcp.fixes` and `humanAction`. A caller-named vendor that does not qualify is
   `mcp-vendor-unqualified` (no fallback). A `needs` dispatch never ends in route `normal`: Orca off, a gate refusal, a pre-claim
   launch failure and capacity all become `blocked` ([[status-dispatch-ready-false-is-not-launch-authority]]).
7. A worker that lacks a server reports `worker_done` `failed`, `failureReason: "mcp-unavailable"`, `unavailableServers`,
   `filesModified: []`. Only that exact shape records `mcpUnavailable` (valid on `failed` and later `settled`), and it must be a
   subset of the `needs` stored immutably on the claim. It excludes that vendor for those servers, for every task, while the claim
   time is later than `checkedAt` ([[retry-only-on-positive-proof-of-a-clean-failure]]). Exclusion and rotation charge the failed
   vendor ([[a-load-balancer-that-never-charges-a-failed-launch-picks-it-forever]]).
8. Ownership for a `needs` scope is only the ledger's `ownsTask`; a settled coordinator attempt ends the task
   (`task-already-settled`) so finished work is never relaunched ([[two-ownership-predicates-let-a-finished-attempt-reopen-a-gated-task]]).
   `prepareOpencode` is skipped for `needs` dispatches (it would kill `opencode serve` before the access gate). One
   `validServerIds` in `orca-ledger.mts` validates ids everywhere.
9. Every `needs` outcome carries `mcp: { servers, basis, vendor, checkedAt, homeLabel, projectRealpath }` for the run log.

## Owner decisions at the plan gate
- **D1-A:** only `connected` routes. Rejected B (an opt-in "authenticated, unverified" state) because a stored OAuth credential
  routed as access is the 09a failure. C (find a real Codex/OpenCode live-connection probe) is a followup.
- **D2:** full `check` at `/build` start plus the 24 h / toon-mtime backstop, not a time window alone (Claude's auth and approval
  state changes within hours).
- **D3:** run a live worker-environment spike before filling the proof table; declined path (empty table) is safe.
- **D4:** coordinator fallback is a ledger attempt, not route `normal` plus a log line, to keep one live attempt per task across
  coordinator processes.
- **D5:** free a task only on the exact `mcp-unavailable` report with an empty files list, not "never rotate".

## No-gos that held
Routing never installs or edits MCP configs or the toon's server list (`/manage-mcp` owns that), never infers needs from task text,
and changes load balancing only by the access filter. The 09a readers (`mcp.mts`, `mcp-vendors.mts`, `runtime/config.mts`) stayed
byte-identical; the `access.json` schema was frozen. Sequencing at the bet: built after 09b shipped, so the writer, the toon split
and the release files were serialized.

## Limits and followups (2.73.0)
- The spike (S0) did not run: the coordinator was not an Orca terminal (`no_active_sender_terminal`), and passing another pane's
  handle to `--from` would act on that pane's mailbox. Until it runs from an Orca terminal and a Claude entry citing its evidence is
  added to `WORKER_ACCESS_PROOF`, every MCP scope runs on the coordinator or stops. Worker routing is proven only in tests with an
  injected proof table; no live Orca dispatch ran.
- Coordinator home proof stores the variable name (`HOME`), not its value (the `access.json` schema was frozen); the coordinator
  string is the caller's; exclusion compares claim time, not failure time.
- `orca-dispatch.mts` (~770 lines, `dispatchCore` ~228) sits over the size limits under a recorded cohesive-module exception: the
  claim-launch-recover transaction shares the ledger lock and evidence; a separate `orca-mcp-route.mts` was rejected for the
  15-file cap. Split when the core next changes.
- Audit cycle-1 fixes were mutation-checked (24 of 25 killed, 1 equivalent) and rerun, not independently re-reviewed.
- Open items are in `pitches/_followups.md` under "From 10-mcp-aware-routing".
