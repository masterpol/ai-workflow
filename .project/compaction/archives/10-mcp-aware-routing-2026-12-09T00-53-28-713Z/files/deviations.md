# Deviations: 10-mcp-aware-routing

## S0 (2026-12-08, coordinator)

- Owner approved S0, but it could not run from this session: the coordinator is a Claude Code desktop session, not a live Orca
  terminal (`orca orchestration run-current --json` → `no_active_sender_terminal`; no `ORCA_TERMINAL_HANDLE`). Passing `--from`
  with another pane's handle would act on that pane's mailbox, so it was not tried. Per D3's declined path, S1 ships with an empty
  `WORKER_ACCESS_PROOF`: every MCP scope runs on the coordinator or stops. S0 stays open as a followup to run from an Orca terminal,
  after which one table entry (citing `spike/worker-env.md`) enables Claude workers.

## S2 (2026-12-08, native subagent)

- `mcpUnavailable` is valid on `failed` and on `settled` (a failed attempt may later be settled), not only `failed`. The ledger
  exports `ownsTask`, `isLiveAttempt` and `countsTowardCapacity`; `reserve` uses them. Exclusions compare the claim time
  (`createdAt`) with `checkedAt`; no failure-time field was added.

## S1 (2026-12-08, native subagent)

- Added reason `mcp-needs-invalid` (not 1–8 distinct server ids), refused before any read. `workerAccessProof` is a test-only
  dispatch option over the frozen, empty `WORKER_ACCESS_PROOF`; nothing mutable is exported. A `checkedAt` in the future is stale.

## S3 (2026-12-08, native subagent)

- A `needs` dispatch never ends in route `normal`: Orca off, a gate refusal, a pre-claim launch failure (the S1 H2 case) and
  capacity become `blocked` with the same reason; running such a scope without Orca follows the coordinator-only rule in
  `2-build.md`. A coordinator attempt is reserved with an unbounded cap, so it never takes a worker slot (no ledger change).
  `mcp-no-access` lists fix ids in `mcp.fixes` and the `humanAction`.

## Audit cycle 1 fixes (2026-12-08, native subagent)

- The claim stores `needs` (immutable); `mcpUnavailable` must be a subset of it. `validServerIds` is one export in
  `orca-ledger.mts`. Dispatch-side `holds` is now `ownsTask` plus a settled attempt with a report; for a `needs` scope only
  `ownsTask` counts. A settled coordinator attempt ends the task (`task-already-settled`) rather than freeing it for a new claim,
  so finished work is never relaunched; a settled worker attempt on a scope without `needs` still relaunches with its vendor, as
  before. `prepareOpencode` is skipped for `needs` dispatches.
- Cohesive-module exception (coding standards, size): `orca-dispatch.mts` is about 770 lines and `dispatchCore` about 228. The
  `needs` branch was extracted (`accessPass`, `noWorkerQualifies`); the rest is the one claim-launch-recover transaction whose
  steps share the ledger lock and evidence, and splitting it moves state across module boundaries. Owner: the Orca dispatch core
  (`orca-vendors.md`). Alternative considered: a separate `orca-mcp-route.mts` (rejected for the 15-file cap). Followup to split
  when the core next changes.
- Known limits: the coordinator's home proof is the stored variable name (`HOME`), not its value (schema frozen); the coordinator
  string is the caller's; exclusion compares claim time with `checkedAt`.
- Size: about 1,130 changed lines outside the records, under the 1,500 cap. One whole-suite run showed one failure that two
  reruns did not reproduce (3078 pass, 0 fail); not identified.
