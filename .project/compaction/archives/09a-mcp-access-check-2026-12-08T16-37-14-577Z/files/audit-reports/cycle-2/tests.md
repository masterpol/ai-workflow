# Pitch 09a-mcp-access-check, audit cycle 2: test-coverage-checker

Reviewed copy: `/private/tmp/claude-501/s/885353955445/scratchpad/rev09b-tests`. All paths below are relative to that root. The copy is not a Git repository and I did not compare it with the main tree.

**Verdict: not clean. One must-fix (a failing test and a real containment hole), five should-fix test gaps, two nits.**

## Findings

| # | severity | file:line | rule violated | failure scenario |
|---|----------|-----------|---------------|------------------|
| 1 | must-fix | `ai-framework/scripts/mcp.mts:336` | Contract "access.json stays inside the project"; a failing suite is must-fix | `pinDirectories` accepts a symlinked `.project` or `.project/mcp`, so the write goes outside the project |
| 2 | should-fix | `ai-framework/scripts/mcp.mts:362` | testing.md: each guard has a test that fails when removed | An unexpected `link` error could fall back to an overwriting `rename` with the suite unchanged |
| 3 | should-fix | `ai-framework/scripts/mcp.mts:309` | same | Four of the five "no hard links" codes, including `EPERM`, are untested |
| 4 | should-fix | `ai-framework/scripts/mcp-vendors.mts:340` | same; contract "refused or unparseable is never not-declared" | The negative-bracket-depth guard has no test; without it a malformed config reads as empty |
| 5 | should-fix | `ai-framework/scripts/mcp-vendors.mts:481` | testing.md: each bound has a test | The 64-entry PATH cap can be removed with no failure |
| 6 | should-fix | `ai-framework/scripts/mcp-vendors.mts:16` | testing.md: each guard has a test | Only the CSI branch of `TERMINAL_CONTROL` is tested; OSC, two-byte and 8-bit CSI branches can be removed |
| 7 | nit | `ai-framework/scripts/mcp.mts:91` | testing.md: each guard has a test | The `VENDOR_ID` filter on discovered ids (for example, ids over 64 characters) is untested |
| 8 | nit | `ai-framework/scripts/skill-vendors.mts:48` | testing.md: record whether a survivor is a gap or a redundant layer | Redundant layer: `resolveFile` already refuses the symlink |

### 1. Symlinked ancestors are accepted (must-fix)

Line 336 reads `if (!stat.isDirectory() && !stat.isSymbolicLink()) return "no-directory";`. For a symlink, `lstat` gives `isDirectory() === false` and `isSymbolicLink() === true`, so the link is pinned and followed. No other line refuses a symlinked ancestor, and the re-check at publish compares the link with itself. The function's own comment and the docstring at lines 371-372 say symlinked ancestors are refused.

Command:

```
node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-reporter=tap --test-name-pattern='symlinked ancestor' ai-framework/scripts/mcp.test.mts
```

Output (trimmed):

```
not ok 1 - the writer refuses a symlinked ancestor and writes nothing through it
  actual:   { status: 'written' }
  expected: { status: 'refused', code: 'symlink' }
  location: ai-framework/scripts/mcp.test.mts:749
# fail 1
```

The failing case is `.project` linked to a directory outside the project (the loop stops there, so the `.project/mcp` case was not reached).

Proof of the fix: with an in-memory replacement of line 336 by `if (stat.isSymbolicLink()) return "symlink"; if (!stat.isDirectory()) return "no-directory";`, `mcp.test.mts` gives `# pass 48`, `# fail 0`.

The line may be a late edit or a mutant left in the tree or copy (`mcp.mts` has an mtime one second later than the other reviewed files, which is weak evidence either way). **Check line 336 in the main tree before triage.**

### 2. Unknown `link` errors (should-fix)

Mutant 9 removes `if (!LINK_UNSUPPORTED.has(codeOf(error))) throw error;`. Result: only the finding-1 test fails. With the guard gone, an `EIO` or `EACCES` from `linkSync` falls through to `renameSync`, which can overwrite a file created meanwhile.
Suggested test: `linkSync` fails with `EIO`; expect `write-failed` and no `access.json`.

### 3. Link-unsupported codes (should-fix)

Mutant 33 reduces the set to `["ENOTSUP"]`. Result: only the finding-1 test fails. Dropping `EPERM` would make every first write fail on a filesystem that reports it.
Suggested test: loop the existing "without hard links" test over all five codes.

### 4. Negative bracket depth (should-fix)

Mutant 31 replaces `|| state.depth < 0` with `|| false`. `mcp-vendors.test.mts` gives `# fail 0`. The guard is not redundant with the end-of-file check:

```
(same mutant) scanTomlNames("k = ]\n[mcp_servers.docs]\nj = [\n")
{"ok":true,"names":[],"invalid":0}
```

The declared server `docs` disappears and the config reads as readable and empty. Suggested test: assert `unparseable` for that input. The shipped code is correct here; only the test is missing.

### 5. PATH cap (should-fix)

Mutant 18 removes `.slice(0, 64)`. `mcp-vendors.test.mts` plus `mcp.test.mts`: only the finding-1 test fails.
Suggested test: 64 empty absolute directories followed by the directory holding the executable; expect `{ refused: true }`.

### 6. Terminal control stripping (should-fix)

Mutant 24 reduces the regex to its CSI branch. Both files: only the finding-1 test fails. (Mutant 23, removing the stripping altogether, is caught.)
Suggested test: the OpenCode empty line prefixed with an OSC sequence, `ESC 7`, and `\u009b33m`.

### 7. Vendor id filter (nit)

