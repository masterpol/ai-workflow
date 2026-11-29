# Code Review Report: fix-doctor-fix-follows-template-links

## Scope

Reviewed the bug-fix change that hardens `workflow-doctor --fix` so it no longer copies outside files into `.project/` when a scaffold template path is a symbolic link. Changed files per the brief:

- `ai-framework/scripts/workflow-doctor.mts` (`templatePaths`, `copyMissing`, `checkProjectScaffold`)
- `ai-framework/scripts/workflow-doctor.test.mts`
- `ai-framework/scripts/bundle-sync.mts` (one next-step message)
- `ai-framework/scripts/bundle-sync.test.mts` (message assertion)

This is a read-only audit; no repository files were modified.

## Findings

| severity | file:line | issue | failure scenario | introduced / pre-existing |
|----------|-----------|-------|------------------|---------------------------|
| must-fix | `ai-framework/scripts/workflow-doctor.mts:541` | `copyMissing` writes restored files with `flag: "w"` instead of the contract-required `flag: "wx"`, and the `EEXIST` catch is dead code. | A file created in `.project/` after the `exists(to)` check but before the write is silently overwritten with template content. A symlink swapped into the destination after `isSafeProjectPath` is followed, writing outside `.project/`. Both violate the fix's safety guarantee and fail the concurrent-edit guard test. | **Introduced by this change.** |

### Evidence

1. **Failing test — concurrent edit is overwritten**

   Command run:

   ```sh
   node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='template|fix refuses|fix preserves|linked|fix restores|trusted doctor' ai-framework/scripts/workflow-doctor.test.mts
   ```

   Output (excerpt):

   ```
   ✖ fix preserves a file created after the destination was checked (30.486709ms)
     AssertionError [ERR_ASSERTION]: overwrote a concurrent edit with the template marker
     + actual - expected
     + 'private-template-marker-7831'
     - 'concurrent edit\n'
   ```

   The same test fails in the full suite (101 tests, 100 pass, 1 fail).

2. **Source inspection**

   `copyMissing` at `workflow-doctor.mts:531-545`:

   ```ts
   } else if (!(await exists(to))) {
     try { await fsp.writeFile(to, bytes, { flag: "w" }); }
     catch (error) { if (error.code === "EEXIST") continue; throw error; }
     record("fixed", path.relative(root, to), "restored missing template file");
   }
   ```

   `flag: "w"` truncates an existing file and never raises `EEXIST`, so the catch block is unreachable. The contract in `contract/expected.md` explicitly states the intended behavior: "write uses `wx` so it never replaces a file."

3. **Probe reproduction**

   A disposable fixture under `probe/flag-test/` confirmed Node's behavior:

   - With `flag: "w"`, a file created between the `exists` check and the write was overwritten.
   - With `flag: "w"`, writing through a symlink modified the symlink target outside the intended directory.
   - With `flag: "wx"`, both scenarios raised `EEXIST` and left the existing file / outside file untouched.

## What was tried that did not work

- Running the recommended test pattern immediately surfaced the regression: the new concurrent-edit test fails because the implementation does not use an exclusive create flag.
- Verifying the contract text confirmed the intended `wx` behavior, but the source still uses `w`.

## Other checks

- The linked-directory and linked-template tests pass (`doctor refuses to list or repair through linked ...`, `fix refuses an unsafe template ...`, `a trusted doctor run from another project's folder fixes only its safe templates`). The static path and symlink guards in `templatePaths` and `isSafeProjectPath` are correctly wired.
- The `bundle-sync.mts` next-step message change and its assertion pass (`the sync names what it cannot do for the project ...`).
- No other tests in the targeted pattern fail.

## Review summary

| Tier | Count |
|------|-------|
| must-fix | 1 |
| should-fix | 0 |
| acknowledged | 0 |

**Verdict: BLOCK — one must-fix finding requires resolution before merge.**

The change correctly hardens template listing against symbolic links, but the actual write in `copyMissing` uses `flag: "w"`, which both overwrites concurrent edits and follows symlinks created after the safety check. Replacing `flag: "w"` with `flag: "wx"` (and keeping the existing `EEXIST` continue) will restore the contract's safety guarantee and make the failing test pass.
