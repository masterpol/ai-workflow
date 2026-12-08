# Plan: 09b-manage-mcp — Track A1 (list in the toon, read-only)

**Pitch**: pitch.md  •  **Appetite**: big-batch per track (this plan covers A1 only; A2 and B are planned after A1 ships)  •  **Hill**: hill.md

A1 moves the MCP server list from `.project/mcp/registry.json` into `ai-workflow.toon` (`integrations.mcp.servers`), switches 09a's
`list`, `check` and doctor to it, adds `migrate`, fixes `check --vendor`, ships the ignore rules A2 will need, and runs the vendor
CLI write spike that sizes A2. Nothing in A1 writes to a vendor config.

**Prerequisite (before S1 dispatch):** 07 and 09a are committed, because Orca workers start from HEAD (critique X8). The owner
decides the commits; S0 (spike) can run before that.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S0 | Vendor CLI write spike (temporary homes) | `spike/cli-writes.md` (pitch record; no code) | — | — | S1 | no: runs real vendor CLIs; the coordinator holds the temp-home discipline from 09a S1 | — |
| S1 | `integrations.mcp` in the config schema | `ai-framework/scripts/runtime/config.mts`, `runtime/config.test.mts`, `config-migrate.mts`, `config-migrate.test.mts` | 450 | prerequisite | S0 | yes: self-contained schema and emitter work with clear tests | standard |
| S2 | Readers cut over to the toon; `check --vendor` merge | `ai-framework/scripts/mcp.mts`, `mcp.test.mts`, `workflow-doctor.mts`, `workflow-doctor.test.mts` | 400 | S1 | — | yes: disjoint from S1 once S1 is collected | standard |
| S3 | `migrate` and the toon block writer | `runtime/config.mts` (block writer), `runtime/config.test.mts`, `mcp.mts` (CLI), `mcp.test.mts` | 450 | S1, S2 | — | yes, after S2 (shares `mcp.mts`) | deep (byte-preserving writer, version checks) |
| S4 | Ignore rules, contract and release | `.gitignore`, `ai-framework/integrations/mcp.md`, `ai-framework/docs/vendors.md`, `ai-framework/templates/shipped-files.txt`, `CHANGELOG.md`, `VERSION` | 150 | S2, S3 | — | no: coordinator runs `/changelog`, the graph rebuild and full verification | — |

Distinct files: 14 (cap 15). Changed lines: about 1,450 (cap 1,500). `spike/cli-writes.md` is a pitch record, not shipped.

## Exit criteria per scope (machine-checkable, ≥1 per scope)

### S0 — Vendor CLI write spike
- `test -f .project/pitches/09b-manage-mcp/spike/cli-writes.md` and it has one row per vendor (claude-code, codex, opencode,
  cursor) for each of: add stdio (project scope), add URL, remove, remove of a missing name, interruption (killed after a timeout),
  each with the on-disk outcome (file hash before and after, entry left or not) and whether the command is non-interactive.
- Every run uses temporary `HOME`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `XDG_CONFIG_HOME` and a temporary project;
  `shasum` of the real vendor config files is identical before and after (recorded in the file).
- Output: a recommendation per vendor and scope: vendor CLI or our guarded writer, for A2 sizing (R2, R5, R8).

### S1 — `integrations.mcp` in the config schema
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/runtime/config.test.mts ai-framework/scripts/config-migrate.test.mts` exit 0, with new cases:
  - a built-in `mcp` validator in `config.mts` (like `validateOrca`), so every `loadConfig` caller accepts it with zero problems;
  - each server: id matches 09a's `SERVER_NAME` and is not a forbidden TOON key (`constructor`, `prototype`, `__proto__`);
    `transport` in 09a's set; `vendors` is `all` or a string list of vendor ids; optional `scope` and `source` with fixed grammars;
  - at most 64 servers, and a toon at that limit stays under `MAX_CONFIG_BYTES` (X6);
  - each invalid form produces a stable problem code;
  - `emitToon` writes `integrations.mcp` and `loadConfig` reads it back to an equal model (round trip); unknown-slot
    classification no longer treats `mcp` as unknown (X7).
- A test loads a toon holding `integrations.mcp` through `workflow-doctor` (config check), `skill-defaults resolve-mode`,
  `orca-preflight`/`orca-launch-gate` config reads and `config-migrate --check`, and asserts no new problem (R7).
- `schemaVersion` stays 3; an existing toon without `mcp` loads unchanged (existing config tests pass).

### S2 — Readers cut over to the toon; `check --vendor` merge
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/mcp.test.mts ai-framework/scripts/workflow-doctor.test.mts` exit 0, with new cases:
  - `list`, `check` and the doctor read servers from the toon's `integrations.mcp`; toon absent or without the section → the
    same `absent` outcome 09a had; toon invalid → `registry-unreadable` with the config problem code, never error text;
  - `.project/mcp/registry.json` present while the toon has no `mcp` section → doctor `warn` naming
    `node ai-framework/scripts/mcp.mts migrate`; the file is never read as the list again;
  - `check --vendor codex` keeps every other vendor's rows from the previous `access.json` and replaces only codex rows; rows for
    servers no longer in the list are dropped (X2);
  - `--json` field names and exit codes unchanged; `registry.status` meaning documented for the toon (X5);
  - the doctor's MCP check still spawns no process (existing sentinel).
