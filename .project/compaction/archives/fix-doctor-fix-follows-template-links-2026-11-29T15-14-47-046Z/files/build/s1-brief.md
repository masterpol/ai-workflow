# S1 brief: sync link problems 2, 3, 4 and the trust notice

Read first: `../plan.md` sections **Behavior › S1** and **Exit criteria › S1** (they are the contract), `../pitch.md` (claim, non-claims, no-gos;
ignore the "Wider proposal" section), `ai-framework/rules/security.md` section 9, `testing.md`, `coding-standards.md`.

## Where, in `ai-framework/scripts/bundle-sync.mts`
- Status file: read near the "First sync: no manifest yet" catch (today any failure counts as first sync) and written near the end of the run.
- Source walk: `walk` checks only the starting folder. Also the individually checked files and the `VERSION` read, plus any other source read you find.
- Case rename: `applyEntry` renames before `assertNoSymlinkPath`.

## Rules
- Test first. Each new test must fail on the current code for the effect itself; paste that run. Then fix.
- Each refusal test: a clean run on the same fixture succeeds first; the changed run reports the refusal; the outside folder is unchanged by bytes
  and names; no marker text appears in the project or the output; the project tree is unchanged.
- A linked **source root** must keep working; the test passes the unresolved link path.
- Linked leaf files inside a synced source folder stay skipped, as today. Keep existing assertions; list and justify any you change.
- Remove each new guard once, show a test fails, put it back.
- Refusal messages are fixed text plus a project-relative or source-relative path, quoted; no raw system message, link target or absolute path.
- All fixtures in temporary folders with harmless markers. Never run the sync with --apply against this checkout.
- Only `bundle-sync.mts` and `bundle-sync.test.mts`. The other uncommitted doctor changes and the existing uncommitted next-step message are earlier work: keep them.
- If the added and removed lines of your change would pass 250, or a fix needs another file, stop and report. Do not drop tests to fit.
- If you find another link route, report it; do not fix it.

## Checks
`node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/bundle-sync.test.mts` and `bun test` on the same file, exit 0.

## Report (in worker_done)
Red evidence, final counts for both runtimes, mutation results, changed-line count, changed assertions, other routes noticed, anything unmet.
