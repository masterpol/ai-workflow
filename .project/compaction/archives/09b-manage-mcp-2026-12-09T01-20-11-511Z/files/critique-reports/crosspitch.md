# Cross-pitch projection: 09b-manage-mcp

Role: cross-pitch-projector. Date: 2026-12-08. All file sets are **projected**, not actual diffs.

## Compared against

- `10-mcp-aware-routing` (pitch only, no `plan.md`)
- `06-workflow-v3-rollout` (pitch only; the other active row in `.project/status.md`)
- Shipped 09a contract: `ai-framework/integrations/mcp.md`, `ai-framework/scripts/mcp.mts`
- Parked pitches were excluded.

## Projected file sets

**09b**

- Scripts and tests: `ai-framework/scripts/{mcp.mts, mcp.test.mts, mcp-vendors.mts, mcp-vendors.test.mts, workflow-doctor.mts, workflow-doctor.test.mts, config-migrate.mts, config-migrate.test.mts}`, `ai-framework/scripts/runtime/{config.mts, config.test.mts}`, and probably new writer or registry-client modules with tests.
- Docs and config: `ai-framework/integrations/mcp.md`, `ai-framework/docs/{vendors.md, workflow-doctor.md}`, `ai-framework/templates/{ai-workflow.example.toon, shipped-files.txt}`, `.gitignore`, `SETUP.md`.
- Skill: `.claude/skills/manage-mcp/SKILL.md`, `.agents/skills/manage-mcp/SKILL.md`, `.opencode/commands/manage-mcp.md`, `.cursor/skills/manage-mcp/SKILL.md`, `ai-framework/workflow/relations.toon`.
- Release: `CHANGELOG.md`, `VERSION`.

**10**: `ai-framework/scripts/orca-dispatch.mts` and its test, the `plan.md` scope template, `/plan` and `/build` playbooks and mirrors, `ai-framework/integrations/{orca-vendors.md, harnesses.md}`, probably `mcp.mts` (freshness and filtered checks), release files.

**06**: acts on three other projects (`ai-framework/`, `.project/`, `ai-workflow.toon`) through `bundle-sync` and `config-migrate`.

## Findings

