# Plan: 09b-manage-mcp — Track A2b (apply adoption, guarded removal, recover)

**Pitch**: pitch.md  •  **Appetite**: big-batch (15 files, 1,500 changed lines)  •  **Hill**: hill.md  •  **Date**: 2026-12-08
**Builds on**: A2a (2.69.0): `readVendorEntries`, `managed.json` (`readLedger`, `writeLedger`), `buildSyncPlan` with its digest.

## Sizing result: the skill moves to Track B

The A2b outline in `plan-a2.md` (B0–B5) sizes to about 1,700 lines over 17 files once B0 (adoption apply, moved from A2a) is added.
To stay in the cap, the `/manage-mcp` skill and its mirrors (old B4) move to Track B, which adds `install` and `connect`: the skill
then describes the whole flow once, and K24 (mirrors in the first track that adds the skill) still holds. A2b ships the commands;
`sync --apply` is usable from the CLI. This move needs the owner's approval at this gate.

## Decisions taken in this plan

- **One lock, two files (B0).** `writeMcpSection` and `writeLedger` gain an internal "lock already held" path; `sync --apply` takes
  the toon lock once and writes the toon, then the ledger. A crash between them leaves a listed-but-not-owned server, which the
  next preview shows as `own` (A2a's ordering rule).
- **Removal goes through the vendor's own CLI where the spike proved it (S0):** Claude Code (`claude mcp remove -s <scope>`, all
  three scopes) and Codex (`codex mcp remove`, user scope only). OpenCode and Cursor go through one guarded JSON entry remover that
  deletes only `mcp.servers.<id>` / `mcpServers.<id>` from the parsed file and re-emits it; a file with comments (`.jsonc`) is
  refused, not rewritten. Every removal is confirmed by rereading the config, never by exit status (Codex exits 0 when nothing was
  removed).
- **Intent-only journal (R3, from A2).** `.project/mcp/journal.json` (Git-ignored since A1, 0600) holds, before each removal, the
  target and its recorded fingerprint, never the entry. `recover` rereads each pending target: gone → drop the ledger record and
  the journal entry; present with the recorded fingerprint → keep it owned, drop the journal entry; anything else → `changed`,
  left for the owner.
- **Confirmations.** `--apply --plan <digest>` must equal the recomputed digest. Any user- or local-scope removal (and every Codex
  removal, which is machine-wide) also needs `--confirm-user-scope`. Removing more than half of the owned targets needs
  `--confirm-count <n>` with the exact number. A write reported `changed` after publish (A2a audit N3) is reread before the ledger
  moves.
- **Keyed fingerprints stay out** (A2a audit A1, acknowledged): the 0600 ledger and the mode check at read are the boundary.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | `sync --apply` for adoption under one lock | `runtime/config.mts`, `runtime/config.test.mts`, `mcp-sync.mts`, `mcp-sync.test.mts` | 350 | — | S2 | yes: clear exits; touches the toon writer | deep |
| S2 | Removal writers | `mcp-remove.mts` (new), `mcp-remove.test.mts` (new) | 550 | — | S1 | yes: new module, injected child runner and fs | deep |
| S3 | Removal rules and journal in `sync --apply` | `mcp-sync.mts`, `mcp-sync.test.mts`, `mcp.mts`, `mcp.test.mts` | 400 | S1, S2 | — | yes, after S1 and S2 | deep |
| S4 | `recover` | `mcp-sync.mts`, `mcp-sync.test.mts`, `mcp.mts`, `mcp.test.mts` | 150 | S3 | — | yes, after S3 | standard |
| S5 | Contract and release | `ai-framework/integrations/mcp.md`, `ai-framework/templates/shipped-files.txt`, `CHANGELOG.md`, `VERSION` | 80 | S4 | — | no: coordinator | — |

Distinct files: 14 (cap 15). Changed lines: about 1,530, tests included. Watch: if S2 passes 650 lines, the Cursor path moves to
Track B with the skill.

## Exit criteria per scope (machine-checkable, ≥1 per scope)

`T=node --experimental-strip-types --disable-warning=ExperimentalWarning --test`. No test runs a real vendor CLI or touches the
real home: child runs are injected and homes are temp directories.