- `node ai-framework/scripts/workflow-doctor.mts` exit 0 in this repository.

### S3 — `migrate` and the toon block writer
- Same two test files plus `runtime/config.test.mts` exit 0, with new cases:
  - `migrate` previews by default; `--apply` writes only the `integrations.mcp` block of `ai-workflow.toon`: every byte outside the
    block is identical (CRLF, comments, final newline kept) (K19, R4);
  - the candidate is reparsed with `loadConfig` and must have zero problems and only the intended MCP change, otherwise nothing is
    written;
  - publish is version-checked (identity, size, mtime) per `a-writer-reinspects-the-target-at-the-publish-step`, under the config
    lock (`oexLock`); a toon edited during the run is refused;
  - a server already in the toon with different fields is a conflict and stops the migration; an interrupted run can be rerun to
    the same result; `registry.json` is never deleted (the output says it is no longer read);
  - migrated servers carry no ownership (A2 adds removal authority only through approved adoption) (K20);
  - an absent toon is created with `schemaVersion: 3` and only the `mcp` section.

### S4 — Ignore rules, contract and release
- `git check-ignore -q .project/mcp/managed.json` and `git check-ignore -q .project/mcp/journal.json` exit 0;
  `git check-ignore -q .project/mcp/registry.json` exit 1 (K21, R10).
- `grep -q "integrations.mcp" ai-framework/integrations/mcp.md ai-framework/docs/vendors.md`.
- Whole suite `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/*.test.mts` exit 0.
- `node ai-framework/scripts/setup-validator.mts`, `graphify.mts --check` (after rebuild), `graphify-relations.mts --check` and
  `changelog.mts --check` exit 0; `VERSION` minor bump written by `changelog.mts`.

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| R7 — the new section breaks other toon readers | S1 | no | Built-in validator in `config.mts`; cross-reader load test |
| R4/K19 — writing the toon disturbs hand edits | S3 | no | Patch the block span in the original bytes; strict round trip; refuse a non-canonical block |
| X6 — server list pushes the toon over 64 KiB | S1, S3 | no | 64-server cap; size checked before publish |
| X5 — contract drift for `list --json`/`check --json` | S2 | no | Field names and exit codes pinned by existing tests; doc update in S4 |
| X2 — `check --vendor` erases other vendors | S2 | no | Merge by vendor; test |
| R2/R5/R8 — vendor CLI write semantics, user scope, interruption | S0 | **yes** | Spike in temporary homes; feeds A2's plan |
| Toon is Git-ignored: tests must not depend on the checkout's real toon (`unified-toon-config-schema-v2`) | S1–S3 | no | Fixtures only |
| Concurrent edits with pitch 10 on `mcp.mts`, `mcp.md` | S2–S4 | no | 10 builds after A1 ships (X9) |

## Parallel dispatch plan

1. S0 (coordinator) can run now, in temporary homes.
2. After 07 and 09a are committed: S1 (Orca worker, standard).
3. S2 after S1 is collected (worker, standard); S3 after S2 (worker, deep): both touch `mcp.mts`.
4. S4 by the coordinator, then `/audit`.

Applicable rules folded into exits: `ai-framework/rules/security.md` §9 (guarded reads, version-checked writes, no error text),
`testing.md` (each guard has a failing-when-removed test), `boundaries.md` (runtime-boundary imports only).

## Wireframes (UI scopes only, light)

None (no UI).
