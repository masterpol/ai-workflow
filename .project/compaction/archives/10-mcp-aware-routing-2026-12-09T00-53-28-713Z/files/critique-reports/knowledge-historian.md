# Critique: knowledge historian (2026-12-08, native subagent, orca=normal; Grep and Read, the graph query was not available to it)

| ID | Severity | Entry | Why it matters | Suggestion |
|----|----------|-------|----------------|------------|
| H1 | high | `patterns/retry-only-on-positive-proof-of-a-clean-failure` | A worker failing mid-task has side effects; only a tool-reported clean failure with no residue may free the task | `mcp-unavailable` frees the task only with positive proof; otherwise keep ownership and stop for a person |
| H2 | high | `issues/a-load-balancer-that-never-charges-a-failed-launch-picks-it-forever` | An always-failing vendor can be picked forever | Test: a vendor that always fails before claim is skipped on retry; report the first reason if all fail |
| H3 | high | `issues/orca-workers-differ-from-the-coordinator-environment` | Workers differ in PATH and vendor env; the entry also says workers reuse the coordinator's checkout, against the pitch's "other worktrees" premise | Settle the worktree fact before /plan; live probe per vendor in the worker's env |
| H4 | high | `decisions/the-mcp-access-check-reads-vendors-and-never-grants-on-doubt` | Says pitch 10 must probe in the worker's environment; Codex still lacks a command that really connects | Cite it; make worker-env probing and the Codex connect command explicit open items |
| H5 | medium | `decisions/orca-role-pools-balance-by-least-load-within-a-run` | The access filter composes with least-load | Filter runs before least-load and changes no load rule |
| H6 | medium | `patterns/recheck-an-optimistic-pick-under-the-claim-lock` | `access.json` is a snapshot that can go stale before claim | Decide whether the filter rechecks at claim |
| H7 | medium | `issues/orca-model-preflight-can-leave-unproven-ledger-ownership` | A refused launch can leave ownership unproven; fallback could double-own | Refused launch keeps ownership until proven |
| H8 | medium | `issues/orca-collect-refuses-a-path-that-dispatch-authorized` | Failed or released attempts stay `launched` and use concurrency slots | Cap check in the rotation step |
