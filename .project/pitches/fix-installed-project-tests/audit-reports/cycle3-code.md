# Code review of the doctor fixture copier

**Verdict — BLOCK.** The fixture filters directory paths against the shipped list but admits every regular file it reaches. This leaves the installed-project failure partially intact and breaks the new filter test in the source snapshot.

| Severity | Full relative file and line | Rule or contract | Concrete failure and origin | Fix |
|---|---|---|---|---|
| must-fix | `ai-framework/scripts/orca-preflight.test.mts:489` | `contract/fixes.md:9-14` requires listed files only. The code-reviewer build-gate criterion applies because the persisted test fails. | In the source test command below, the filter subtest exits with `ai-framework/rules/project-example.md` and `true !== false` at line 522. In the installed probe, an unlisted project agent and rule are copied while the project overlay is absent. The doctor fails with `Knowledge graph: graphify reported invalid knowledge entries`. The released copier already leaked project files and failed this integration test. The current change narrows which directories leak, fails to apply the new file allowlist, and introduces a failing source regression test. | Require `files.has(relative)` in the regular-file branch. Keep the directory branch and the released exclusions. With that one change in a disposable installed copy, both tests passed. |
| acknowledged | `ai-framework/scripts/workflow-doctor.mts:1095` | Existing doctor core-file requirement. This is outside the copier contract, which preserves top-level handling and assertions. | A Step 1 install without a project README fails the doctor integration assertion with `[{"status":"fail","name":"README.md","detail":"missing"}]`. The reverse-patched released test produced the same result, and a one-line local README removed that failure in the clean install. See both without-README commands below. | No change required in this copier review. |

## Reproduction

Commands ran from the assigned work folder with Node v22.11.0 and test temporary directories under `probe/tmp`.

```sh
pattern='doctor fixture copies only shipped files|doctor validates the toon Orca policy'
TMPDIR="$PWD/probe/tmp" node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern="$pattern" ai-framework/scripts/orca-preflight.test.mts
for name in installed-clean installed-extended installed-corrected installed-edited installed-removed-optional installed-removed-required installed-stale-list installed-released installed-without-readme installed-released-without-readme; do
  TMPDIR="$PWD/probe/tmp" node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern="$pattern" "probe/$name/ai-framework/scripts/orca-preflight.test.mts"
done
```

| Input | Filter test | Doctor integration test |
|---|---|---|
| Source snapshot | Fail at `ai-framework/rules/project-example.md` | Pass |
| Installed clean, with a project README and no `SETUP.md` | Same failure | Pass |
| Installed with project skill, agents, rules and relations | Same failure | Fail with custom-agent checks and `graphify reported invalid knowledge entries` |
| Same extensions, with the one-line membership correction in the disposable copy | Pass | Pass |
| Installed with a harmless comment appended to shipped `ai-framework/rules/boundaries.md` | Same failure | Pass. The probe found the edited content in the copied file. |
| Installed with listed `ai-framework/docs/design-notes.md` deleted | Same failure | Pass. The file was absent in the copy. |
| Installed with listed `ai-framework/rules/boundaries.md` deleted | Same failure | Fail. The file was absent in the copy and eight retained relations targeted it. |
| Installed with the membership correction and a stale list omitting existing `ai-framework/rules/boundaries.md` | Pass | Fail with the same knowledge-graph diagnostic. That is the expected dependency on an accurate allowlist. |
| Released hunk restored in the extended install | — | Fail with extra skill and agent checks and the same knowledge-graph diagnostic |
| Clean install without README, current and released | Current filter failed. The released version has no filter test. | Both fail solely on the missing README. |

The independent copier probe extracted the current helper verbatim and called the real `copyTree` at `ai-framework/scripts/runtime/test-helpers.mts:303`. Its filter runs for every source before the helper stats it, including tree roots. Rejecting a directory stops recursion. Accepting a regular file invokes `copyFileSync`. The current file branch therefore admits unlisted siblings in any retained directory.

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning probe/installed-extended/ai-framework/scripts/copier-probe.mts "$PWD/probe/installed-extended" "$PWD/probe/installed-extended-copy"
(cd probe/installed-extended && node --experimental-strip-types --disable-warning=ExperimentalWarning ai-framework/scripts/graphify-relations.mts --check)
(cd probe/installed-extended-copy && node --experimental-strip-types --disable-warning=ExperimentalWarning ai-framework/scripts/graphify-relations.mts --check)
```

The probe printed `marker copied` for `.claude/skills/audit/LOCAL.md`, `.claude/agents/fixture-project-agent.md`, `.codex/agents/fixture-project-agent.toml`, `ai-framework/rules/project-only.md`, and the harmless key-name marker `ai-framework/rules/fixture-project.key`. It printed `absent` for the project-only skill in its own unlisted directory, `.project/relations.toon`, and `.project/rules/project-only.md`. The host relations check returned `51 entries + 2 overlay ... 0 problem(s)`. The copy returned two `REL-UNLISTED` errors for the project agent and the project-owned file under `ai-framework/rules/`.

## Manifest ownership and preserved coverage

Bundle maintainers own the checked-in Step 1 inventory. The source-only test at `ai-framework/scripts/project-state.test.mts:609-623` compares it to tracked and non-ignored untracked Git paths selected by the Step 1 predicate at lines 47-55. The same test regenerates it when maintainers explicitly set `UPDATE_SHIPPED_FILES=1`. Its source check passed here using `UPDATE_SHIPPED_FILES=0` and the test-name pattern `^the shipped manifest matches Git$`. An independent tree comparison found no missing or unlisted regular files in the six selected trees in this snapshot. Installed projects consume the list and the source-only comparison is skipped there.

The doctor test from the assertion helper to end of file matches the reverse-patched baseline byte for byte. The skip for Windows, expected exit statuses, complete doctor results on post-scaffold runs, execution sentinel, output redaction assertion, no-scaffold assertion, and assertions for disabled, enabled, invalid, legacy and symlinked policy stay in place. The explicit top-level paths, name exclusions, host-owned path exclusion, and separate routing-file copy also remain present. There is no new read of project relation or rule contents.

## Attempts that did not work

The scratch Git index has no `HEAD` (`git rev-parse --verify HEAD` returned `fatal: Needed a single revision`). The first attempt to extract the baseline expected a `diff --git` header and failed with `StopIteration`. Extraction using the supplied unified diff's actual `--- a/` header and a reverse patch to disposable fixtures worked. A direct full Graphify check initially refused the marker overlay fixture because `.project/knowledge` was absent. Creating an empty knowledge directory in that probe gave a successful read-only check with zero problems. The first installed matrix omitted a project README by using only Step 1 files. I retained that case and added a minimal README to the other fixtures to isolate the copier failure.

The review verifies the narrow copier follow-up against the supplied snapshot and disposable installations on Node. The wider report-payload change, other test repairs, and other runtimes were outside this review.

## Review summary

| Severity | Count |
|---|---:|
| must-fix | 1 |
| should-fix | 0 |
| acknowledged | 1 |

**BLOCK** pending the regular-file membership check.
