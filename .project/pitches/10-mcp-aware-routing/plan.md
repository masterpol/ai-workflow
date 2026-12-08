# Plan: 10-mcp-aware-routing

**Pitch**: pitch.md  •  **Appetite**: big-batch (cap 15 files, 1,500 changed lines)  •  **Hill**: hill.md  •  **Date**: 2026-12-08
**Builds on**: 09a (2.67.0, `check` and `access.json`), 09b all tracks shipped 2.68.0–2.72.0 (toon list, `check --vendor` merge,
`sync`, `remove`, `install`, `connect`). Plan base commit: `5ccd4a1`.

The plan is written for the recommended answers in **Decisions needed at the plan gate** (D1-A, D2-rerun, D3-spike, D4-ledger,
D5-proof). Scopes marked ⚑ change if the owner picks otherwise.

## Facts checked in the code (they shape the scopes)

- **Where the pick happens.** `resolveAssignment` (`orca-dispatch.mts:185-222`): a task with an owning attempt keeps its vendor
  (`:202-203`); after failed attempts it rotates with `nextMember(pool, failed, skip)` (`:211-213`, `orca-assign.mts:93-102`); else
  least load. `prepare` re-resolves on every pass and `prepareSkipping` skips a *load* pick that fails before claim (`:261-312`).
  The claim-time check `buildAdmit` computes its own eligible set from the **unfiltered** pool (`:164-177`, eligible at `:171`), so a
  filter applied only in `resolveAssignment` would make `admit` compare against members that may not run the scope (H5/H6).
- **The Orca ledger has no reason field.** `LedgerRecord` (`orca-ledger.mts:21-42`), `RECORD_KEYS`/`PATCH_KEYS` (`:92-93`), states
  (`:18`), transitions (`:84-91`). Reasons live only in `DispatchOutcome.reason` (`orca-dispatch.mts:62-64`). (`ledger-schema.mts`
  is the pitch-compress coverage ledger and is not touched.) So `mcp-unavailable` and per-server exclusion need a new record field.
- **A worker's failure report already frees the task.** `collectReport` maps `worker_done` `outcome: "failed"` to state `failed`
  (`orca-dispatch.mts:499,515`), which is not owning (`holds`, `:136-140`), so the next dispatch rotates. Nothing about why is kept.
- **Vendor ids differ.** Orca vendors are `claude`, `codex`, `opencode` (`orca-policy.mts:9`); `access.json` rows use `claude-code`,
  `codex`, `opencode`, `cursor` (`mcp.md:112-117`). Cursor is never an Orca worker.
- **`checkedAt` is the oldest kept row's time** (`mcp.mts:615`; `mcp.md:268`): `connect` or `check --vendor` never make it newer
  while older rows remain; only a full `check` (`mcp.mts:592-594`) resets it and drops rows of servers no longer listed.
- **Only Claude Code can be `connected`.** Codex maps to `unknown (vendor-reports-config-only)`, OpenCode to `unknown`, Cursor to
  `unknown (vendor-cli-missing)` (`mcp.md:180-202`). Claude's probe starts approved servers and rewrites its user config
  (`mcp.md:180`), so `check` is never run without the human (`mcp.md:171-176`, `/manage-mcp` asks first).
