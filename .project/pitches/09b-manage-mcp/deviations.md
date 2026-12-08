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
