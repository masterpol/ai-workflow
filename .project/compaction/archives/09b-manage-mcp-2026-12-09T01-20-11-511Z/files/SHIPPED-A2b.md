# Shipped: 09b track A2b, MCP sync apply with guarded removal and recover (2.70.0)

## Summary
`node ai-framework/scripts/mcp.mts sync --apply --plan <digest>` carries out the preview: it adopts hand-added servers into
`ai-workflow.toon` (extending a listed server's vendors, or adding an unlisted one with `source: adopted` and the transport its
entries' structure gives) and records owned targets in `managed.json`, all under one toon lock; it removes ledger-owned entries
whose live fingerprint still matches, through `claude mcp remove`, `codex mcp remove` or a guarded JSON remover (OpenCode,
Cursor), decided by rereading the config. An intent-only journal (`.project/mcp/journal.json`, 0600) and `mcp.mts recover` settle
interrupted removals. The `/manage-mcp` skill, registry install and connect are Track B. This pitch stays active.

## Reconciliation
| Planned (`plan-a2b.md`) | Shipped |
|---|---|
| S1 adoption apply under one lock | As planned plus new-server adoption (transport class from entry structure); held-lock handles in a WeakSet; 590 lines (budget 350) |
| S2 removal writers | As planned; fixed codes for timeout, signal, overflow, reread failures; 639 lines (Cursor path kept, under 650) |
| S3 removal rules and journal | As planned; journal merged across runs, cleared not deleted; exit 1 when a removal is not confirmed |
| S4 `recover` | As planned; a target under another home, label or project key stays `changed` |
| S5 contract and release | As planned: `mcp.md` apply, journal and recover sections; `mcp-remove.mts` in the shipped manifest; 2.70.0 |
| Skill and mirrors | Moved to Track B at plan (owner approved) |
| (audit) | Project-at-home aliasing needs `--confirm-user-scope`; throws become `unsupported-form` / `unknown`; journal writer checks; `journal-clear-failed`; recover compares home |

No-gos: no vendor config is written except removal of an entry the ledger owns at its recorded fingerprint; no secret values
stored or printed (fingerprints in 0600 files only; output is allow-listed names and fixed codes); no real vendor CLI in tests;
nothing removed from another home or project key.

## Rabbit holes
R1 (absent input reads as "remove all"): unreadable toon, ledger, journal or config refuses or blocks. R2/R5 (vendor rewrites):
the vendor's own CLI writes Claude and Codex configs. R3: intent-only journal plus `recover`. R8/K18 (timeouts after a write):
reread decides; `unknown` keeps journal and ledger. K16/K17 wrong target: home, label, project key and fingerprint all checked at
removal and at recover; a project config that is the user config counts as user scope.

## Evidence
`plan-a2b.md`, `hill.md`, `deviations.md`, `audit-a2b.md`, `audit-reports/a2b-cycle-1/`. Final verify: whole suite 2,643 of 2,645
pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`, `changelog --check` exit 0; doctor
ready with 1 pre-existing warning (`bundle-sync.test.mts` imports `node:util`). No build, type-check, lint or i18n command exists.
`git diff` checked: no secret files or debug output. Orca bypassed (`orca=normal`).

## Limits
- Size: about 2,000 changed lines against a 1,500 cap (S1 took in new-server adoption; audit fixes about 217).
- Cycle-1 fixes were mutation-checked by the author, not re-reviewed independently.
- The real CLIs were not run: Claude local-scope project key resolution and child-process grandchildren after SIGKILL unverified.
- `refused`/`invalid-target` for a remove row without a ledger record is unreachable through `applySync`; the lookup is tested.
- `applySync` and `removeJsonEntry` exceed 50 lines (single guarded transactions).

## Followups
Track B (install, connect, `/manage-mcp` skill and mirrors, reverse-DNS `source`). Knowledge:
`issues/a-project-config-can-be-the-user-config-when-the-project-is-home`.
