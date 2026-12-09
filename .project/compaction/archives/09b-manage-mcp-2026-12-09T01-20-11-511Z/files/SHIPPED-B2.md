# Shipped: 09b track B2, MCP connect and the /manage-mcp skill (2.72.0)

## Summary
`mcp.mts connect <id> [--vendor <v>]` probes one listed server with 09a's probes, merges the rows into `access.json`, and for each
vendor not `connected` prints the constant fix text and the names (never values) of environment variables that vendor's entry
references and that are unset or empty here. It runs no login. The `/manage-mcp` skill (Claude Code; Codex and OpenCode loaders,
Cursor byte copy) walks `list`, `check`, `migrate`, `sync`, `recover`, `find`, `inspect`, `install` and `connect`, with a preview
and the human's approval before every write and before the first probe in a session. This closes pitch 09b.

## Reconciliation
| Planned (`plan-b.md`, "Track B2 plan") | Shipped |
|---|---|
| C1 `connect` | As planned; names are the union across a vendor's configs; exit 1 also when the access write is refused or no vendor resolves; `check` gained a server filter; `readVendorConfigTexts` exported |
| C2 `/manage-mcp` skill and mirrors | As planned; `relations.toon` entry (reads `rules/security.md`); `what-you-get.md` paragraph |
| C3 contract and release | As planned: `mcp.md` `connect` section and usage; shipped manifest; 2.72.0 |
| (audit) | Codex names read from the server's own tables by a scan gated on the TOML line check (malformed or multi-line values drop every name); shared `mergeAccessRows`; skill asks before probing (Claude's status command starts servers and may rewrite `~/.claude.json`); strict flag parsing; guard tests |

No-gos: no secret values stored or printed (names only, grammar-gated); no login or OAuth run; every write but the derived
`access.json` previewed and approved; the probe itself is approved first through the skill.

## Rabbit holes
R6 (config text reaching output): only grammar-checked names, labelled ids and constant fix texts are printed; a hostile Codex
file can no longer smuggle a value through a string or an unclosed array (PoC now yields nothing). K14 (host tools first): the skill
points to Claude Code's `/mcp` before itself.

## Evidence
`plan-b.md`, `hill.md`, `deviations.md`, `audit-b2.md`, `audit-reports/b2-cycle-1/`. Final verify: whole suite 2,730 of 2,732
pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`, `changelog --check` exit 0; doctor
ready with 1 pre-existing warning (`bundle-sync.test.mts` imports `node:util`). No build, type-check, lint or i18n command exists.
`git diff` checked: no secret files or debug output. Orca bypassed (`orca=normal`).

## Limits
- Size: about 1,000 changed lines, audit fixes and tests included.
- Cycle-1 fixes were mutation-checked by the fixer (11 of 11 killed) and rerun by the coordinator, not re-reviewed independently.
- Real vendor CLIs were not run (stubs and temp homes only). Cursor reference syntax remains unverified.
- `connect` names only what the entry references: a server that reads a variable without referencing it is not covered.

## Followups
Import cycle between `mcp.mts` and `mcp-connect.mts`; a refused previous `access.json` is overwritten (same as `check --vendor`).
Knowledge: `patterns/read-names-from-a-validated-structure-never-from-a-line-scan`.
