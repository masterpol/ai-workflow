# Shipped: 09b track B1, MCP install from the official registry (2.71.0)

## Summary
`mcp.mts find` and `inspect` read the official MCP registry (`https://registry.modelcontextprotocol.io/v0.1`) through the bundle's
first network path, a bounded HTTPS GET in the runtime (fixed origin, no redirects, size and time caps, TLS verified), and print
an allow-listed projection. `install` previews and, with `--apply --plan <digest>`, adds a pinned npm, PyPI or remote server to
`ai-workflow.toon`, each chosen vendor (Claude `mcp add-json`, Codex `mcp add`, guarded JSON adder for OpenCode and Cursor) and the
ownership ledger, with secrets written only as environment references. `connect` and the `/manage-mcp` skill are track B2.

## Reconciliation
| Planned (`plan-b.md`) | Shipped |
|---|---|
| S1 bounded HTTPS GET | As planned (`NetDeps.httpsGet`, fixed codes, test-only trust); 183 lines |
| S2 registry client, `find`, `inspect` | As planned; forms keep withheld fields with reasons; `find` kept in B1 despite 735 lines |
| S3 shared JSON entry editor | As planned (`mcp-json-entry.mts`; remove moved, add-if-absent, create under a pinned root) |
| S4 `install` | As planned with CLI syntax checked in temp homes; Codex refuses env references, SSE and non-bearer headers (no CLI flags); Cursor gets no references (syntax unverified) |
| S5 contract and release | As planned: `mcp.md` registry and install sections; 2.71.0 |
| (audit) | CLI failures never owned; reread must match the written entry; strict npm semver; env-name deny-list and `already set` mark; shared `isUserConfigFile`; `toonKept` notice |

No-gos: no secret values stored or printed (references only; deny-listed names refused); nothing written without a preview and an
approved digest; no OAuth run; `list`, `check`, `sync`, `recover` and the doctor make no network call (tested).

## Rabbit holes
R6 (registry values injected into configs): allow-listed projection, grammars per field, argv with `shell: false`. K9 (same-name):
an id in the toon, the ledger or any vendor refuses, re-confirmed before each write. K22 (registry bounds): fixed origin, no
redirects, 10 s, 1 MiB, 3 pages. Supply chain: exact versions only (strict semver for npm), versions in written commands, preview
shows package and version before approval.

## Evidence
`plan-b.md`, `hill.md`, `deviations.md`, `spike/env-references.md`, `audit-b1.md`, `audit-reports/b1-cycle-1/`. Final verify: whole
suite 2,716 of 2,718 pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`, `changelog --check`
exit 0; doctor ready with 1 pre-existing warning. No build, type-check, lint or i18n command exists. `git diff` checked: no secret
files or debug output. Orca bypassed (`orca=normal`).

## Limits
- Size: about 2,800 changed lines against a 1,500 cap, including about 470 in audit fixes (mostly tests).
- Cycle-1 fixes were mutation-checked by the author, not re-reviewed independently.
- Real npm and uv resolution and real vendor CLIs beyond the temp-home checks were not exercised; Cursor reference syntax unverified.
- Remote URLs to loopback or link-local hosts are installable (the MCP client connects).

## Followups
Track B2 (`connect`, `/manage-mcp` skill and mirrors). Knowledge:
`patterns/a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it`.
