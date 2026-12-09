# Audit cycle 3: test coverage, pitch 09a-mcp-access-check

Reviewed copy: `/private/tmp/claude-501/s/885353955445/scratchpad/rev09c-tests` (read-only).
Paths below are relative to that root. `mcp.mts` SHA-256 in the copy:
`961ccc6f2beaaad21558a9bc6b70a64e009cc960edf007980cee806526c54ba4`.

**Verdict: not clean.** One must-fix: a test in the change fails, and the guard it covers is not
wired in. I did not compare the copy with the main checkout (outside my allowed paths), so confirm
that `ai-framework/scripts/mcp.mts:415` there has the same text.

## Findings

| # | severity | file:line | rule violated | failure scenario |
|---|----------|-----------|---------------|------------------|
| 1 | must-fix | `ai-framework/scripts/mcp.mts:415` | Contract: never overwrite a file changed since the writer inspected it. Failing suite is always must-fix. | The comparison calls `isSameFile`; `isSameVersion` (line 314) is defined and never called. An in-place edit of `access.json` during the write is overwritten and reported `written`. |
| 2 | should-fix | `ai-framework/scripts/mcp.mts:361` | Contract: writer publishes only its own bytes; the comment at line 358 says "with the bytes it wrote". | `isOwnTemp` compares identity and size only. A same-length in-place rewrite of the temp file is published. No test covers this. |
| 3 | should-fix | `ai-framework/scripts/mcp.mts:378` | testing.md: each guard has a test that fails when it is removed. | Removing `\|\| !recheck()` from the no-hard-link fallback leaves all tests passing. |
| 4 | should-fix | `ai-framework/scripts/mcp.mts:315` | Same rule. | With finding 1 fixed in a throwaway copy, removing the `mtimeMs` comparison leaves all tests passing, so a same-length in-place edit of the destination is untested. |
| 5 | should-fix | `ai-framework/scripts/mcp-vendors.mts:344` | Same rule; contract: an unparseable config is its own outcome. | Removing `\|\| state.depth < 0` leaves all tests passing (apart from the finding 1 failure), and the mutant accepts a malformed file. |
| 6 | nit | `ai-framework/scripts/mcp-vendors.mts:610` | Same rule. | Narrowing the boundary class to `[\p{L}]` leaves all tests passing: no case has a digit or `_` straight after a marker. |

### Evidence

**1.** Run in `ai-framework/scripts`:

`node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-reporter=spec --test-name-pattern="edited in place" mcp.test.mts`

```
✖ a destination edited in place during the write is refused at publish
  actual:   { status: 'written' }
  expected: { status: 'refused', code: 'changed' }
      at mcp.test.mts:899:10
ℹ pass 0   ℹ fail 1
```

It failed in each of three further runs. `grep -rn isSameVersion ai-framework` returns only
`mcp.mts:314`. A probe that rewrote `access.json` ("previous" to "NEWBYTES") during `fsyncSync`
printed `{"status":"written"} "{}\n"`. Replacing `isSameFile` with `isSameVersion` at line 415 in a
throwaway copy gave `mcp.test.mts` 52 pass, 0 fail.

Suggested fix: make that replacement.

**2.** Probe: during `fsyncSync`, overwrite the temp file with `XX\n` (same length as `{}\n`), then
call `writeAccessJson(project, "{}\n", deps)`. Command:
`node --experimental-strip-types --disable-warning=ExperimentalWarning <scratch>/mut/probe2.mts`.

```
temp-same-size {"status":"written"} "XX\n"
```

This needs another process that writes into the temp file during the write, so the exposure is
narrow. Suggested fix: also compare `mtimeMs` with a stat taken after the writer's own write, or
compare the bytes; add the same-length case to the test at `mcp.test.mts:903`. The `created` stat
is taken before the write, so it cannot be passed to `isSameVersion` as it is.

**3.** Mutant `lstatIfPresent(destination, deps) !== null || !recheck()` to
`lstatIfPresent(destination, deps) !== null`: `mcp.test.mts` 52 pass, 0 fail. Suggested fix: a test
whose `linkSync` stub changes the temp file or swaps an ancestor and then throws `ENOTSUP`,
expecting `changed`.