| ID | Severity | Type | Suggestion and evidence |
|----|----------|------|-------------------------|
| X1 | high | contract-break (shared config) | A new `integrations.mcp` section is reported as `unknown integration "mcp"` unless its validator is registered **in the process that loads the file** (`ai-framework/scripts/runtime/config.mts:538-562`; the registry is an in-memory map filled by `registerIntegrationValidator`, and I found no production caller of it, only tests). Any problem then makes `orca-policy.mts:176-177` return `malformed`, `runtime/env.mts:103` ignore the file's settings, `skill-defaults.mts:94` throw, and `setup-validator.mts:327` and the doctor (`workflow-doctor.mts:707-708`) fail. This would break Orca dispatch, which pitch 10 extends. An invalid `mcp` entry would have the same effect even with registration. Suggestion: require the validator to be built into, or imported by, `config.mts`; decide whether an invalid `mcp` block may disable Orca and other settings; add exit tests per consumer. Also state what an older installed copy does with a toon that has this section. |
| X2 | high | contract-conflict (09a, affects 10) | `check --vendor <id>` filters the rows and then writes only those rows to `access.json`, replacing the whole file (`mcp.mts:269-271`, `mcp.mts:500-501`). 09b's `connect` "re-probes that vendor", so it would erase the other vendors' results. Pitch 10 filters dispatch pools from this file and would read them as having no access, and the doctor would warn about missing rows. Suggestion: 09b should merge per vendor (with a per-row or per-vendor timestamp) or always re-probe all vendors; settle this before 10 plans its freshness rule. |
| X3 | high | contract-gap (09a, affects 09b and 10) | Per `integrations/mcp.md` ("`check`: probes"), only Claude Code can report `connected`: a healthy Codex row is `unknown` (`vendor-reports-config-only`), OpenCode never yields more than `unknown`, and Cursor is `unknown`. Pitch 10 keeps only vendors that are `connected` and treats `unknown` as no access, so Codex, OpenCode and Cursor workers can never qualify. 09b's `connect` loop ("for each vendor not `connected`") also can never succeed for them, and `unknown` rows carry no fix line. Suggestion: 09b should define a success state per vendor for `connect`; record in 10 that it needs a stronger access signal or an explicit owner rule. |
| X4 | medium | projected-conflict (data model) | `ai-workflow.toon` is Git-ignored and per machine (`.gitignore:8`), while 10's `needs: mcp:<server-id>` sits in tracked `plan.md` files, and Orca workers run in other worktrees that do not get the toon. Moving the list from the tracked `registry.json` removes the shared definition of server ids. Suggestion: 09b should state that readers resolve the list from the coordinator checkout, and 10 must define behaviour for a `needs` id absent from the local list (stop and ask, not "no server expected"). |
| X5 | medium | contract-drift (09a surface) | `list --json` and `check --json` expose `registry.status` with `registry-unreadable`, and exit codes depend on it (`integrations/mcp.md`; `mcp.mts:489`, `:494-499`). Moving to the toon changes the meaning of `absent` and unreadable, and `access.json` rows for removed servers stay until the next successful `check`. Suggestion: pin in 09b whether field names and `schemaVersion: 1` stay, update `mcp.md` in Track A (it also says the registry is Git-tracked and that these commands never write vendor configs), and require 10 to filter `access.json` by the current list. |
| X6 | medium | projected-conflict (limits) | The registry allows 256 KiB and 256 servers (`integrations/mcp.md`), but the config parser has a closed schema with a 64 KiB cap shared with Orca and model settings (09b "Knowledge consulted"). A large migration could push the whole toon over the cap and disable the settings 10 relies on. Suggestion: set a lower server limit and make `migrate` and adopt refuse before writing if the result does not load cleanly. |
| X7 | medium | projected-adjacent (shared writer) | `config-migrate.mts:288-290` (`emitToon`) throws on any integration other than `orca`, and `config-migrate.mts:379-381` classifies unknown integration slots separately. 06 runs `config-migrate --apply` in installed projects, and 09b does not list this file. Suggestion: add `config-migrate.mts` to 09b's scope, with tests that a toon holding `integrations.mcp` is never rewritten without it. |
| X8 | medium | sequencing (uncommitted base) | `git status` shows `mcp.mts`, `mcp-vendors.mts`, their tests and `integrations/mcp.md` as untracked, and `workflow-doctor.mts`, its test, `.gitignore`, `shipped-files.txt`, `vendors.md`, `CHANGELOG.md` and `VERSION` as modified (07 and 09a work). 09b projects edits to all of these, and a worker worktree created from HEAD would not contain the 09a code. Suggestion: commit 07 and 09a before 09b or 10 builds. |
| X9 | medium | projected-conflict (09b vs 10) | Shared or likely shared files: `mcp.mts` (10 needs freshness and probably filtered checks), `mcp.md`, `shipped-files.txt`, `relations.toon`, `CHANGELOG.md`, `VERSION`. 09b does not name `/build`, `orca-dispatch.mts`, `orca-vendors.md` or `harnesses.md`, so the core of 10 is disjoint. Suggestion: ship 09b Track A (the list move and contract change) before 10 is planned, or declare that 10 goes first against `registry.json` and 09b carries the compatibility. Today 10 names only 09a as a dependency. |
| X10 | low | projected-adjacent (rollout) | 06 syncs a pinned release to three projects. If 09b's release is the pinned one, each project also needs the one-time `migrate`, the new ignore rule and `registry.json` retirement; if only Track A or the 09a state is pinned, the rollout notes must say which. `.project/mcp/managed.json` is not ignored today (`git check-ignore` matches only the toon and `access.json`), so the rule must also reach installed projects. |
| X11 | low | appetite signal | The projected Track A set alone (scripts, tests, config loader, migrator, doctor, docs, example, ignore rule) is likely above the 15-file cap before the skill and mirrors are counted. Suggestion: have the plan state which track owns the skill, mirrors and `relations.toon`, so the shared files are edited in a known order. |
| X12 | low | record drift | `.project/status.md` still shows 09b as "draft; ready to shape", appetite "tbd", while the pitch says shaped and big-batch. Suggestion: update at the bet gate. |

## Overlap classification

- 09b and 10: adjacent on code, with shared contract files (X2 to X5, X9).
- 09b and 06: adjacent through `config-migrate`, the toon and shipped files (X7, X10).
- 09b and shipped 07/09a work: same files, still uncommitted (X8).

## Limits

Findings come from reading and searching the files. I ran no tests and did not load a toon with an `integrations.mcp` section, so X1 is inferred from the code paths cited. Confirm at `/plan`, and rely on `cross-pitch-conflict-checker` at `/audit` for actual diffs.