- **Worker environment is not the coordinator's.** The launch child env keeps only `PATH, HOME, LANG, TERM, TMPDIR,
  ORCA_TERMINAL_HANDLE, ORCA_AGENT_SESSION_ID` (`orca-launch-gate.mts:36-38`): `CLAUDE_CONFIG_DIR`/`CODEX_HOME` are dropped, and the
  agent itself is spawned by Orca with an env nobody has captured. The 09a decision says "Orca sessions use their own vendor homes"
  and pitch 10 "must probe in the worker's environment"; `orca-workers-differ-from-the-coordinator-environment` observed workers
  reusing the coordinator checkout, while `placement.worktree` (`orca-dispatch.mts:34,74-76`) can put one elsewhere. Claude local
  scope is keyed by project realpath (`mcp.md:119-121`).
- **Readers to reuse, unchanged:** `readRegistry` (`mcp.mts:90-108`), `ACCESS_PATH`/`MAX_ACCESS_BYTES` (`mcp.mts:245,247`),
  `isMcpAccessData` (`mcp.mts:318-321`), `readGuarded` and `homeLabel` (`mcp-vendors.mts:882`), `CONFIG_FILE`
  (`runtime/config.mts:5`). `workflow-doctor.mts:23` already imports from `mcp.mts` the same way.
- **CLI surface.** `orca-run.mts` `COMMANDS` (`:24`), `dispatchInput` exact keys (`:240-271`), dispatch exit code (`:300`).
- **Policy here** (`ai-workflow.toon`): a Claude coordinator's review pool is `codex, opencode`; a Codex coordinator's
  implementation pool is `claude, opencode`. Under D1-A an MCP review scope coordinated by Claude always falls back to the
  coordinator, and a Codex-coordinated MCP scope stops unless a Claude worker is proven (S0).

## Routing rule (what S1–S3 implement)

A scope with `needs` (1–8 server ids) is dispatched only to a vendor with **proven access to every needed server**:

1. **Ids.** Each id must be in the coordinator's toon (`readRegistry` status `ok`); otherwise `blocked`: `mcp-unknown-server`
   (an id not listed) or `mcp-list-unreadable` (absent or unreadable list). Rows for servers not in the toon, or for a vendor
   outside that server's toon `vendors` list, are never read as access (S3 finding).
2. **Freshness (D2).** `access.json` must read, validate with `isMcpAccessData`, be at most 24 h old by `checkedAt`, and be newer
   than the toon's mtime. Otherwise `blocked: mcp-access-stale` (or `mcp-access-unreadable`) with the fix "run
   `node ai-framework/scripts/mcp.mts check`". Stale data is no access for anyone, coordinator included.
3. **Row qualifies** only with `probe.state === "connected"`. `unknown`, `needs-approval`, `needs-auth`, `failed`,
   `not-declared`, `unsupported` never qualify (09a: unknown is not access).
4. **Coordinator** qualifies on its own row (any declared scope: the check ran in this root) when the stored `homes` label equals
   `homeLabel` computed from the current env.
5. **Worker** qualifies only through `WORKER_ACCESS_PROOF`, a frozen per-vendor table in `orca-dispatch.mts` filled from S0
   evidence: allowed declared scopes, required home label, and whether the proof holds only in the shared checkout (then any
   `placement.worktree` voids it). Default: empty, so no worker qualifies until S0 proves one. Local-scope and `both` rows never
   qualify for a worker (S1 finding).
6. **Exclusions.** A `failed` attempt carrying `mcpUnavailable: [ids]` excludes that vendor for those servers, for every task,
   while its `createdAt` is later than `access.json`'s `checkedAt` (a new full `check` is fresh evidence and lifts it).
7. **Pick.** Filter the role pool by 4–6 **before** least load, rotation and `buildAdmit`, on every pass of `prepare`
   (first pick, `load-changed` retry, `dispatchWithRetries` rotation). A recorded owner is never reassigned: resume returns it
   with `mcp.ownerUnqualified: true` and a `humanAction` when it no longer qualifies.
8. **No worker qualifies** → if the coordinator qualifies, claim a **coordinator attempt** through `reserve` (ownership, overlap
   still enforced) and return route `coordinator`, reason `mcp-coordinator-fallback`; else `blocked: mcp-no-access` with the
   fix ids from the rows. For a `needs` scope, no path after the launch gate returns route `normal`.
9. A caller-named `vendor` that does not qualify is `blocked: mcp-vendor-unqualified` (no fallback: the owner named it).
10. **Evidence.** Every outcome of a `needs` dispatch carries `mcp: { servers, basis: "worker-proof" | "coordinator", vendor,
    checkedAt, homeLabel, projectRealpath }` (realpath of the root, recording the worktree fact) for the run log.

Workers get one fixed brief constraint: confirm the needed servers' tools are available **before any edit**; if not, send
`worker_done` with `outcome: "failed"`, `failureReason: "mcp-unavailable"`, `unavailableServers: [...]`, `filesModified: []`.
`collectReport` records `mcpUnavailable` only for that exact shape (explicit empty files list = positive proof, H1); any other
failed report stays a plain `failed`, as today.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S0 ⚑ | Live worker-environment spike (Claude worker) | `spike/worker-env.md` (pitch folder only) | ~50 notes, 0 code | owner approval | S2 | no: one live Orca dispatch in the owner's account, coordinator-run and owner-approved | — |
| S1 | Access read and pool filter | `ai-framework/scripts/orca-dispatch.mts`, `orca-dispatch.test.mts` | ~150 src + ~280 test | S0 (fills the proof table; empty if declined) | S2 | no: core safety decisions in the main file, main thread | — |
| S2 ⚑ | Ledger fields: `mcpUnavailable`, `runner: coordinator` | `ai-framework/scripts/orca-ledger.mts`, `orca-ledger.test.mts` | ~45 src + ~120 test | — | S0, S1 | yes: disjoint files, exact invariants listed below, needs an isolated worktree (else sequential after S1) | standard |
| S3 ⚑ | Failure report, per-server exclusion, coordinator fallback | `orca-dispatch.mts`, `orca-dispatch.test.mts` | ~90 src + ~240 test | S1, S2 | — | no: same file as S1, ownership and rotation logic | — |
| S4 | CLI: `needs` input, `coordinator-done`, exit codes | `ai-framework/scripts/orca-run.mts`, `orca-run.test.mts` | ~50 src + ~110 test | S2, S3 | S5 | yes: disjoint files, API fixed by S3 | standard |
| S5 | Docs and playbooks | `ai-framework/integrations/orca-vendors.md`, `ai-framework/integrations/mcp.md`, `ai-framework/workflow/phases/2-build.md`, `ai-framework/workflow/phases/1-plan.md`, `ai-framework/templates/project/pitches/_templates/plan.md` | ~110 | S3 (rule frozen) | S4 | yes: docs only, disjoint files, rule text given above | standard |
| S6 | Release | `CHANGELOG.md`, `VERSION` | ~15 | S4, S5 | — | no: coordinator runs release and validators | — |

**Projected size:** 13 files outside the pitch folder (6 code/test, 5 docs, 2 release) against the cap of 15; about 1,210 changed
lines against 1,500. Cuts already taken (A1): the access read lives in `orca-dispatch.mts` (no helper module); `/plan` and
`/build` rules go into their phase docs (`1-plan.md`, `2-build.md`), which the skills already point to, so
`.claude/skills/{plan,build}/SKILL.md` and their `.cursor` byte copies are unchanged; `harnesses.md` is not edited (the rule's
owner is `orca-vendors.md`, per `orca-role-pools-balance-by-least-load-within-a-run`); `mcp.mts` and the `access.json` schema are
untouched (X4). No new file is shipped, so `shipped-files.txt` and `relations.toon` do not change. This repository's own
`.project/pitches/_templates/plan.md` already differs from the shipped template (line 14) and stays as instance data.
Watch: if S1+S3 pass 800 lines, per-server exclusion (rule 6) moves to a follow-up and a failed `mcp-unavailable` only rotates.

## Exit criteria per scope (machine-checkable, ≥1 per scope)

`T=node --experimental-strip-types --disable-warning=ExperimentalWarning --test`. No test runs a real vendor CLI, Orca or the real
home: deps, clock, toon and `access.json` are injected or written in temp roots. Every listed guard has a test, and each named
mutant must make the suite fail (record mutant and failing test name in the hill note).

### S0 — live worker-environment spike (owner-approved; skipped = proof table stays empty)
- One read-only `orca-run.mts dispatch` to a Claude worker (no `placement`) with a scope that edits nothing and reports in the
  `worker_done` body: cwd realpath and `git rev-parse --show-toplevel` equal to the coordinator root or not; which of `HOME`,
  `CLAUDE_CONFIG_DIR` are set (names only, never values); whether `.mcp.json` exists in its cwd; whether a named test server's tools
  appear in its own tool list, for one user-scope and one project-scope server. Worker released after collect.
- `test -f .project/pitches/10-mcp-aware-routing/spike/worker-env.md` and it names, per row, observed value and source receipt.
- `grep -c "^| claude" spike/worker-env.md` ≥ 1; the S1 proof table entry cites this file. Codex and OpenCode are not probed
  (under D1-A they can never be `connected`).

### S1 — access read and pool filter
- `$T ai-framework/scripts/orca-dispatch.test.mts ai-framework/scripts/orca-assign.test.mts` exit 0 with cases: unknown id →
  `mcp-unknown-server` with no ledger write; toon absent or unreadable → `mcp-list-unreadable`; `access.json` missing, invalid,
  older than 24 h, or older than the toon's mtime → stale/unreadable `blocked`; each non-`connected` state is no access; a row for a
  vendor outside the server's toon `vendors` list is no access; `claude` maps to `claude-code`; a local-scope or `both` row never
  qualifies a worker; with an empty proof table no worker qualifies; a proof marked shared-checkout is void with
  `placement.worktree`; coordinator home label mismatch is no access; unqualified members are filtered from the first pick, from
  the `load-changed` retry and from `buildAdmit`'s eligible set (a qualified pick with higher load than an unqualified member is
  admitted, H5); access re-read on each `prepare` pass (changed between passes → new result, H6); a qualified member that always
  fails before claim is skipped and, all failing, the first failure is reported (H2); a recorded owner is returned even when
  unqualified, with `mcp.ownerUnqualified` (resume never reassigns); named vendor unqualified → `mcp-vendor-unqualified`; a scope
  without `needs` behaves exactly as before (existing tests unchanged).
- Guard mutants that must fail: drop the filter from `buildAdmit`; treat `unknown` as connected; skip the 24 h check; skip the toon
  mtime check; accept local scope for a worker; skip the toon-id check; drop the vendor-id map.
- `git diff --quiet 5ccd4a1 -- ai-framework/scripts/mcp.mts ai-framework/scripts/mcp-vendors.mts ai-framework/scripts/runtime/config.mts`
  (reader only; schema frozen, X4).
- `grep -n "WORKER_ACCESS_PROOF" ai-framework/scripts/orca-dispatch.mts` shows `Object.freeze` and a comment citing S0 evidence (or
  "empty: S0 not run").

### S2 — ledger fields
- `$T ai-framework/scripts/orca-ledger.test.mts` exit 0 with cases: `mcpUnavailable` (1–8 ids matching the server-name grammar,
  no duplicates) is accepted only on a patch whose state is `failed` and only once; on any other state the record is invalid;
  `runner` accepts only `"coordinator"`, is set at claim and can never be patched; a coordinator attempt may go `claimed →
  settled` (with `reportId`) or `claimed → failed`, never `launched`; a worker attempt still cannot go `claimed → settled`; a live
  coordinator attempt owns its task and counts for path overlap but not for `maxConcurrentWorkers`; every `STATES` member is
  tested against the ownership set (`an-ownership-predicate-must-mirror-the-claim-transactions-set`); old records without the new
  keys read unchanged (no schema bump).
- Guard mutants that must fail: allow `mcpUnavailable` on `completed`; let a patch set `runner`; count a coordinator attempt toward
  capacity; allow `claimed → settled` for a worker.

### S3 — failure report, exclusion, coordinator fallback
- `$T ai-framework/scripts/orca-dispatch.test.mts ai-framework/scripts/orca-ledger.test.mts` exit 0 with cases: `collectReport`
  records `mcpUnavailable` only for `outcome: failed` + `failureReason: "mcp-unavailable"` + valid `unavailableServers` + an
  explicit empty `filesModified` (absent, non-empty or junk → plain `failed`, H1); `failureReason` text is never echoed; an
  exclusion applies to another task needing the same server (in any Run) and is lifted by a newer `checkedAt`; it does not apply
  to a task that does not need that server; rotation skips excluded and unqualified members; empty filtered pool + coordinator
  qualifies → route `coordinator`, a claim with `runner: coordinator`, reason `mcp-coordinator-fallback`; + coordinator not
  qualified → `blocked: mcp-no-access` with fix ids; a task with an `unknown-liveness`, launched or refused-launch attempt gets
  `resume`, never the fallback (H7); fallback with a live overlapping attempt → `authorized-paths-overlap`, no claim; at capacity
  with stale `launched` records still yields the fallback or `blocked`, never `normal` (H8); `loadOf` and rotation ignore
  coordinator attempts; the brief of a `needs` dispatch carries the fixed MCP constraint line; `dispatchWithRetries` re-filters on
  each retry.
- Guard mutants that must fail: record `mcpUnavailable` without the explicit empty files list; ignore `createdAt` vs `checkedAt`;
  fall back while the task has an owner; return `normal` for a `needs` scope at capacity; count coordinator attempts in `loadOf`.
- `grep -c "mcp-unavailable" ai-framework/scripts/orca-dispatch.mts` ≥ 2.

### S4 — CLI
- `$T ai-framework/scripts/orca-run.test.mts` exit 0 with cases: `needs` is an optional dispatch key (array of 1–8 server ids,
  duplicates or bad grammar → usage error before any side effect); route `coordinator` exits 0; `coordinator-done --attempt <key>
  --outcome succeeded|failed` settles or fails only a `runner: coordinator` claim (a worker attempt, a missing or settled one is
  refused, exit 3); `COMMANDS` lists `coordinator-done`; usage text names it.
- `node ai-framework/scripts/orca-run.mts --help` (or the usage path the tests pin) prints `coordinator-done`.

### S5 — docs and playbooks
- `grep -q "MCP routing" ai-framework/integrations/orca-vendors.md && grep -q "mcp-coordinator-fallback" ai-framework/integrations/orca-vendors.md`
- `grep -q "Orca dispatch" ai-framework/integrations/mcp.md` (access.json readers: doctor and Orca dispatch; 24 h rule).
- `grep -q "needs" ai-framework/workflow/phases/1-plan.md && grep -q "Needs" ai-framework/templates/project/pitches/_templates/plan.md`
- `grep -q "mcp.mts check" ai-framework/workflow/phases/2-build.md` (rerun at `/build` start, non-Orca coordinator-only rule,
  stop and ask on `mcp-no-access`, inspect the shared checkout before acting on a fallback after a failed worker).
- `$T ai-framework/scripts/instruction-loading.test.mts ai-framework/scripts/workflow-contracts.test.mts` exit 0.

### S6 — release
- `node ai-framework/scripts/changelog.mts --bump minor --category Added --summary "..."` → `VERSION` reads `2.73.0`.
- Whole suite `$T ai-framework/scripts/*.test.mts ai-framework/scripts/runtime/*.test.mts ai-framework/hooks/scripts/*.test.mts` exit 0;
  `$T ai-framework/scripts/project-state.test.mts` exit 0 (regenerate with `UPDATE_SHIPPED_FILES=1` only if it fails for a
  manifest reason, and say so).
- `node ai-framework/scripts/setup-validator.mts`, `node ai-framework/scripts/graphify.mts` then `--check`,
  `node ai-framework/scripts/graphify-relations.mts --check`, `node ai-framework/scripts/changelog.mts --check` all exit 0;
  `workflow-doctor` shows only the pre-existing warning.
- File cap: `git diff --name-only 5ccd4a1 | grep -v '^\.project/' | wc -l` ≤ 15 (planned 13).

No AI-prompt scope: the brief line is a fixed string pinned by a test, not a model prompt; eval-runner does not apply.
Rules folded in: `ai-framework/rules/security.md` (untrusted worker text, no echo), `testing.md` (guard has a test, mutants),
`coding-standards.md` "Producer and Reader Share One Bound" (reuse `MAX_ACCESS_BYTES`, `isMcpAccessData`, server-name grammar),
`boundaries.md` (file and clock access through `RuntimeDeps`).

## Risks (every critique finding carried at the bet)

| ID | Risk | Scope | Spike? | Owner | Mitigation |
|----|------|-------|--------|-------|------------|
| S1, H3, H4 | Rows come from the coordinator's checkout and home; a worker may run elsewhere, with another home, and miss local scope or an untracked `.mcp.json` | S0, S1 | **yes (S0, Claude only)** | owner approves S0; coordinator runs it | Workers qualify only via `WORKER_ACCESS_PROOF` from S0; empty until proven (then routing is coordinator-only); local and `both` never for workers; shared-checkout proof void under `placement.worktree`; outcome records root realpath and home label |
| S2 | Rotation, resume, reasons, per-server exclusion, empty-pool fallback unspecified | S1, S3 | no | coordinator | Routing rule 6–8; filter on every `prepare` pass and retry; tests for rotate, resume, empty pool |
| H1 | `mcp-unavailable` frees a task without proof | S3 | no | coordinator | Only the exact report shape with an explicit empty files list; brief says check before any edit; `2-build.md` makes the coordinator inspect the shared checkout before a fallback (H3: workers may share it) |
| H2 | A member that fails before claim is picked forever | S1 | no | coordinator | Filter runs before least load; `prepareSkipping` unchanged; test with an always-failing qualified member |
| H5 | Filter vs least load | S1 | no | coordinator | Filtered pool passed to `buildAdmit`; no load rule changes (no-go kept) |
| H6 | Access snapshot stale between pick and claim | S1 | no | coordinator | Decision: re-read on each `prepare` pass, not under the claim lock (a file read must not lengthen the ledger lock); 24 h + toon-mtime bound; test changing access between passes |
| H7 | Refused launch leaves unproven ownership; fallback could double-own | S3 | no | coordinator | Owner check precedes fallback; fallback claim goes through `reserve` (task-owned refuses) |
| H8 | Stale `launched` records use slots | S2, S3 | no | coordinator | Coordinator attempts do not use a worker slot; a `needs` scope never turns capacity into a silent `normal` |
| S3 | Rows for servers no longer in the toon; `needs` valid at `/plan`, gone at `/build` | S1, S5 | no | coordinator | Ids checked against the toon at every dispatch; only listed ids and listed vendors read; full `check` drops dead rows; toon mtime newer than `checkedAt` = stale |
| A1 | File cap | all | no | coordinator | 13 files planned; watch line above |
| X1, X2, X3, X6 | Build order against 09b | all | no | — | Resolved: 09b shipped all tracks (2.68.0–2.72.0, `09b-manage-mcp/hill.md`); 10 releases alone as 2.73.0 |
| X4 | `access.json` schema | S1 | no | coordinator | Reader only, schema 1 unchanged; `git diff --quiet` exit on `mcp.mts`, `mcp-vendors.mts`, `runtime/config.mts` |
| X5 | `mcp.md` shared | S5 | no | coordinator | 10 adds one short subsection after 09b's sections |
| X7 | `relations.toon`, `shipped-files.txt` | S6 | no | coordinator | No new files; checks still run |
| X8 | `orca-vendors.md` edits flow into 06 syncs | S5 | no | owner (06 readiness review) | Note in 06's readiness review; not a blocker |
| — | Non-Orca runs (Orca off, harness subagents) | S5 | no | coordinator | `2-build.md`: a `needs` scope runs only if the coordinator's own row is `connected` in the `/build`-start `check`; otherwise stop and ask |
| — | Under D1-A most MCP scopes run on the coordinator, so parallelism drops for them | — | no | owner | Accepted cost of D1-A; D1-B/C are the ways out |

## Decisions needed at the plan gate

**D1 — only Claude Code can report `connected` (the open pitch question).**
- **A. Accept it (recommended).** Routing uses only `connected`; in practice MCP scopes go to a proven Claude worker or to the
  coordinator, and a non-Claude coordinator without a proven Claude worker stops and asks. No new state, no config change,
  matches 09a "unknown never grants". Plan as written.
- **B. Opt-in "authenticated, unverified".** A per-project consent list in the toon (for example
  `integrations.mcp.routing.unverified[]: codex`) lets `unknown (vendor-reports-config-only)` rows qualify. Changes: S1 gains the
  state and its consent check; `runtime/config.mts` and its test join (+2 files, ~+150 lines, 15 of 15 files); S0 grows to one live
  dispatch per consented vendor (Codex, OpenCode; free OpenCode's port first). Risk: a stored OAuth credential is routed as access,
  which is exactly the 09a failure (`a-vendor-status-command-is-not-a-read-only-probe`).
- **C. Keep searching for a real Codex probe.** No change here; a read-only research note (Codex CLI and docs, temp home) feeds a
  later 09a-style probe pitch. Can run beside A at no cost to this plan.
- Recommendation: **A now, C as a follow-up note in `_followups.md`, B deferred** until a captured worker failure shows Claude-only
  routing costs real work.

**D2 — freshness.**
- **Rerun at every `/build` start (recommended)**, owner-approved, as a full `mcp.mts check` (not `connect`: only a full check
  resets `checkedAt` and drops rows of removed servers), when any planned scope has `needs`. Code backstop: older than 24 h or older
  than the toon's mtime is stale = no access.
- Alternative: time window only (24 h or the doctor's 7 days, `workflow-doctor.mts:1093`) with no `/build` step. Changes only S5
  text and the S1 constant; weaker, because Claude's probe state (auth, approval) changes within hours.

**D3 — worker environment (S1/H3/H4).** Run **S0** (one live Claude dispatch, owner-approved, creates Orca state in the owner's
account) **before S1 finalizes the proof table**. If declined, S1 ships with an empty table: every MCP scope runs on the
coordinator or stops, which is safe and still fixes the pitch's problem (no misrouting). Codex/OpenCode spikes only under D1-B.

**D4 — coordinator fallback bookkeeping (S2).** **Recommended:** a ledger attempt with `runner: "coordinator"` (owns the task,
counts for overlap, not for worker slots, ended by `coordinator-done`). Alternative: no ledger record, route `normal` plus a reason
and a run-log line; drops S2's `runner` half and S4's `coordinator-done` (~−120 lines) but loses "one live attempt per task" across
coordinator processes (S2 finding).

**D5 — when `mcp-unavailable` may free a task (H1).** **Recommended:** only the exact report shape with an explicit empty files
list, plus the coordinator's shared-checkout inspection. Alternative: never rotate on it; record it and stop for a person (drops
per-server exclusion, ~−80 lines in S3, simpler and stricter, no automatic recovery).

## Parallel dispatch plan

1. Gate approval, then S0 (coordinator, owner-approved live dispatch; release the worker after collect).
2. S1 on the main thread, **parallel with S2** (standard) only if S2 gets an isolated worktree; in the shared checkout run S2 after
   S1 (writers one at a time, `2-build.md`).
3. S3 on the main thread after S1 and S2.
4. S4 (standard) and S5 (standard) in parallel: disjoint files, both read the rule fixed by S3; same worktree caveat as step 2.
5. S6 by the coordinator, then `/audit`.

Dispatch models follow each scope's own complexity: S2, S4, S5 are well specified (`standard`, not `fast`, because each carries
safety invariants or rule text that must match the code exactly).

## Wireframes

No UI scope.

## Living-spec deviations log

(Empty at /plan time. /build appends as plan diverges from reality.)

## Plan gate (2026-12-08)

Owner: **Approve** with every recommendation: D1-A (only `connected` routes; C as a followup note; B deferred), D2 rerun at every
`/build` start with the 24 h / toon-mtime backstop, D3 run S0 (one live Claude worker dispatch, approved), D4 ledger attempt with
`runner: "coordinator"`, D5 free a task only on the exact `mcp-unavailable` report with an empty files list.