**4.** Mutant dropping `&& left.mtimeMs === right.mtimeMs`: 52 pass, 0 fail. Suggested fix: rewrite
the destination with different bytes of the same length and set a distinct mtime with `utimesSync`,
so the test does not depend on timestamp resolution. Dropping only the `size` comparison also
survives; it is a second layer behind `mtimeMs` unless a test restores the mtime.

**5.** Mutant `if (!advance(line, state) || state.depth < 0)` to `if (!advance(line, state))`:
`mcp-vendors.test.mts` plus `mcp.test.mts` 90 pass, 1 fail (only the finding 1 test). Importing the
mutant and scanning `"a = ]\nx = [\n[mcp_servers.docs]"` printed
`{"ok":true,"names":["docs"],"invalid":0}`. The unmutated scan returns `unparseable`, so the code is
correct and only the test is missing. Suggested fix: add that input to the test at
`mcp-vendors.test.mts:316`.

**6.** Mutant run: 90 pass, 1 fail (only the finding 1 test). Suggested fix: add
`✔ Connected2` and `✔ Connected_x` cases.

## Mutant results

Writer mutants ran on a throwaway copy with finding 1 fixed, so a failure is due to the mutant.

| guard | mutant | result |
|-------|--------|--------|
| `isOwnTemp` identity | removed | killed |
| `isOwnTemp` size | removed | killed |
| `isOwnTemp` `isFile()` | removed | survived; redundant layer, since the same inode check follows |
| `recheck` ancestors | removed | killed |
| `recheck` temp check | removed | killed |
| `recheck` call before publish | removed | killed |
| fallback destination `lstat` | removed | killed |
| fallback `recheck` | removed | **survived** (finding 3) |
| `EEXIST` refusal | removed | killed |
| unsupported-link filter | any error falls back | killed |
| `isSameVersion` size | removed | survived (see finding 4) |
| `isSameVersion` mtime | removed | **survived** (finding 4) |
| TOML statement rule | removed; value requirement removed; comment accepted as value; root table only | all four killed |
| TOML bracket-type stack | removed | killed |
| TOML `depth < 0` | removed | **survived** (finding 5) |
| Claude marker boundary | removed | killed |
| Claude marker boundary | letters only | **survived** (finding 6) |
| doctor once-per-pair count | count every row; `has` instead of `delete` | both killed |
| vendor id `typeof` | removed | killed |

## Test runs

- `mcp.test.mts`, `mcp-vendors.test.mts`, `skill-vendors.test.mts`: 111 tests, 109 pass, 2 fail.
  - Test 82: finding 1.
  - Test 103 (real bundle copy): reports missing `.project/` scaffold files. This is the known
    scratch-copy limit, not a finding.
- `workflow-doctor.test.mts`: 151 tests, 151 pass.
- No real vendor CLI and no `mcp.mts check` against a real home was run.

## Checklist (`ai-framework/rules/testing.md`)

| item | result |
|------|--------|
| Each guard or bound has a test that fails when removed | **fail**: findings 3 to 6 |
| Fixes to shared helpers traced through all callers | **fail**: `isSameVersion` has no caller (finding 1). `isSameFile` callers (lines 355, 361, 415, 430) were read; identity-only is right at 355 and 430 |
| Unit tests for utility functions | pass for the changed helpers, except the gaps above |
| Validation schema tests | pass: registry and `access.json` field tests exist and pass; not mutation-checked this cycle |
| Component render tests | not applicable (CLI, no components) |
| User interaction tests | not applicable (no UI); CLI usage-error tests exist |
| Authorization paths (happy and rejection) | no auth logic; writer refusal paths are tested except as above |
| Edge cases (empty, error, loading) | pass for empty and error states apart from the gaps above; loading not applicable |
| Accessibility | not applicable |

## What did not work or was not checked

- `--test-name-pattern="(?i)mcp"` matched nothing and printed no summary; I reran with
  `"MCP access"`, then ran the whole doctor file.
- TOML inputs such as `a = 1 2` and `a == 1` are accepted. I did not report them: the scan parses no
  values by design, and the rule is only that a statement is `key = value`.
- `✔ Connected, but failing` and `✔ Connected-not` map to `connected`. This follows the whole-word
  rule as written, and no captured vendor output shows such a line, so I did not report it.
- Duplicate rows for one pair in a hand-edited `access.json` count the first row only. The writer
  does not appear able to emit duplicates, so I did not report it; not tested separately.
- Typecheck and lint were not run.
