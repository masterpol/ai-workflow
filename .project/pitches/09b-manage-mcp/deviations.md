# Deviations: 09b-manage-mcp

## A1 S1 (2026-12-08, Orca worker `ctx_9662a17555ef`)

- `config-migrate` has no `--check` flag; the cross-reader test uses its zero-problem `--verify` mode instead (plan S1 exit named `--check`).
- The doctor's config pass row counts `mcp` as an anonymous registered integration; naming it belongs to S2 (doctor) and S4 (contract).
- `source` grammar `registry:<name>@<x.y.z>` allows no `/`. Official MCP registry names are reverse-DNS with a slash
  (`io.github.<owner>/<server>`) and versions may not be plain semver: Track B must widen this grammar (with tests) before `install`.
- The transport list is duplicated in `config.mts` (the config module never imports a script module); a test pins it equal to `mcp.mts`.

## Orca off for the rest of the run (2026-12-08, owner)

The owner asked for `orca=normal` for the rest of the run. S2 was already running on Orca worker `ctx_d70b98367f98`; it is
collected and released as usual. From S3 on, scopes and audit reviewers run without Orca (coordinator or native subagents), and
each phase start passes `orca=normal`.

## A1 S2 (2026-12-08, Orca worker `ctx_d70b98367f98`, plus a coordinator fix)

- `check --vendor` drops rows for servers no longer in the list only for the checked vendor; other vendors' old rows stay until
  their own check (the doctor already ignores pairs that are no longer expected).
- Coordinator fix after collection: the worker set the merged file's `checkedAt` to this run's time even when older rows were
  kept, which would hide stale rows from the doctor's 7-day warning and from pitch 10. The merged file now keeps the older time
  when it keeps older rows; two tests, and two mutants (always new, always old) each fail one.
- `access.json` validation moved from the doctor into `mcp.mts` (`isMcpAccessData` and helpers) so the merge and the doctor accept
  the same snapshot.

## A1 S3 (2026-12-08, coordinator; Orca off)

- `migrate` refuses a missing toon (`toon-missing`) instead of creating one: a valid toon needs the `runtime`, `doctor` and `skills`
  sections, which `config-migrate --apply` creates. The plan's "absent toon is created" exit is replaced by this refusal.
- The block writer is `writeMcpSection` in `runtime/config.mts`; the canonical renderer moved there too (`mcpBlockLines`) and
  `config-migrate` uses it, so both write identical bytes.
- An existing `integrations.mcp` block that is not exactly canonical (a comment or hand formatting inside it) is refused rather
  than rewritten, so nothing the owner wrote there is dropped.
- Mutants: 9 of 9 guards fail a test (the temp/root recheck needed one more test).

## A1 audit cycle 1 (2026-12-08)

- Fixed: the temp-file leak when a write fails before its contents land, the renderer's use of unvalidated input, extra fields in
  kept access rows, the toon mode being widened, legacy `constructor`/`prototype` ids, the dead branch, the docstring and the
  stale-lock hint. 13 tests added; 24 of 24 mutants fail a test. Record: `audit-a1.md`.
- Deferred: `writeMcpSection` length (A2 extends the writer and will split it); vendor ids that read as TOON literals (`null`,
  `true`, `123`) fail closed late → `_followups.md`.

## A2 plan (2026-12-08, owner approved)

- A2 exceeded the big-batch cap (about 2,700 lines over 19 files) and is split into A2a (see and adopt, `plan-a2.md`) and A2b
  (remove, recover, skill). R3 resolved by an intent-only journal: no rollback copies of removed entries.
- Orca bypassed for this run (`orca=normal`, owner accepted the recommendation 2026-12-08). Shared-worktree build: writer scopes
  run one at a time; only read-only work (critique) runs in parallel.

## A2a S1 (2026-12-08, native subagent)

- `readVendorEntries` returns `invalid` (count of names failing `SERVER_NAME`) besides `entries`; `readConfig`'s guarded load is
  shared through a private `loadLocation` (no new access path).
- TOML hashes keep trailing comments on value lines and are sensitive to value reflow (one-line vs multi-line array); both fail
  safe as *changed*. An entry too deep to canonicalize gives `unsupported-form` (guard not in the plan; stops a recursion crash).

## A2a S2 (2026-12-08, native subagent)

- Ledger field is `config` (the `readVendorEntries` label), not `file`; `projectKey` is required for local scope; `home` and
  `projectKey` capped at 4096 characters with no control characters.
- `writeLedger` takes the toon's lock (`ai-workflow.toon.lock`), the one `writeMcpSection` takes: S4 must hold one lock around
  both writes (a variant that runs under a held lock), or it gets `lock-busy`.
- One compact JSON record per line (indented JSON would pass 256 KiB well before the 1,280-record cap); the byte cap can refuse
  `oversize` before the count cap.
- A private file whose mode is not 0600 right after publish is reported `changed`, not undone.
- Three redundant guards were removed instead of left untested (separate vendor-id and scope checks, covered by the label
  allow-list; a separate vanished-file branch, now `foreign`). No `tsc` in this checkout: type stripping only.

## A2a S3 (2026-12-08, native subagent)

- About 617 changed lines (code 232, tests 385), over the 500-line watch: per `plan-a2.md`, S4 (`sync --apply` for adoption) moves
  to A2b. A2a ships the read-only preview; total A2a is about 1,400 changed lines.
- Extra refusal `vendors-unresolved` (vendor discovery failed: `all` and adopt scanning are unknown). `sync` uses exit 2 for usage
  errors and failures, because 1 means "rows to act on".
- Owned entries gone from the vendor and no longer in the toon are `remove` (record only); an entry whose toon line lists other
  vendors only is `adopt`; plan fields `unsupportedVendors` and blocked-row `code` added.
- `EntryReading.home` (in `mcp-vendors.mts`) is the directory the location resolved under, compared as plain text: a symlink alias
  only ever skips a target. `mcp-sync.mts` and `mcp.mts` import each other (no load-time use).

## A2a S5 (2026-12-08, coordinator)

- The full suite caught a runtime-boundary violation: S1 and S3 hashed through `node:crypto`. Hashing now goes through
  `deps.crypto.sha256Hex` (`scanJsonEntries` and `scanTomlEntries` take `deps`); the sync test uses the test helpers instead of
  `node:child_process`, `node:url` and `node:crypto`. A comment reading "any input" tripped the any-type invariant and was reworded.
- `mcp-sync.mts` and its test added to `shipped-files.txt`.
