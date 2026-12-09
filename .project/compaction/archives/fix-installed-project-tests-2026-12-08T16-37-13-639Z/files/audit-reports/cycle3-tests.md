# Installed-project fixture test coverage

**Must-fix.** The copied-tree filter still accepts every regular file in a directory admitted by the manifest. The new filter test catches the bug. The existing doctor test passes on a clean copy and still fails on an installed-project copy containing an unlisted local rule.

## Findings

- **must-fix / ai-framework/scripts/orca-preflight.test.mts:489 / `contract/fixes.md`, copy only shipped files and their ancestors / present in the released copier and still present for regular files in admitted directories.** The new branch accepts `stat.isFile()` without `files.has(relative)`. Run the two-test command below from `work/`. It exits 1 with `AssertionError [ERR_ASSERTION]: ai-framework/rules/project-example.md` and `true !== false` at line 522, while the doctor policy test passes. The `probe/key-first` copy moves the key-like fixture marker ahead of the rule and the fixture-only command exits 1 with `AssertionError [ERR_ASSERTION]: ai-framework/rules/example-signing.key` and `true !== false`. The two-test command from `probe/as-is-installed-marker` also reports `Knowledge graph` / `graphify reported invalid knowledge entries` and `1 !== 0` after adding only `ai-framework/rules/probe-local-rule.md` with harmless marker text. The reconstructed released doctor has the same failure with that marker. Adding the regular-file membership check on `probe/strict-installed-marker` passes both tests with the marker present.
- **acknowledged / ai-framework/scripts/orca-preflight.test.mts:487 / `ai-framework/rules/testing.md`, prove a guard test can fail / the coverage gap was present in the released test and persists in the new fixture test.** On clean copies with the file check restored, removing all name filters or removing only the host-ownership filter leaves both tests green. The released doctor also passes with both exclusions removed on a clean copy. The committed fixture supplies neither a manifest-listed skipped name nor a registry-owned listed wrapper. In `probe/control`, adding harmless listed `ai-framework/rules/caveman` and `.claude/skills/probe-wrapper/SKILL.md` markers, with verified ownership for the wrapper, makes the fixture-only command pass intact and exit 1 on either exclusion removal. The failures name the respective marker.
- **acknowledged / ai-framework/scripts/orca-preflight.test.mts:489 / `ai-framework/rules/testing.md`, prove a guard test can fail / new directory-list guard has an introduced coverage gap.** With regular-file membership restored, allowing every directory still passes both tests. `probe/control-no-directory-list-check` adds a destination-directory assertion and the fixture-only command exits 1 with `AssertionError [ERR_ASSERTION]: unlisted project skill directory` and `true !== false`. The widened copy leaves `.claude/skills/project-example` in the destination as an empty directory.

## Mutation results

Use Node v24.21.0 on `PATH` and set `TMPDIR` to the absolute `work/probe/tmp` directory. Commands ran from the indicated copy roots. For example, use this command from `work/`, `probe/strict`, or another copy named below.

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='doctor (fixture|validates)' ai-framework/scripts/orca-preflight.test.mts
```

For the fixture-only controls, use `--test-name-pattern='doctor fixture'`.

| Variant under `probe/` | Fixture filter test | Doctor policy test | Exit |
|---|---|---|---|
| `strict`, regular-file membership restored | Pass | Pass | 0 |
| As reviewed, file membership check absent | Fails on `project-example.md` | Pass on clean source | 1 |
| `no-directory-list-check`, all directories admitted, file list retained | Pass | Pass | 0 |
| `no-name-filters`, remove name exclusions | Pass | Pass | 0 |
| `no-host-filter`, remove registry ownership exclusion | Pass | Pass | 0 |
| `no-copy`, omit the `copyTree` call inside the helper | Fails with `ENOENT` for `shipped-example.md` | Fails with `Unexpected end of JSON input` | 1 |
| `no-copy-filter`, call `copyTree` with its default permissive filter | Fails on `.claude/skills/project-example/SKILL.md` | Pass on clean source | 1 |
| `no-doctor-copy-call`, omit only the doctor's helper call | Pass | Fails with `Unexpected end of JSON input` | 1 |

`control-no-unit-copy-call` omits only the fixture test's helper call. The fixture-only command exits 1 with `ENOENT` for `shipped-example.md`. The doctor policy test uses a separate call.

## Released comparison and verification limits

The doctor policy test retains every released assertion and call after fixture preparation. Its input tree is narrower because it now prunes unlisted directories and non-regular entries. The doctor test still passes on the clean reconstructed release, and the local-rule marker reproduces the released installed-project failure. The added filter test is the direct check for file membership.

`git show HEAD:ai-framework/scripts/orca-preflight.test.mts` returned `fatal: invalid object name 'HEAD'`. I reconstructed the released test by reversing its hunk from `change.diff` on a copy. The first eight-way mutation run exceeded its 27-second subprocess limit. Narrower reruns supplied the results above. The first registry-marker assertion used a mixed-case path while `ownedPaths` returns lowercased paths. The corrected control first asserted registry ownership, then failed only on the intended mutants. The full suite and wider changes outside `contract/fixes.md` remain unverified in this pass.

