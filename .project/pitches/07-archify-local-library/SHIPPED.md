# Shipped: add-skill keeps installed skill packages out of Git (2.66.0)

## Summary
Project installs, updates, enables and disables now append the missing `.gitignore` rules for `.project/skills/packages/` and
each installed skill's wrapper folders, in the same transaction as the package files. A new doctor check fails when a rule is
missing. The audit also hardened the shared skill transaction that every `add-skill` write uses.

## Reconciliation
| Planned | Shipped |
|---|---|
| S1 `add-skill` appends rules in its transaction | As planned, plus `--expect-gitignore` so apply refuses edits made since preview |
| S2 doctor check `.gitignore (skill packages)` | As planned; fix text includes `--scope project`; symlinked or folder `.gitignore` fails |
| S3 docs and release | `skills.md`, `/add-skill` playbook and its Cursor copy, 2.66.0 |
| Rule format risk | Literal rules only; Git's line rules followed; Git-syntax vendor folders refused (audit cycle 1) |
| Wrapper rules for skills not installed | Required only for skills the registry lists at project scope |
| (not planned) | Shared transaction: last-moment recheck, exclusive creation, rollback that skips untouched files, growing journal, temp ownership (owner chose to fix in this pitch; audit cycles 2 and 3) |
| (not planned) | `installed-upgrade` test runs the new `add-skill update` after upgrading |

No-gos honored: Archify stays in `.project/skills/packages/`; existing `.gitignore` lines are never removed or reordered; no
vendored Archify; `bundle-sync` unchanged; no automated removal of already-committed files.

Size: 12 code, test and doc files (cap 5 for small-batch); logged in `deviations.md`.

## Evidence
`plan.md`, `hill.md`, `deviations.md`, `audit.md`, `audit-cycle-2.md`, `audit-cycle-3.md`, `audit-reports/`. Final verify: whole
suite 2089 of 2092 pass, 2 skipped, 1 failure (`the shipped manifest matches Git`) caused only by pitch 09a's five uncommitted MCP
files; `setup-validator`, `graphify --check`, `graphify-relations --check`, `changelog --check` exit 0. No build, type-check, lint or
i18n command exists.

## Limits
- The cycle-3 fixes were not independently reviewed (audit limit of 3 cycles reached).
- Files already committed stay tracked; `git rm -r --cached <path>` by hand.
- Projects upgraded with skills installed by an older `add-skill` fail the new check until `add-skill update` runs per skill.
- Transaction residuals: one system call between the last check and rename; a crash can leave a temporary file.
- Windows untested.

## Followups
`_followups.md`, "From the 07-archify-local-library audit (2026-12-08)" (four pre-existing items plus two transaction residual lists).
