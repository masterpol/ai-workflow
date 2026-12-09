# Shipped: 10-mcp-aware-routing (2.73.0)

## Summary
A plan scope may declare `needs: mcp:<id>, ...`. Orca dispatch then sends it only to a vendor with proven access to every needed
server: the server ids must be in the coordinator's `ai-workflow.toon`, `access.json` must be fresh (24 h, newer than the toon),
and the vendor's row must be `connected`. When no worker qualifies and the coordinator does, dispatch records a coordinator
attempt in the ledger (route `coordinator`, ended with `orca-run.mts coordinator-done`); otherwise it stops with the fix ids. A
`needs` scope never ends in route `normal`. A worker's exact `mcp-unavailable` report excludes that vendor for those servers until
a newer full `check`. Worker access needs a proof entry, which ships empty because the worker-environment spike could not run from
this session, so today every MCP scope runs on the coordinator or stops.

## Reconciliation
| Planned (`plan.md`) | Shipped |
|---|---|
| S0 live worker-environment spike | Not run: this coordinator is not an Orca terminal (`no_active_sender_terminal`). Proof table empty (D3's declined path); followup |
| S1 access read and pool filter | As planned; adds `mcp-needs-invalid`; filter also in `buildAdmit`; re-read each pass |
| S2 ledger fields | As planned plus `needs` on the claim (audit); `mcpUnavailable` also valid once settled |
| S3 report, exclusion, fallback | As planned; Orca-off, gate refusal, pre-claim failure and capacity become `blocked` for `needs` |
| S4 CLI | As planned; usage line in the header comment (no `--help` path) |
| S5 docs | As planned (orca-vendors.md "MCP routing", mcp.md, 1-plan.md, 2-build.md, plan template) |
| S6 release | 2.73.0 |
| (audit) | settled attempts never bring back an unproven vendor; settled coordinator attempt ends the task; `mcpUnavailable` subset of the claim's `needs`; no OpenCode port action for `needs`; one `validServerIds` |

Decisions (owner, plan gate): D1-A only `connected` routes; D2 full `check` at `/build` start plus the 24 h backstop; D3 spike
(could not run); D4 coordinator fallback is a ledger attempt; D5 free a task only on the exact report.

No-gos held: no MCP config or toon edits; needs declared, never inferred; load balancing unchanged beyond the filter.

## Rabbit holes
S1/H3/H4 (worker environment): no worker qualifies until a spike proves one; local-scope rows never qualify a worker; a
shared-checkout proof is void under `placement.worktree`. S2/H1/H2/H7/H8: filter on every pass, rotation and retry; exclusion only
on positive proof; resume never reassigns; coordinator attempts take no worker slot. S3: ids checked against the toon; rows outside
the toon are no access; staleness also by toon mtime.

## Evidence
`plan.md`, `hill.md`, `deviations.md`, `audit.md`, `audit-reports/cycle-1/`. Final verify: whole suite (scripts, runtime, hooks)
3,078 of 3,080 pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`, `changelog --check`
exit 0; doctor ready with 1 pre-existing warning. Readers frozen: `git diff --quiet 5ccd4a1` on `mcp.mts`, `mcp-vendors.mts`,
`runtime/config.mts`. 13 files outside the records and the generated graph; about 1,130 changed lines (cap 1,500). No build,
type-check, lint or i18n command exists. `git diff` checked: no secret files or debug output.

## Limits
- No live Orca dispatch was run; worker routing is proven only in tests with an injected proof table.
- Cycle-1 fixes were mutation-checked by the fixer (24 of 25, 1 equivalent) and rerun by the coordinator, not re-reviewed.
- The test reviewer's canary was not confirmed by `canary-check` (line drift); its findings were still acted on.
- Coordinator home proof is a variable name; the coordinator string is the caller's; exclusion uses claim time.
- `orca-dispatch.mts` stays over the size limits under a recorded cohesive-module exception.

## Followups
Run S0 from an Orca terminal and add the Claude proof entry; Codex probe research (D1-C); split `dispatchCore`.
Knowledge: `issues/two-ownership-predicates-let-a-finished-attempt-reopen-a-gated-task`.
