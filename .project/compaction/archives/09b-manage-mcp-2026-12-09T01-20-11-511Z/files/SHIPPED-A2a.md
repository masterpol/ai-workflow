# Shipped: 09b track A2a, the MCP sync preview and ownership ledger (2.69.0)

## Summary
`node ai-framework/scripts/mcp.mts sync` previews, read-only, what adopting and removing MCP servers would do: each vendor config
target is grouped `adopt`, `own`, `remove`, `missing`, `changed`, `blocked`, `skipped-other-home` or `unchanged`, shared tracked
files are flagged, and a plan digest covers every input. Vendor entries are fingerprinted (never printed), and the ownership ledger
`.project/mcp/managed.json` has its schema, guarded reader and 0600 writer. Nothing writes a vendor config, the toon or the ledger
yet: applying adoption and removal is track A2b. This pitch stays active.

## Reconciliation
| Planned (`plan-a2.md`) | Shipped |
|---|---|
| A2 as one track | Split at /plan into A2a and A2b (about 2,700 lines over 19 files; owner approved) |
| S1 entry fingerprints | As planned; `invalid` count added; deep-nesting guard added (deviations.md) |
| S2 `managed.json` | As planned with field `config` (not `file`), required `projectKey` for local scope, compact one-record-per-line text, toon lock shared with `writeMcpSection` |
| S3 `sync` preview | As planned plus `vendors-unresolved` refusal and exit 2 for usage errors; about 617 lines, over the 500-line watch |
| S4 `sync --apply` for adoption | Moved to A2b (B0) by the plan's own rule after S3 |
| S5 contract and release | As planned: `mcp.md` sync, fingerprint and ledger sections; 2.69.0 |
| (not planned) | Boundary fix (hashing through `deps.crypto`); audit hardening: a ledger with group or other bits is `not-private`, the digest covers toon fields, ignored names and each location's home; 4 tests and 6 mutants added |

No-gos: no vendor config, toon or ledger is written by `sync`; nothing is removed; no secret values stored or printed (fingerprints
only, in the Git-ignored 0600 ledger); no network, no child process in `sync`.

## Rabbit holes
R1 (absent or invalid input reads as "remove all"): unreadable toon refuses, unreadable or non-private ledger and unreadable vendor
configs block. R3: intent-only journal decided for A2b. R9: output is a projection of allow-listed names and fixed codes. K16/K17:
exact target plus fingerprint, other home skipped. R2, R5, R8 stay with A2b (spike recorded).

## Evidence
`plan-a2.md`, `hill.md`, `deviations.md`, `audit-a2a.md`, `audit-reports/a2a-cycle-1/`. Final verify: whole suite 2,596 of 2,598
pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check` and `changelog --check` exit 0; doctor
ready with 1 pre-existing warning (`bundle-sync.test.mts` imports `node:util`). No build, type-check, lint or i18n command exists.
`git diff` checked: no secret files or debug output. Orca bypassed (`orca=normal`).

## Limits
- Cycle-1 fixes were mutation-checked by the author, not re-reviewed independently.
- No ledger owner (uid) check: the runtime has no uid accessor; the mode check is skipped on Windows.
- Fingerprints are unkeyed SHA-256; a keyed form is an A2b plan item.
- `unsupportedVendors` is derived from inputs already in the digest; its own digest term is not independently tested.

## Followups
A2b plan items: B0 adoption apply under one lock; reread after a write reported `changed`; consider keyed fingerprints.
Knowledge: `patterns/a-machine-local-ownership-file-proves-its-writer-by-mode`.
