# 09a-mcp-access-check: test-coverage-checker report

Scope: whole-file review of the scratch copy `rev09a-tests`. Paths below are relative to that copy root. Line numbers for `workflow-doctor.mts:1106` and `:1116` are read from a partial listing and may be off by one.

**Verdict: not passing.** One test fails in the copy, and the failure is a real contract violation.

## Test runs

| Command | Result |
|---|---|
| `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/mcp.test.mts ai-framework/scripts/mcp-vendors.test.mts` | 56 tests, 55 pass, **1 fail** |
| `node … --test --test-name-pattern="MCP access" ai-framework/scripts/workflow-doctor.test.mts` | 9 pass, 0 fail |

## Findings

| # | Severity | File:line | Rule violated | Failure scenario |
|---|---|---|---|---|
| 1 | must-fix | `ai-framework/scripts/mcp.mts:247` | Contract: unknown is never access; `mcp.md:150-151` requires Codex "otherwise `unknown` (`vendor-reports-config-only`)". A failing suite is always must-fix. | The last Codex branch returns `{ state: "connected", reason: null }`. Any enabled Codex server whose `auth_status` is not `not_logged_in` is printed and stored as connected, and the doctor counts it as connected. See the output below. |
| 2 | should-fix | `ai-framework/scripts/mcp-vendors.mts:426` | testing.md: each guard has a test that fails when it is removed. | Removing `--standalone` from the OpenCode probe leaves 56/0. The default mode starts a background service. Only the Claude arguments are asserted (`mcp.test.mts:532`). Assert the argv of all four vendors. |
| 3 | should-fix | `ai-framework/scripts/mcp-vendors.mts:630` | Same; unknown is never access. | Parsing Cursor output as Claude output (so it can yield `connected`) leaves 56/0. No test gives a present `cursor-agent` output and asserts `unknown`. |
| 4 | should-fix | `ai-framework/scripts/mcp-vendors.mts:226` | Same; an unparseable config is never "not declared". | Returning an empty list for a non-object local-scope project entry leaves 56/0. Line 229 (non-object `mcpServers` in that entry) has no test either (by reading; not mutated). |
| 5 | should-fix | `ai-framework/scripts/mcp.mts:387` | Same; parser and filesystem error text is never printed (`mcp.md:31`). | Printing `error.message` instead of the sanitized code leaves 56/0. No test drives the `catch` in `main`. |
| 6 | should-fix | `ai-framework/scripts/mcp-vendors.mts:127`, `:137`, `:125` | Same; `changed` is a documented refusal code. | Removing the dev/ino identity check, the grown-file check, or both `O_NOFOLLOW` and `O_NONBLOCK` each leaves 56/0. The swap-after-lstat and growth races are untested. Injected `fstatSync`/`readSync`/`openSync` would cover them. |
| 7 | should-fix | `ai-framework/scripts/mcp.mts:74`, `:60`, `:61` | Same; registry bounds. | Removing the 256-server cap, the 32-vendor cap, or the vendor id pattern each leaves 56/0. The 256 KiB cap has no registry test either (by reading; not mutated). |
| 8 | should-fix | `ai-framework/scripts/mcp.mts:87` | Same. | Removing the guard on `.project/skills/vendors.json` leaves 56/0. The only test uses unparseable JSON, which `discoverVendors` rejects by itself. A FIFO, symlink or oversize case is needed. |
| 9 | should-fix | `ai-framework/scripts/workflow-doctor.mts:46`, `:47-52`, `:54`, `:55`, `:1106`, `:1109` | Same; doctor validation of `access.json`. | Each of these survives with 0 failures: removing the server and vendor name checks, the whole `declared` validation, the reason allow-list, the fix allow-list, the home-label allow-list, or the timestamp format regex. Only an invalid probe state, bad JSON, a wrong schema version and an impossible date are tested. |
| 10 | should-fix | `ai-framework/scripts/mcp-vendors.mts:451` | Same; executable resolution. | Replacing `X_OK` with `F_OK` leaves 56/0. No test places a non-executable candidate earlier on PATH. |
| 11 | should-fix | `ai-framework/scripts/mcp-vendors.mts:549` | Same; untrusted CLI output. | Letting a later duplicate line overwrite the first leaves 56/0. A second line for the same name could then change its state. |
| 12 | nit | `ai-framework/scripts/mcp-vendors.mts:599` | Same. | Removing `killSignal: "SIGKILL"` leaves 56/0. The option assertions at `mcp.test.mts:533-539` omit it. |
| 13 | nit | `ai-framework/scripts/mcp.mts:312` | Same; atomic writer. | Removing the temp-file cleanup leaves 56/0. The failed-write test makes the directory read-only, so no temp file is ever created. Inject a failing `renameSync`. |
| 14 | nit | `ai-framework/scripts/mcp-vendors.mts:287`, `:258` | Same; TOML scan bounds. | Removing the header line-length bound, or the backslash-escape handling in basic strings, each leaves 56/0. |
| 15 | nit | `ai-framework/scripts/workflow-doctor.mts:1116` | Same; boundary. | Changing `ageDays > 7` to `> 7.9` leaves the doctor tests green. Exactly 7 days and 8 or more days are tested, nothing in between. |
| 16 | nit | `ai-framework/scripts/mcp-vendors.mts:105` | Only a missing file is absent. | Reading every `lstat` error as absent survives both MCP test files. It is killed only by the doctor test (8 pass, 1 fail), so the reader's own suite does not cover it. |
| 17 | nit | `.gitignore:16` | `access.json` is Git-ignored. | No test or doctor check asserts the rule, and the "at minimum" list at `SETUP.md:216` does not name it. Step 2 there does say to merge the root rules. Upgrade of an existing installation was not checked. |
| 18 | nit | `ai-framework/integrations/mcp.md:229-231` | Contract and code agree (outside the coverage checklist; by reading, not run). | `vendorOnly` is described as connected servers outside the registry and configs. `parseClaudeList` counts only names that fail the allow-list, as `mcp.md:29-30` says, so a connected, validly named, unregistered server is not counted. |

