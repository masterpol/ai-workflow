# Shipped: MCP access check (2.67.0)

## Summary
A project lists the MCP servers it expects in `.project/mcp/registry.json`. `mcp.mts list` shows offline which vendor configs declare
each one; `mcp.mts check` asks each installed vendor CLI and saves one state per server and vendor in `.project/mcp/access.json`
(Git-ignored); the doctor's offline `MCP access` check warns when those results are missing, stale, incomplete or unreadable.
This is the read-only first part of the MCP work; `/manage-mcp` (09b) and routing (10) build on it.

## Reconciliation
| Planned | Shipped |
|---|---|
| S1 probe spike in temporary homes | As planned, plus two owner-approved real Figma runs (`spike/probes.md`, findings 1–7) |
| S2 registry reader and `list` | As planned |
| S3 `check`, state mapping, `access.json` | As planned; Codex config-only rows are `unknown`; Claude warning added at audit (owner decision) |
| S4 offline doctor check and ignore rule | As planned; pair coverage (server and vendor) added at audit |
| S5 release wiring | `shipped-files.txt`, `docs/vendors.md` section, 2.67.0; `docs/workflow-doctor.md` does not exist (deviations.md) |
| (not planned) | Audit hardening over 3 cycles: confined, version-checked `access.json` writer; discovery from vetted text; child PATH without project entries; stricter TOML and vendor output recognition |

No-gos: no network calls or registry search, no new skill or command, no `.env` reads, no live probes from the doctor, and no
config values other than server names are kept. Two no-gos hold only partly, by owner decision: `claude mcp list` (Claude's own
status command) can update Claude's user config and start already-approved servers. `check` prints a warning before running it,
and the contract documents it.

## Evidence
`plan.md`, `hill.md`, `deviations.md`, `spike/probes.md`, `audit.md`, `audit-cycle-2.md`, `audit-cycle-3.md`, `audit-reports/`.
Final verify: whole suite 2146 of 2148 pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`,
`changelog --check` and the doctor exit 0. No build, type-check, lint or i18n command exists. `git diff` checked: no secrets or debug
output.

## Limits
- Codex reports only stored credentials, so a logged-in Codex server stays `unknown`; OpenCode 2.4.5 is `unknown`; Cursor is
  unverified (no CLI here).
- The cycle-3 fixes were not independently reviewed (loop limit). In cycle 2 the security reviewer described the planted defect at
  the wrong line, so that review is recorded as not independent.
- Writer limits: an edit within one file-system time tick with the same size is not detected; one system call before the rename.

## Followups
`_followups.md`, "From the 09a-mcp-access-check audit (2026-12-08)" (cycle 1–3 items). Next: shape 09b; carry finding 7 (Codex)
into pitch 10.
