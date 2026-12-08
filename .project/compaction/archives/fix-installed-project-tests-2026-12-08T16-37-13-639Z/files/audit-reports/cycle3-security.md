# Security review of the doctor fixture copier

I reviewed `copyDoctorFixture` and its regression test under section 9 and checklist G of `ai-framework/rules/security.md`. I ran the persisted test and compared the current helper with the released copy loop reconstructed from the removed lines in `change.diff`.

| Severity | File and line | Rule violated | Concrete failure and release comparison | Fix |
| --- | --- | --- | --- | --- |
| must-fix | `ai-framework/scripts/orca-preflight.test.mts:489` | Security §9 guarded reads and checklist G, plus the shipped-list scope in `contract/fixes.md` | The regular-file branch checks only `stat.isFile()`. A key-like marker beside a listed rule was copied even though its name was absent from the manifest. The persisted test failed on a second unlisted sibling, `ai-framework/rules/project-example.md`, with `true !== false`. The released copier already copied these files. This change limits directory traversal and retains the released exposure wherever a directory contains a listed file. | Require `files.has(relative)` for regular files. The set already includes the four explicit top-level exceptions. Keep the persisted regression test. |
| must-fix | `ai-framework/scripts/orca-preflight.test.mts:470` | Security §9 guarded and bounded reads, trusted roots, and checklist G | A symlink at the shipped-list path redirected the synchronous read to a harmless manifest outside the bundle. A regular marker whose tree the first run skipped was then copied based on the external file, and the previously listed marker disappeared. The released copier preserved the manifest symlink as a link and did not read it for path selection. The dereference, influence on fixture selection, and unbounded synchronous manifest read are introduced by this change. | Use a bounded, guarded read for the manifest. Refuse symlinks in the manifest path, paths outside the bundle, and non-regular files before parsing. Add a test that a linked manifest cannot select copies. |

## Commands and observed output

The persisted test ran with its temporary files inside the assigned scratch folder.

```sh
TMPDIR="$PWD/probe" node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='doctor fixture copies only shipped files' ai-framework/scripts/orca-preflight.test.mts
```

```text
not ok 1 - doctor fixture copies only shipped files inside the bundle trees
ai-framework/rules/project-example.md
true !== false
# tests 1
# pass 0
# fail 1
```

The probe called the review copy of the helper and the released loop using the same shipped `copyTree` and `ownedPaths` dependencies. All marker files and link targets stayed inside `probe/`. The destination path kinds below were inspected with `lstat`.

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning probe/review-copy.mts
```

```text
current {"listed":"file","unlistedKey":"file","unrelatedSkill":"absent","unlistedManifest":"absent","linkedFile":"absent","linkedDirectory":"absent","manifestTraversal":"absent","topLevelReadme":"file","otherTreeMarker":"absent"}
released {"listed":"file","unlistedKey":"file","unrelatedSkill":"file","unlistedManifest":"file","linkedFile":"link","linkedDirectory":"link","manifestTraversal":"absent","topLevelReadme":"file","otherTreeMarker":"file"}
current with linked manifest {"selectedByExternalManifest":"file","previouslyListedFile":"absent","linkedManifest":"absent"}
released with linked manifest {"otherTreeMarker":"file","linkedManifest":"link"}
```

Listing a source file symlink and a path under a source directory symlink left both links absent from the current fixture. A manifest entry containing parent traversal did not copy its target. The unrelated skill and unlisted manifest were skipped when their directories had no listed descendants. The explicitly permitted top-level README still copied. The external manifest read is distinct from copying through a symlink in the traversed trees.

## Security summary

| Tier | Count |
| --- | --- |
| must-fix | 2 |
| should-fix | 0 |
| acknowledged | 0 |

Checked — current and released file-selection behavior, the persisted regression test, ordinary source symlinks, a symlinked manifest, parent traversal in a manifest entry, and the explicit top-level allowlist.

Unverified — direct Git baseline retrieval returned `fatal: invalid object name 'HEAD'` in this scratch folder. Release comparisons use the old hunk in the supplied diff. Concurrent path replacement, FIFO blocking, and oversized manifest behavior were not exercised. The full doctor policy integration test and other changes in the diff were outside this review.

Verdict — **BLOCK.** Two must-fix findings require resolution.
