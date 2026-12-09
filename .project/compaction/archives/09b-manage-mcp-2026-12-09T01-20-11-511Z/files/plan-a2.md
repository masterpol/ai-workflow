# Plan: 09b-manage-mcp — Track A2 (adopt and remove), split into A2a and A2b

**Pitch**: pitch.md  •  **Appetite**: big-batch per track (15 files, 1,500 changed lines)  •  **Hill**: hill.md  •  **Date**: 2026-12-08

## Sizing result: A2 exceeds its cap, so it ships as two tracks

The pitch says `/plan` sizes each track after the R2 spike and stops if one exceeds its cap. Sized against the spike
(`spike/cli-writes.md`), A2 as written is about 2,700 changed lines over 19 files: entry fingerprints, the ownership ledger, the
`sync` plan, approved adoption, guarded removal through two vendor CLIs and one JSON writer, recovery, and the skill with its
three mirrors. That is over both caps. The plan splits it on the line the pitch already draws between *see* and *change*:

- **A2a — see and adopt (2.69.0):** entry fingerprints, `managed.json`, the `sync` preview with all groups, and `sync --apply` for
  approved adoption only. Writes only `ai-workflow.toon` (through A1's block writer) and `managed.json`. No vendor config is written.
- **A2b — remove, recover and the skill (2.70.0):** guarded removal (Claude and Codex CLIs with reread confirmation, our JSON entry
  remover for OpenCode and Cursor), the journal and `recover`, the mass-removal and user-scope confirmations, and `/manage-mcp`
  with its mirrors.

Track B (install and connect) is planned after A2b ships, as before. This split needs the owner's approval at this gate.

## Decisions taken in this plan

- **No rollback copies (R3).** A removal never stores the removed entry, so no secret value is ever written by the skill. The
  journal records intent only (target and entry hash); `recover` reconciles it by rereading the config: entry gone → drop the
  ledger record; entry present with the recorded hash → keep it managed; anything else → *changed*, left alone. Undoing a
  removal means re-adding the server (Track B's `install`, or the vendor's own command).
- **Fingerprints are full SHA-256 of the canonical entry**, stored only in the Git-ignored `managed.json`, never printed. JSON
  entries are canonicalized (sorted keys); a Codex TOML entry is the normalized text of its `[mcp_servers.<id>]` table and its
  subtables. A `.jsonc` file with comments stays *unparseable*, as in 09a, so that vendor is blocked rather than guessed.
- **Adoption covers two cases (K20):** a server a vendor has that the toon lacks (adds a toon line with `source: adopted` and the
  ownership record), and a toon server that a vendor has but `managed.json` does not own (for example after `migrate`): ownership
  record only, toon line unchanged.
- **`managed.json` lives in `mcp-sync.mts`**, not its own module, to keep A2a inside the file cap. Its writer reuses A1's
  `access.json` publish path, generalized to a named file under `.project/mcp/`.

## Scopes — Track A2a

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | Vendor entry fingerprints | `ai-framework/scripts/mcp-vendors.mts`, `mcp-vendors.test.mts` | 350 | — | S2 | yes: one module, read-only, clear tests | standard |
| S2 | `managed.json`: schema, guarded read, guarded write | `ai-framework/scripts/mcp-sync.mts` (new), `mcp-sync.test.mts` (new), `mcp.mts` (writer generalized), `mcp.test.mts` | 400 | — | S1 | yes: disjoint from S1 | deep (writer, ownership marker, lock) |
| S3 | `sync` preview: groups, refusals, plan digest | `mcp-sync.mts`, `mcp-sync.test.mts`, `mcp.mts` (CLI), `mcp.test.mts` | 400 | S1, S2 | — | yes, after S1 and S2 are collected | deep (safety rules, digest) |
| S4 | `sync --apply` for adoption | `mcp-sync.mts`, `mcp-sync.test.mts`, `runtime/config.mts` (split `writeMcpSection`), `runtime/config.test.mts` | 300 | S3 | — | yes, after S3 | deep (two-file ordering, version checks) |
| S5 | Contract and release | `ai-framework/integrations/mcp.md`, `CHANGELOG.md`, `VERSION` | 80 | S4 | — | no: coordinator runs `/changelog`, graph rebuild and full verification | — |

Distinct files: 11 (cap 15). Changed lines: about 1,530, tests included (cap 1,500; the margin is inside estimation error and is
watched at S3: if S3 passes 500 lines, S4 moves to A2b).

## Exit criteria per scope (machine-checkable, ≥1 per scope)

Test command below is `T=node --experimental-strip-types --disable-warning=ExperimentalWarning --test`.

### S1 — Vendor entry fingerprints
- `$T ai-framework/scripts/mcp-vendors.test.mts` exit 0, with new cases:
  - `readVendorEntries(vendor, roots, deps)` returns, per location, `{ scope, file label, projectKey?, entries: name → hash }`
    or the same refusal and `unparseable` codes `readVendorConfigs` gives; it reuses `readGuarded` (no new file access path);
  - JSON: equal entries with different key order hash equal; any value change (command, args, env value, url, headers) changes
    the hash; Claude local scope reads only `projects.<realpath>.mcpServers`; OpenCode nested `mcp.servers` wins over flat `mcp`;
  - TOML: `[mcp_servers.x]` plus `[mcp_servers.x.env]` hash as one entry; a change in a subtable changes the hash; whitespace and
    comment lines do not; a multi-line string or an inline table the scanner cannot bound → `unsupported-form`, never a hash;
  - no hash, value or key other than server names appears in any printed field (test greps rendered output for fixture secrets).
- Existing `mcp-vendors.test.mts` and `mcp.test.mts` cases pass unchanged.

### S2 — `managed.json`
- `$T ai-framework/scripts/mcp-sync.test.mts ai-framework/scripts/mcp.test.mts` exit 0, with new cases:
  - schema `{ schemaVersion: 1, records: [{ server, vendor, scope, file, home, projectKey?, hash, adoptedAt }] }`, strict keys,
    server and vendor ids by 09a's grammars, `home` an absolute path or `null` for project scope, at most 64 × 4 × 5 records,
    256 KiB cap; any other form → `managed-unreadable` with a fixed code, never parser text;
  - absent file → empty ledger; unreadable or invalid file → every vendor blocked (R1: never "nothing is managed");
  - the writer refuses to replace a file that is not a valid ledger (ownership marker, the 09a cycle-2 followup), keeps mode
    0600, publishes version-checked under `oexLock`, and leaves no temp file on failure; `access.json` keeps its behavior through
    the same generalized writer (existing tests unchanged);
  - `git check-ignore -q .project/mcp/managed.json` exit 0 (rule shipped in A1).

### S3 — `sync` preview
- Same test files exit 0, with new cases:
  - refusals: toon absent → `toon-missing`; invalid → `toon-invalid` with the config code; no `integrations.mcp` section →
    `no-mcp-section`; each prints the fix line and exits 2 with no plan;
  - groups, each row `server`, `vendor`, `scope`, `file` label: *adopt* (vendor has it, toon lacks it), *own* (toon has it, vendor
    has it, ledger does not own it), *remove* (ledger owns it, toon lacks it), *missing* (toon lists the vendor, vendor lacks it),
    *changed* (ledger hash ≠ live hash), *blocked* (any vendor input unreadable: that vendor's rows are all blocked), *unchanged*;
  - a ledger record whose `home` differs from this run's resolved home is *skipped (other home)*, never *remove*;
  - project-scope rows name the file and mark it shared and tracked (S3 critique);
  - `plan: sha256:<first 16>` is the digest of the canonical plan; the same inputs give the same digest; any change to toon,
    vendor entry or ledger changes it;
  - `--json` output schema pinned by a test; exit 0 when the plan is empty, 1 when it has actions, 2 on refusal;
  - preview writes nothing (file hashes of toon, ledger and fixture vendor configs equal before and after).

### S4 — `sync --apply` for adoption
- `mcp-sync.test.mts` and `runtime/config.test.mts` exit 0, with new cases:
  - `--apply` without `--plan <digest>`, or with a digest that differs from the recomputed plan → refused, nothing written;
  - *adopt* rows add toon lines (`source: adopted`, `scope`, `vendors` = the vendors found) through the A1 block writer, then
    ledger records; *own* rows write ledger records only; the toon is written before the ledger, so a crash between them leaves
    a server listed but not owned, which the next preview shows as *own* (test simulates the crash);
  - *remove*, *missing* and *changed* rows are listed as "not applied in this version" and nothing is changed for them;
  - a toon or vendor config edited between preview and apply is refused by the digest; a toon edited during the write is
    refused by A1's version check;
  - `writeMcpSection` is split into named steps (render, check, publish) with no behavior change: A1's writer tests pass
    unchanged (deviation carried from A1).
- Mutants: every refusal guard in S2–S4 fails at least one test when removed (recorded in `deviations.md`).

### S5 — Contract and release
- `grep -q "managed.json" ai-framework/integrations/mcp.md` and `grep -q "sync" ai-framework/integrations/mcp.md`.
- Whole suite `$T ai-framework/scripts/*.test.mts ai-framework/scripts/runtime/*.test.mts` exit 0.
- `node ai-framework/scripts/setup-validator.mts`, `graphify.mts --check` (after rebuild), `graphify-relations.mts --check`,
  `changelog.mts --check` and `workflow-doctor.mts` exit 0; `VERSION` minor bump written by `changelog.mts`.

## Track A2b outline (planned in detail after A2a ships)

| ID | Name | Files (expected) |
|----|------|------------------|
| B0 | `sync --apply` for adoption (moved from A2a S4 on 2026-12-08: S3 passed 500 lines); hold one toon lock across the toon and ledger writes | `mcp-sync.mts`, `runtime/config.mts`, tests |
| B1 | Removal writers: Claude and Codex CLI wrappers with timeout, closed stdin, temp-free env, reread confirmation; JSON entry remover for OpenCode and Cursor (patch only `mcp.servers.<id>` / `mcpServers.<id>` span, version-checked) | `mcp-remove.mts`, `mcp-remove.test.mts` |
| B2 | Removal rules in `sync --apply`: exact target and hash match, home match, user-scope confirmation, mass-removal count typed back, journal before each removal, ledger drop only after reread | `mcp-sync.mts`, `mcp-sync.test.mts` |
| B3 | `recover`: reconcile the journal by rereading | `mcp-sync.mts`, `mcp.mts`, tests |
| B4 | `/manage-mcp` skill and mirrors (K24, K15 Cursor byte copy), relations, shipped list, README | `.claude/skills/manage-mcp/SKILL.md`, `.agents/skills/manage-mcp/SKILL.md`, `.opencode/commands/manage-mcp.md`, `.cursor/skills/manage-mcp/SKILL.md`, `relations.toon`, `shipped-files.txt`, `README.md` |
| B5 | Contract and release | `mcp.md`, `CHANGELOG.md`, `VERSION` |

Expected: 15 files, about 1,450 lines. If B1 alone passes 600 lines, the Cursor writer moves to Track B.

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| R1 — an unreadable input reads as "remove all" | S2, S3 | no | Unreadable toon refuses; unreadable ledger or vendor config blocks that vendor |
| R3 — rollback holds secrets | A2b | no | Decided above: intent-only journal, no copies |
| R4/K19 — toon writes disturb hand edits | S4 | no | A1 block writer unchanged; split is refactor only |
| K16/K17 — removing the wrong entry | S1, S3 | no | Exact target plus fingerprint; home mismatch skips |
| K18/R8 — CLI timeout leaves state unknown | A2b | no (spike done) | Reread before dropping a record; journal keeps it pending |
| K23/R9 — secrets in output | S1, S3 | no | Projection with fixed codes; test greps output for fixture secrets |
| X5 — contract drift | S3, S5 | no | `--json` schema pinned by test; contract updated |
| Size overrun | S3 | no | Watch at S3; S4 moves to A2b if over |
| Concurrent edits with pitch 10 on `mcp.mts`, `mcp.md` | all | no | Pitch 10 builds after A2b (or after A2a, if 10's plan touches only `check`) |

## Parallel dispatch plan

1. S1 and S2 in parallel (disjoint files; S2 touches `mcp.mts` only for the writer).
2. S3 after both are collected (shares `mcp-sync.mts` and `mcp.mts`).
3. S4 after S3. S5 by the coordinator, then `/audit`.

Applicable rules folded into exits: `ai-framework/rules/security.md` §9 (guarded reads, version-checked writes, no error text),
`testing.md` (each guard has a failing-when-removed test), `boundaries.md` (runtime-boundary imports only).

## Wireframes (UI scopes only, light)

None (no UI).
