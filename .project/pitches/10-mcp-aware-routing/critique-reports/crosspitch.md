# Critique: cross-pitch projector (2026-12-08, native subagent, orca=normal)

Projected from 10's breadboard (no plan yet) against 09b (`plan-a2.md`) and 06.

| ID | Severity | Shared file or contract | Conflict | Suggested sequencing |
|----|----------|-------------------------|----------|----------------------|
| X1 | high | `mcp.mts`, `mcp.test.mts` | 10 calls `mcp.mts check` and reads `access.json`; 09b A2a S2–S4 change the writer and CLI (`sync`) | Build 10 after 09b A2a ships, or after A2b |
| X2 | high | build timing | 10's pitch says "build after A1"; `plan-a2.md` says after A2b, or A2a if 10 touches only `check` | Owner decides at 10's bet; record in both |
| X3 | medium | `runtime/config.mts` `writeMcpSection` split (A2a S4) | 10 reads the same toon block for `needs` ids | Land A2a S4 first; test the reader after the split |
| X4 | medium | `access.json` schema and publish path (A2a S2 generalized writer) | 10's routing depends on its shape and `checkedAt` | Freeze the schema in A2a S2 exit tests |
| X5 | medium | `integrations/mcp.md` | both document MCP behavior | 10 adds its section after A2a S5 |
| X6 | medium | `CHANGELOG.md`, `VERSION` | releases collide | Serialize: A2a, A2b, then 10 |
| X7 | medium | `relations.toon`, `shipped-files.txt` (A2b B4) | both may add entries | Rebase on the first to land; rerun `graphify-relations --check` |
| X8 | medium | `harnesses.md`, `orca-vendors.md` vs 06 syncs | 10's doc edits flow into 06's project syncs | Accept in 06's readiness review; not a blocker |

No file overlap with 06 inside this repository.
