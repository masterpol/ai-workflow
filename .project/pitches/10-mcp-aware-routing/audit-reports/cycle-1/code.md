# code-reviewer — pitch 10 (2.73.0), cycle 1

Suite: ledger 45/0, run 39/0, assign 19/0, dispatch 147 pass 1 fail (H1 test, `orca-dispatch.test.mts:1941`: the planted canary).
Checklist (coding-standards, boundaries) walked: no `any`/`console`; named exports and return types; no new switch; optional
fields with ledger-enforced rules; no empty catch; no new cross-layer imports; size rules not met (below).

| severity | file:line | issue | fix |
|---|---|---|---|
| must-fix | `ai-framework/scripts/orca-dispatch.mts:671-672` | `mcpUnavailable` recorded without the empty `filesModified` check (H1 test red) | require `length === 0` |
| should-fix | `orca-run.mts:~345` | `prepareOpencode` (SIGTERM/SIGKILL `opencode serve`) runs before any MCP check for a `needs` dispatch, though OpenCode can never qualify (read only) | skip for `needs` unless opencode is picked and qualified |
| should-fix | `orca-dispatch.mts:301,592` | settled coordinator attempt still reported as running; `coordinator-done` then refuses `already-finished` (probe) | distinct reason / "already done" |
| should-fix | `orca-dispatch.mts:173-187`, `orca-run.mts:334` | dispatch keeps its own `holds`/`live` instead of the ledger predicates; `holds` adds `settled && reportId`; stale comment says `reserve()` uses it; a named-vendor dispatch over a settled coordinator attempt can launch a worker for finished work (reasoned) | import ledger predicates or pin `holds` against `ownsTask`; fix comment |
| should-fix | `orca-dispatch.mts:114`, `orca-ledger.mts:109-110`, `orca-run.mts:~262` | `needs`/`mcpUnavailable` validation written three times (bound 8 thrice) | one exported `validServerIds` |
| should-fix | `orca-dispatch.mts` (739), `orca-ledger.mts` (464), `orca-run.mts` (411); `dispatchCore` ~240 lines | function/file size limits; no cohesive-unit exception recorded | record the exception or extract the `needs` branch |
| nit | `orca-dispatch.mts:401-405` | exclusion uses claim time vs `checkedAt` (documented) | accept or store failure time |
| nit | `orca-dispatch.mts:437` | `basis: worker-proof` for an unqualified owner; stale evidence fields across passes | reset per pass |
| nit | `orca-dispatch.mts:416` | coordinator qualification trusts the caller's `coordinator` string | known limit |

Cross-file: `live` matches `isLiveAttempt`; `loadOf` and capacity consistent; coordinator lifecycle and CLI exit codes right;
fallback preconditions (H7) and `mcp` on every `needs` outcome confirmed; fix ids table-validated.
Mutants: 11 dispatch and 4 ledger mutants killed; the empty-files mutant untestable (suite already red); "normal at capacity"
mutant not applied (pattern missed), unverified.
Not tried: whole-repo suite; live Orca or vendors; named-vendor over settled coordinator attempt; reserve races.
