# Run: workspace-local-data (2026-11-28)

Shipped in bundle v2.64.0.

- [Reconciliation](../pitches/05-workspace-recovery/SHIPPED.md)
- [Audit](../pitches/05-workspace-recovery/audit.md) and [deviations](../pitches/05-workspace-recovery/deviations.md)
- [Hill chart](2026-11-28-workspace-local-data-hill.md)

## Final verification

`node ai-framework/hooks/scripts/pre-ship-verify.mts` exit 0 on the tree with the version entry and ship records: 2588 tests, 2586 pass, 2 skipped, 0 fail. Setup validator, knowledge graph, process relations, workflow doctor and diff sanity passed. No build, typecheck, lint or i18n command exists. The OpenCode service port was freed afterwards.

## Build log

### 2026-11-28 S1

Orca run `run_024f019ee5eb`, one Codex worker (`gpt-6.2-sol`, medium), accepted and released. It stopped once to ask about the file-size rule; see `deviations.md`.

- **Worker evidence (not rerun):** tests failing before the change; three removals (Git overrides and the link rule) each failing a test.
- **Coordinator fixes, each with a failing test first:** the fixed usage line did not name `--local`; the `.opencode` heading looked like a total for the whole folder.
- **Evidence (coordinator):** report tests 28/28 on Node and Bun; no deletion wording found; full verifier exit 0 with 2,585 tests, 2,583 pass, 2 skipped, 0 fail; port freed.
- **Real run here:** exit 0 in about 0.5 s. File and byte totals of all six listed folders, and of every listed entry whose printed name matches a path, equal a separate count; 36,363 files under them kept size, modification time and metadata time.
- **Size:** 4 files, 350 changed lines: at the plan's stop limit, not over it.

### 2026-11-28 audit cycle 1 fixes

- Owner chose to remove the label. Four new or changed tests failed on the old code, then 30/30 on Node and Bun. Removing each of four rules
  (empty `.opencode` group, cut folder, Git override, linked-path cut) fails a test. The reviewer's reproduced cases now say `unknown`, and the
  unreachable results folder shows `incomplete`. The Unicode case was not rerun; no label it could reach remains.
- Real run: totals match a separate count; no file under the listed folders changed. Full verifier exit 0: 2,587 tests, 2,585 pass, 2 skipped.
- **Size is 382 changed lines, over the 350 stop limit.** The coordinator had told the owner it expected to stay within it. Stopped for a decision.
- Security re-check (cycle 2) not yet run.

### 2026-11-28 audit cycle 2

Security re-check: one real defect (R1, an unfinished `.opencode` vanished). Owner tiered it should-fix; fixed test-first. 31/31 tests, verifier
2,586 pass, 398 lines. The fix has no independent review. See [audit.md](../pitches/05-workspace-recovery/audit.md).
