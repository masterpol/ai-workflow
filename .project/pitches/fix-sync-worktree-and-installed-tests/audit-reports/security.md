# Security review

The linked-worktree test passes. The same production hunk suppresses the upgrade advisory for a valid single-marker legacy hook and fails the existing regression test. The root-specific skip preserves the injected permission-refusal check.

## Findings

| Severity | File and line | Rule or contract | Failure scenario and evidence | Fix |
| --- | --- | --- | --- | --- |
| must-fix | ai-framework/scripts/bundle-sync.mts:559 | Contract item 1 limits the change to handling `ENOTDIR` for the advisory lookup. | Introduced. A project with an existing graph and a legacy hook containing just the shipped workflow marker loses its graphify migration advisory. The targeted test in evidence A failed with `ERR_ASSERTION: the older after-commit rebuild is named`. Restoring the previous hunk made this assertion pass. This is a release-blocking contract regression. | Restore the original OR between the marker checks and keep the local `ENOTDIR` handler. |
| should-fix | ai-framework/scripts/workflow-contracts.test.mts:14 | Contract item 2 requires the source checkout to keep enforcing the guide assertions. | Introduced for the three kickoff checks. When the source guide disappears, all three kickoff checks pass and the independent title check skips. Evidence B reports `pass 3, fail 0, skipped 1` with the guide absent. Changing only the first line while keeping the bundle name in the body does fail the independent title check. Removing both the title and the identifying body text defeats that check's guard too. | Use a source-checkout signal independent of the guide in a source-only presence and title check. |
| should-fix | ai-framework/scripts/workflow-contracts.test.mts:13 | Security §9 and checklist G require a bounded guarded reader for project files before matching. | Introduced for unrelated selected tests. An installed project's `SETUP.md` directory aborts module loading even when selecting only the audit-completion test. Evidence C reports `EISDIR: illegal operation on a directory, read` before that test starts. The changed read also has no checks for links or size before passing content to the title matcher. The affected kickoff tests previously read the guide when they ran. | Classify the optional guide with a bounded regular-file reader. Keep classification inside the guide-dependent checks. |
| acknowledged | ai-framework/scripts/bundle-sync.mts:556 | Security §9 requires refusal to remain distinct from absence when it could authorize a write. Contract item 1 allows `ENOTDIR` at this advisory lookup. | Introduced and scoped to advice. A regular file named `.git/hooks` also produces `ENOTDIR`. The preview succeeds with no advisory. A directory in place of the final hook still gives `EISDIR`, and a denied regular hook gives `EACCES`, both exit 1. See evidence D. Sync file selection, writes and deletions precede the lookup. | Keep the handler local and the other errors visible. |
| acknowledged | ai-framework/scripts/bundle-sync.mts:554 | Security §9 and checklist G require a guarded reader and sanitized errors. | Present in released behavior. The advisory uses the shared raw UTF-8 read. Source review confirms it lacks regular-file, symlink, containment and size guards. Evidence D confirms the existing raw error path prints an absolute fixture path on access denial. The new handler does not add a read path. | Track guarded advisory reads and error sanitization separately from this fix. |

## Commands and results

The commands used Node v22.11.0 and Git 2.54.0. Temporary fixtures used `TMPDIR="$PWD/probe/tmp"`. Git fixture commands used `GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1`.

**A. Worktree and legacy advice**

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='previews and applies a changed rule|whose graph is rebuilt in post-commit' ai-framework/scripts/bundle-sync.test.mts
```

The existing graphify test failed at ai-framework/scripts/bundle-sync.test.mts:967 with `the older after-commit rebuild is named`. The new worktree preview and apply test passed. The same command against `probe/mutant/ai-framework/scripts/bundle-sync.test.mts` restored only the production hunk from the minus side of `change.diff`. The advisory test passed and the worktree preview failed with `ENOTDIR: not a directory, open '…/worktree/.git/hooks/post-commit'`. The test disables Git hooks through `git -c core.hooksPath=/dev/null`.

**B. Guide dependence**

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='setup sends new projects|publication keeps its content|setup applies the safe-read|still starts with the title' probe/contracts/ai-framework/scripts/workflow-contracts.test.mts probe/contracts/ai-framework/scripts/setup-validator.test.mts
```

| Scratch guide | Pass | Fail | Skip |
| --- | ---: | ---: | ---: |
| Canonical | 4 | 0 | 0 |
| Absent | 3 | 0 | 1 |
| First line changed, body retained | 3 | 1 | 0 |
| Project-owned guide | 3 | 0 | 1 |

The unchanged skip at ai-framework/scripts/setup-validator.test.mts:212 checks for a guide containing `ai-workflow-portable`. I found no independent missing-guide assertion in the supplied tree. With the guide absent, I also replaced the choice-note secrecy phrase in the copied canonical setup skill and reran the `setup applies the safe-read` filter. It failed with `.claude/skills/setup/SKILL.md states: Never print, compare, copy or derive a credential … and omit credential material from the Step 0 choice note on every route.` The other setup-skill and docs assertions remain unconditional by inspection.