### S1 — `sync --apply` for adoption
- `$T ai-framework/scripts/runtime/config.test.mts ai-framework/scripts/mcp-sync.test.mts` exit 0, with new cases:
  - `--apply` without `--plan`, or with a digest that differs from the recomputed plan → refused (exit 2), nothing written;
  - `adopt` rows add toon lines (`source: adopted`, the row's `scope`, `vendors` = the vendors found) and ledger records;
    `own` rows add ledger records only; records carry this run's `home`, `projectKey` and live fingerprint;
  - one lock: a held toon lock refuses before anything is written; the toon is written before the ledger; a simulated crash
    between them is planned as `own` next time;
  - `remove`, `missing`, `changed` rows are not applied by this scope (S3 adds removal);
  - A1's writer tests pass unchanged (the held-lock path is internal and adds no behavior to the public call).

### S2 — Removal writers
- `$T ai-framework/scripts/mcp-remove.test.mts` exit 0, with new cases:
  - Claude: runs `claude mcp remove <id> -s <scope>` with the probe environment, closed stdin, shell off, timeout and output cap,
    from the project directory; exit status ignored; result decided by rereading the location (`removed`, `still-present`,
    `unknown` on timeout or unreadable reread);
  - Codex: `codex mcp remove <id>` only for user scope; the same reread rule; a project-scope Codex target is refused
    (`no-cli-scope`);
  - JSON remover (OpenCode, Cursor): removes only the target key from the parsed map, keeps every other key and value, writes
    through a same-directory temp with the pinned-ancestor and recheck rules of `writeMcpDataFile`, keeps the file mode, refuses a
    file whose fingerprint for the target differs from the expected one (`changed`), refuses `.jsonc` text with comments, a symlink
    or a non-regular file;
  - no CLI or parser text in any result: fixed codes only; a test plants a secret in the entry and greps every result.
- Every guard fails a test when removed (mutants recorded).

### S3 — Removal rules in `sync --apply`
- `$T ai-framework/scripts/mcp-sync.test.mts ai-framework/scripts/mcp.test.mts` exit 0, with new cases:
  - only `remove` rows are removed, each only while its live fingerprint equals the ledger's (else reported `changed`, untouched);
    `skipped-other-home` and `blocked` rows are never touched;
  - user- or local-scope and Codex removals without `--confirm-user-scope` → refused before any write;
  - removing more than half of the owned targets without the exact `--confirm-count` → refused before any write;
  - the journal entry is written (0600, intent only) before each removal and cleared after the reread confirms; the ledger
    record is dropped only after the reread says `removed`; `unknown` keeps both and exits non-zero;
  - after removals, the output names `node ai-framework/scripts/mcp.mts check` as the next step (09a), without running it;
  - `sync --apply` output stays a projection: no fingerprint, home, value or CLI text.

### S4 — `recover`
- Same test files exit 0, with new cases: no journal → nothing to do (exit 0); each pending target is settled by rereading
  (gone, present with the recorded fingerprint, changed) as described above; an unreadable journal or ledger blocks and changes
  nothing; `recover` never calls a vendor CLI.

### S5 — Contract and release
- `grep -q "sync --apply" ai-framework/integrations/mcp.md && grep -q "recover" ai-framework/integrations/mcp.md`.
- Whole suite `$T ai-framework/scripts/*.test.mts ai-framework/scripts/runtime/*.test.mts` exit 0.
- `setup-validator.mts`, `graphify.mts --check` (after rebuild), `graphify-relations.mts --check`, `changelog.mts --check` and
  `workflow-doctor.mts` exit 0 (or only the pre-existing warning); `VERSION` minor bump (2.70.0).

## Risks

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| R8/K18 — a CLI times out after changing a config | S2, S3 | no (S0 done) | Reread decides; `unknown` keeps journal and ledger |
| R5 — `~/.claude.json` rewritten by Claude itself | S2 | no | Claude's own CLI does the write; reread with fingerprint |
| Codex add/remove silently replace or no-op | S2 | no | Exit status ignored; reread only |
| OpenCode `.jsonc` with comments | S2 | no | Refused, never rewritten |
| Cursor paths unverified (no CLI here) | S2 | no | JSON remover only on the 09a-listed paths; contract says unverified |
| Wrong-target removal (K16/K17) | S3 | no | Fingerprint equality, home and project key from A2a, confirmations |
| Toon and ledger split by a crash | S1 | no | Toon first, then ledger; next preview shows `own` |
| Size overrun | S2 | no | Cursor path moves to Track B if S2 passes 650 lines |

## Parallel dispatch plan

S1 and S2 touch disjoint files but share one worktree, so writers run one at a time (S2 first: the largest unknown), then S1, S3,
S4. S5 by the coordinator, then `/audit`.

Applicable rules folded into exits: `ai-framework/rules/security.md` §9, `testing.md`, `boundaries.md` (runtime deps only: child
runs and hashing through `deps`).

## Wireframes

None (no UI).
