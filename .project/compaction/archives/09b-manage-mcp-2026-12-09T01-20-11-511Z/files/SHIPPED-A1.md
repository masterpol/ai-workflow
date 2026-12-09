# Shipped: 09b track A1, the MCP server list in the toon (2.68.0)

## Summary
The project's expected MCP servers now live under `integrations.mcp.servers` in `ai-workflow.toon` (Git-ignored, per machine,
names only), validated by the config module itself. `mcp.mts list`, `check` and the doctor read it; the 09a
`.project/mcp/registry.json` is no longer read, and `mcp.mts migrate [--apply]` moves it into the toon, editing only that block.
`check --vendor` now refreshes one vendor's rows and keeps the rest. Tracks A2 (adopt and remove, `/manage-mcp`) and B (install
and connect) are still to plan; this pitch stays active.

## Reconciliation
| Planned | Shipped |
|---|---|
| S0 spike: vendor CLI writes in temporary homes | As planned (`spike/cli-writes.md`); A2 writer choice per vendor recorded |
| S1 `integrations.mcp` schema and validator in `runtime/config.mts`; `config-migrate` writes it | As planned; `--verify` used, not `--check` (deviations.md) |
| S2 readers on the toon; `--vendor` merge | As planned; merge keeps the oldest `checkedAt` (coordinator fix) |
| S3 `migrate` and the toon block writer | As planned, except a missing toon is refused, not created (a valid toon needs other required sections; deviations.md) |
| S4 ignore rules, docs, version, checks | As planned: `managed.json` and `journal.json` ignored, `mcp.md` and `vendors.md` updated, 2.68.0 |
| (not planned) | Audit hardening over 2 cycles: temp identity from open, cleanup only of its own file, permission bits kept and rechecked, strict access-row keys, forbidden legacy ids, lock hint; 32 tests added |

No-gos: no vendor config is written, nothing is removed, no new skill, no network; `registry.json` is never modified or deleted;
migrated servers gain no `scope` or `source`, so no removal authority (A2's ledger is not created yet).

## Evidence
`plan.md`, `hill.md`, `deviations.md`, `spike/cli-writes.md`, `audit-a1.md`, `audit-a1-cycle-2.md`, `audit-reports/a1-cycle-1/`,
`audit-reports/a1-cycle-2/`. Final verify: whole suite 2,550 of 2,552 pass, 2 skipped, 0 fail; `setup-validator`,
`graphify --check`, `graphify-relations --check`, `changelog --check` and the doctor exit 0. No build, type-check, lint or i18n
command exists. `git diff` checked: no secret files or debug output. Orca was off for S2 onward (`orca=normal`).

## Limits
- The toon is per machine, so each machine runs `migrate --apply` once.
- The cycle-2 fixes were verified by the author with tests and mutants, not by an independent reviewer.
- The vendor list keeps its written order; `[a,b]` and `[b,a]` are equal for `migrate` but render differently.
- Path-based root pinning, as in the other writers (acknowledged in `audit-a1.md`).

## Followups
`_followups.md`, "MCP ids that read as TOON literals are refused late". `writeMcpSection` is split when A2 extends it
(deviations.md). Next: plan A2; critique and bet pitch 10, which was waiting for A1.