**C. Eager guide read**

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='^I:' probe/contracts/ai-framework/scripts/workflow-contracts.test.mts
```

With an empty directory at `probe/contracts/SETUP.md`, Node emitted `Error: EISDIR: illegal operation on a directory, read` and reported the test file as failed during module initialization.

**D. Advisory errors**

From `probe/error-dst`, previewed using `node --experimental-strip-types --disable-warning=ExperimentalWarning "$script" --source "$src" --json`, where `script` was the staged sync and `src` was a minimal sibling fixture containing a marker overview. Initial attempt to write to the already-created hooks directory returned `zsh: is a directory`. Replaced it with a regular marker file and retried.

| Fixture | Status and output |
| --- | --- |
| Regular file at `.git/hooks` | 0, parsed JSON showed `graphify advisory: false` |
| Directory at `.git/hooks/post-commit` | 1, `error: EISDIR: illegal operation on a directory, read` |
| Mode 000 regular file at `.git/hooks/post-commit` as UID 501 | 1, `error: EACCES: permission denied, open '…/probe/error-dst/.git/hooks/post-commit'` |

**E. Permission tests**

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='unreadable regular file|a file the access check refuses' probe/state/ai-framework/scripts/project-state.test.mts
node --experimental-strip-types --disable-warning=ExperimentalWarning --import ./probe/emulate-root.mjs --test --test-name-pattern='unreadable regular file|a file the access check refuses' probe/state/ai-framework/scripts/project-state.test.mts
```

All three passed at UID 501. With the preload returning UID 0 from `process.getuid`, exactly the two mode-000 cases skipped with `root can read files with mode 000`. The injected test passed and checked `R_OK`, `unclear`, and the sanitized `EACCES` reason. The preload only emulates UID detection. The injected refusal is independent of real filesystem privilege and reaches the scanner's refusal branch at ai-framework/scripts/project-state.mts:264. The documented runtime shim has no UID method in `ProcDeps`, so the optional global call fits this test.

## Security §9 and checklist G

1. **Guarded file and directory reads.** Reviewed the advisory reader, the guide read, and the scanner's existing access probe. Findings above cover the affected reads. No directory enumeration changes.
2. **Regex input bounds.** The hook marker checks use literal substring matching. The guide uses a linear first-line splitter and the existing literals and regexes on uncapped input. No expanding normalization was introduced.
3. **Bundle-only execution.** The hook is read as text, the worktree Git pointer is not dereferenced, and the hunk adds no process launch. The existing `runSkillSync` at ai-framework/scripts/bundle-sync.mts:649 executes the target's script before this lookup, under the explicit trusted-project contract. The disposable CLI error fixture provided no target script.
4. **Untrusted values and error rendering.** Hook content only controls a fixed advisory. No hook bytes enter shell commands, markup or output. The unchanged top-level error reporter prints raw error text, observed in D. The catch rethrows errors other than `ENOTDIR`.
5. **Guarded atomic writes.** The advisory result does not reach a writer. Ordinary file copying and sync-status writing occur before it at ai-framework/scripts/bundle-sync.mts:758 and ai-framework/scripts/bundle-sync.mts:810. The patch changes no destination check or replacement primitive.
6. **Publish-time identity, size, mtime and new-file hard links.** No new publisher or publish guard in scope. The existing sync-status writer uses `wx` and rename. Its identity and publication behavior was outside this patch review.
7. **Cleanup ownership and generator markers.** No changed cleanup or marker logic. Existing report removal checks receipt ownership and file/directory identity at ai-framework/scripts/bundle-sync.mts:379–415. Later report reset is gated on whether sync updates the bundle, independent of the hook-match result.
8. **Injected publish-time checks.** No changed publish guard needs a new injected hook. Existing report-reset swap tests still exist at ai-framework/scripts/bundle-sync.test.mts:709 and ai-framework/scripts/bundle-sync.test.mts:738. The unrelated permission injection was run in E.
9. **Trusted configuration resolution.** No resolver or config path change. The title check imports the staged helper, and guide content is never executed or used as configuration.

## Security summary

| Tier | Count |
| --- | ---: |
| must-fix | 1 |
| should-fix | 2 |
| acknowledged | 2 |

Checked the targeted behavior and all applicable §9 and G items as described above. The initial direct project-state run stopped during fixture setup on the missing `.agents/skills/add-skill/SKILL.md`. Evidence E reran the selected tests using harmless markers for unavailable shipped paths. An initial combined scratch guide run could not import `skill-vendors.json`. Evidence B reran after adding the bundled catalogs. A broad kickoff run passed 14 and failed one on the missing `.cursor/skills/project-kickoff/SKILL.md`. The release base object was unavailable in the isolated Git repository, so the comparison uses the reverse hunk supplied in the diff.

Unverified outside the selected checks are real UID 0 execution, the broad kickoff suite with the missing adapter present, and unchanged publish guard tests. The dependency audit and security lint were not run because the scratch copy supplied no package manifest, stack audit command or configured security linter. No dependency changes are in scope.

Verdict **BLOCK**. Restore both supported legacy marker paths and rerun the two sync tests.
