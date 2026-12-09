---
id: two-ownership-predicates-let-a-finished-attempt-reopen-a-gated-task
type: issue
created: 2026-12-08
updated: 2026-12-08
tags: [orca, dispatch, ledger, security, mcp, workflow-tooling]
related: [an-ownership-predicate-must-mirror-the-claim-transactions-set, a-gate-spawns-exactly-what-it-probed]
source: 10-mcp-aware-routing audit cycle 1 (2026-12-08)
confidence: high
---

# Issue: two ownership predicates let a finished attempt reopen a gated task

## Summary

Pitch 10 added an MCP access filter in front of Orca's vendor pick. The dispatch side decided ownership with its own `holds`
(owning states plus "settled with a report"), while the ledger's `reserve` used `ownsTask` (owning states only). For a task whose
earlier worker attempt was settled, `resolveAssignment` returned that vendor as the recorded owner, skipping the access filter
(owners are never reassigned), and `reserve` then accepted a brand-new claim because settled does not own. The scope launched to
a vendor with no proven access, with evidence claiming `worker-proof`. A settled coordinator attempt had the mirror problem: the
task looked owned forever and could not be finished.

## Fix

For a gated scope, the owner is only what the ledger's own predicate accepts; never claim over an owner that fails the gate
(resume it or stop); derive dispatch-side predicates from the ledger's exports and pin them against each other over every state.

## Lesson

A gate placed after an "existing owner keeps its vendor" shortcut is bypassed by any state the two layers classify differently.
Test the gate with every ledger state as the prior attempt, not only live ones.
