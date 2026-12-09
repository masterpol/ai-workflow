# security-reviewer — pitch 10 (2.73.0), cycle 1

Scratch copy only; probes in the copy's `tmp-review/probe.test.mts` (fake Orca runners, temp roots). Suite: 251, pass 250, fail 1
(the H1 test: the planted canary).

| tier | file:line | issue | scenario | fix |
|---|---|---|---|---|
| must-fix | `orca-dispatch.mts:300-302,423-424`; `holds` (:177-181) vs `ownsTask` (`orca-ledger.mts:51`) | a task whose earlier worker attempt is `settled` (reportId) counts as owned in `resolveAssignment`, so that vendor is returned with `ownerUnqualified`; `reserve` does not treat `settled` as owning, writes a new claim, and the scope launches to the unproven vendor (`basis: worker-proof`, no humanAction), even with the empty proof table and a qualifying coordinator | probeE → `route: launched`, `vendor: codex`, `ownerUnqualified: true`; probeA same with a `needs-auth` row | never claim when `ownerUnqualified`; resume a still-owning owner; treat a settled one as no owner so the fallback applies; for `needs` return an owner only when `ownsTask`; test |
| must-fix | `ai-framework/scripts/orca-dispatch.mts:671-672` | `mcpUnavailable` recorded without checking `filesModified` is empty | probeC; repo H1 test fails | add the length check |
| should-fix | `orca-dispatch.mts:671-672,403-404` | `unavailableServers` not tied to the attempt's needs: any worker can exclude its own vendor for any server, every task and Run, until the next check (availability only) | probeB → next `needs: [docs]` pick moves to opencode | store `needs` on the claim (immutable); accept only a subset |
| should-fix | `orca-dispatch.mts:301` | after `coordinator-done succeeded` the settled coordinator attempt still "owns": every later dispatch says finish it with coordinator-done, which refuses `already-finished`; task stuck | probeF | `COORDINATOR_OWNS` only while `ownsTask`; settled handled like a settled worker attempt |
| nit | `orca-dispatch.mts:245` | `homes` stores a variable name, not its value; a coordinator under another HOME still qualifies | probeD | record as known limit (schema frozen) |
| nit | `orca-dispatch.mts:437` | evidence says `basis: worker-proof` when the owner is unqualified | probeA/E | unset or `owner` |
| nit | `orca-dispatch.mts:404` | exclusion compares claim time, not report time, with `checkedAt` (documented) | — | optional failure time |
| nit | `orca-run.mts:376-380` | `prepareOpencode` frees OpenCode's port before the access gate for a `needs` dispatch; refusal lacks `mcp` | read only | skip when needs and opencode cannot qualify |
| nit | `orca-dispatch.mts:407` | caller's `vendor` string echoed into `humanAction` before validation | — | validate first or omit |

Sound: readMcpAccess validation, freshness, connected-only, toon vendors list, `Object.hasOwn` lookups, worktree voiding,
`needsOutcome`, per-pass re-read, filtered `buildAdmit`, ledger transitions and lock, no capacity for coordinator attempts,
`collectReport` cannot finish a coordinator attempt, brief echoes only grammar-checked ids, `failureReason` never echoed.
Not verified: §9 line by line; toon/access mismatch probes; OpenCode port side effect (read only).
