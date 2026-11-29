# S2 brief: doctor problem 5 and the three guides

Read first: `../plan.md` sections **Behavior › S2** and **Exit criteria › S2** (they are the contract), `../pitch.md` (claim, non-claims, no-gos;
ignore the "Wider proposal" section), `ai-framework/rules/security.md` section 9, `testing.md`, `coding-standards.md`.

## Problem 5
`ai-framework/scripts/workflow-doctor.mts` puts parser messages into results, so a linked JSON file leaks the start of an outside file. Known
places: the JSON validity check, both `.codex/hooks.json` branches, the inline hook parse, the settings parse near the end of the hooks checks,
and the legacy routes file. Search for others: any helper or imported module the doctor calls that returns parser text for a JSON file counts.
If a fix needs a file outside your authorized paths, stop and report it.

- Fixed text that names the project-relative file. No parser message, no file content. Keep check names, pass/fail/warn statuses and exit code.
- A read error that is not a parse error must still be told apart from invalid JSON.

## Tests (first, and failing on the current code for the printed marker itself)
- Sweep: in a disposable fixture, replace each `.json` file one at a time with invalid text holding a marker; run the doctor in text and JSON;
  the marker appears nowhere; when the doctor reads that file there is a failed or warned result for it. Build the list by walking the fixture.
  Each case needs a clean baseline on the same fixture. State which files the doctor never reads.
- Linked-file case: a `.claude/settings.json` that is a link to an outside marker file prints nothing of it.
- Remove each changed message once, show a test fails, put it back.
- Never run `workflow-doctor --fix`, opencode or `--live-opencode` against this checkout. Fixtures only, harmless markers.

## Guides: `ai-framework/docs/versioning-and-sync.md`, `ai-framework/docs/workflow-doctor.md`, `README.md`
Short, plain, in the existing style. They must say:
- Sync, **the preview included**, runs the project's own skill-sync script: use it only on trusted projects. It does not make untrusted projects safe.
- An upgrade has these link fixes only when it is started with the **new** release's sync tool, run from the project root, with the exact command
  (verify it against `bundle-sync.mts` usage; use a placeholder for the new release's folder). A 2.64.0 project's own old tool does not.
- Sync now stops on a linked or non-plain sync status file or `.project`, and on linked source folders or directly read source files; a linked
  source root still works; linked leaf files in synced folders are still skipped.
- Fix any sentence that now contradicts this, including advice to preview a project that is not trusted.
- Do not claim every link route is closed, or that sync is all or nothing.

## Rules
Only the five authorized paths. The other uncommitted changes in them are earlier work: keep them. If your added and removed lines would pass
170, stop and report. Do not drop tests to fit. If you find another link route, report it; do not fix it.

## Checks
`node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workflow-doctor.test.mts` and `bun test` on
the same file, exit 0.

## Report (in worker_done)
Red evidence, places found, files the doctor never reads, counts for both runtimes, mutation results, changed-line count, changed assertions,
other routes noticed, anything unmet.