### Finding 1 evidence

```
✖ check maps codex enabled, auth and config-only states from the four allowed fields
  actual:   { state: 'connected', reason: null }
  expected: { state: 'unknown', reason: 'vendor-reports-config-only' }
  at ai-framework/scripts/mcp.test.mts:428
```

With only that return restored in memory, the two files run 56 pass, 0 fail. Because the test stops at line 428, its remaining assertions, including the token leak check at line 432, do not run on the copy as it is.

I did not compare the copy with the main repository, which was outside my allowed paths. Check `mcp.mts:247` there before triage, in case the copy differs.

## Mutant method

A `registerHooks` loader passed as a `data:` URL through `--import` replaced one source string at load time. No file was edited. For `mcp.test.mts` and `mcp-vendors.test.mts` runs, the loader also restored the Codex line from finding 1, so that a surviving mutant shows 56/0. Positive controls confirmed the loader applies: leaf symlink refusal removed (1 fail), doctor age warning disabled (1 fail), render label replaced with a constant (6 fail), disabled Codex branch removed (1 fail).

## Redundant layers (survivors that need no test, or only an optional one)

| Layer | Evidence |
|---|---|
| Containment at `mcp-vendors.mts:111` and `:160` | Each alone survives; disabling `isInside` (both) gives 1 fail. |
| Size bounds at `mcp-vendors.mts:128` and `:161` | Each alone survives; the oversize test is satisfied by the other. Removing both at once was not run. |
| Render-time `label()` at `mcp.mts:159` | Making it pass values through survives; names are already allow-listed on ingest. |

## Checklist (`ai-framework/rules/testing.md`)

| Item | Result |
|---|---|
| Each guard or bound has a test that fails when removed | **Fail.** Findings 2-16. Not every guard was mutated; see "Unverified". |
| Fixes to shared helpers traced through all callers | Not applicable to this review (no fix under review). `readGuarded` callers seen: registry, vendor override, vendor configs, doctor access read. |
| Unit tests for utility functions | Partial. Scanners and parsers are tested; gaps in findings 4, 11 and 14. |
| Validation schema tests | Partial. Registry schema is tested apart from its bounds (7); `access.json` validation is thin (9). |
| Component render tests | Partial. `renderList` and `renderCheck` are asserted through `main`; no UI components. |
| User interaction tests | Applies only to CLI arguments; usage errors are tested. |
| Authorization paths (happy and rejection) | No authorization logic. The nearest paths, `needs-auth` and `needs-approval`, are tested. |
| Edge cases (empty, error, loading) | Partial. Empty and absent are tested; the `main` error path is not (5). |
| Accessibility | Not applicable. |
| Naming: starts with a verb, `describe` per unit | Not followed strictly: flat `test()` names such as "a symlinked config is refused". Not raised as a finding. |
| Tests co-located | Pass. |
| Prove a guard with an in-memory mutant | Done as above. |

## Tried and found no gap, or did not work

- The copy has no `.project` scaffold and is not a Git repository, so I ran only the two MCP test files and the `MCP access` doctor cases.
- The whole-bundle suite, a typecheck and Bun were not run.
- Killed mutants: the four positive controls above, and the doctor-suite kill in finding 16.

## Unverified

Not mutated: the 64-entry PATH slice, `XDG_CONFIG_HOME` in the probe environment, the `maxBufferBytes` and timeout constants' values, the multi-line TOML string escape at `mcp-vendors.mts:244`, the non-directory parent refusal at `:115`, and the `--root` realpath step. No real vendor CLI was run, and `check` was never run against a real home.