Mutant 36 removes `.filter((id) => VENDOR_ID.test(id))`. Only the finding-1 test fails. `vendorsFromConfig` has no length limit, so an over-long id from `vendors.json` would reach the report.

### 8. Discovery symlink check (nit)

Mutant 14 removes the `lstat` check in `discoverVendors`. `skill-vendors.test.mts` plus `add-skill.test.mts`: only the whole-bundle test that already fails here. `resolveFile` (`skill-registry.mts:89-94`) throws `Symlink destination forbidden` for the same path, so this survivor is a redundant layer, not a gap.

## Test results (unmutated)

| files | result |
|-------|--------|
| `mcp.test.mts`, `mcp-vendors.test.mts`, `skill-vendors.test.mts` | 103 tests, 101 pass, 2 fail |
| `workflow-doctor.test.mts` (whole file) | 150 tests, 150 pass |

The two failures are finding 1 and `workflow doctor and setup validator accept a registry-managed skill in a real bundle copy`. The second fails because the copy has no `.project` scaffold (every reported item is a missing `.project/...` path); it is expected and not a finding.

## Mutants

Method: a `data:` URL loader passed with `--import` replaced one string in the source as Node loaded it. No file in the copy was edited, and a replacement that matched nothing would have aborted with `MUTANT-NOMATCH`. "Caught" means a test other than the already-failing ones failed.

| # | area | mutation | result |
|---|------|----------|--------|
| 1 | writer | `MAX_ACCESS_BYTES` check disabled | caught |
| 2 | writer | non-directory ancestor check removed | caught |
| 3 | writer | destination symlink check removed | caught |
| 4 | writer | destination regular-file check removed | caught |
| 5 | writer | any `lstat` error counts as absent | caught |
| 6 | writer | ancestor re-check at publish removed | caught |
| 7 | writer | destination identity re-check removed | caught |
| 8 | publish | `EEXIST` and unknown-error handling removed | caught |
| 9 | publish | unknown-error rethrow removed | **survived** (finding 2) |
| 10 | cleanup | temp ownership check removed | caught |
| 11 | cleanup | ancestor check removed | caught |
| 12 | warning | printed for every vendor | caught |
| 13 | projectVendors | refused override not `unresolved` | caught |
| 14 | discoverVendors | symlink check removed | survived, redundant (finding 8) |
| 15 | doctor | coverage by server instead of pair | caught |
| 16 | doctor | unresolved-vendors warning removed | caught |
| 17 | PATH | relative entries kept | caught |
| 18 | PATH | 64-entry cap removed | **survived** (finding 5) |
| 19 | PATH | delimiter-in-realpath check removed | caught |
| 20 | PATH | project directories kept | caught |
| 21 | PATH | executable-inside-project check removed | caught |
| 22 | Claude output | any output recognised | caught |
| 23 | OpenCode | no control stripping | caught |
| 24 | OpenCode | only CSI stripped | **survived** (finding 6) |
| 25 | OpenCode | substring match | caught |
| 26 | TOML | header length bound removed | caught |
| 27 | TOML | header trailing-text check removed | caught |
| 28 | TOML | escaped later header key allowed | caught |
| 29 | TOML | keys under `[mcp_servers]` allowed | caught |
| 30 | TOML | server statement validation removed | caught |
| 31 | TOML | negative depth allowed | **survived** (finding 4) |
| 32 | TOML | open string or bracket at end allowed | caught |
| 33 | publish | only `ENOTSUP` treated as no-link | **survived** (finding 3) |
| 34 | Claude output | documented empty answer unrecognised | caught |
| 35 | TOML | escaped header root allowed | caught |
| 36 | projectVendors | vendor id filter removed | **survived** (finding 7) |
| 37 | expectedVendors | `"all"` expects no vendor | caught |
| 38 | writer | temp opened `w` instead of `wx` | caught |

## Checklist (`ai-framework/rules/testing.md`)

| item | result |
|------|--------|
| Each guard or bound has a test that fails when removed | **Fail**: mutants 9, 18, 24, 31, 33, 36 survived (14 is redundant). Guards not listed in the mutant table are unverified |
| Fixes to shared helpers traced through all callers | Partial pass: `projectVendors` and `expectedVendors` callers in `mcp.mts` and the doctor are exercised; `vendorsFromConfig` has a direct test and is reached through `discoverVendors`. Other `discoverVendors` callers (for example `add-skill`'s full flows) were exercised only by the files listed above |
| Unit tests for utility functions | Pass for the focus functions; gaps as listed |
| Validation schema tests | Pass: registry bounds and `access.json` field tests exist (not individually mutated) |
| Component render tests | Not applicable (no UI) |
| User interaction tests | Not applicable; CLI usage errors have tests |
| Authorization paths (happy path and rejection) | **Fail** for write containment: the rejection test for symlinked ancestors fails (finding 1). Other refusal paths have both sides |
| Edge cases (empty, error, loading) | Pass for empty and error states; loading not applicable |
| Accessibility | Not applicable |

## What I also tried

- Probed the stricter TOML scanner for false refusals with CRLF endings, multi-line arrays, inline tables with comments, dotted and quoted keys and multi-line strings inside a server table: all returned `{"ok":true,"names":["docs"]}`. No finding.
- The doctor MCP tests include the no-spawn assertion; I did not mutate it.

## Not verified

- The whole bundle test suite and any project test command from `.project/context/stack.md` (not present in the copy). I ran only the files listed above.
- Behavior under Node 22 or Bun; runs used Node v24.21.0.
- Windows-specific branches.
- Whether the main tree matches the copy.
- No real vendor CLI and no `mcp.mts check` against a real home was run.
