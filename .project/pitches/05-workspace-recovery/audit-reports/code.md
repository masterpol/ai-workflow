# Code review: workspace-report `--local` view

Scope: `ai-framework/scripts/workspace-report.mts`, `ai-framework/scripts/workspace-report.test.mts`, `ai-framework/docs/what-you-get.md`, `README.md`.

## Findings

| tier | file:line | issue | failure scenario | rule violated |
|------|-----------|-------|------------------|---------------|
| must-fix | ai-framework/scripts/workspace-report.mts:198 | Off-by-one omission slice loses one entry and undercounts omitted rows | With 21 immediate children in a listed local folder, the report displays 20 rows and reports 0 omitted, silently dropping the 21st child. With 23 children it reports 2 omitted instead of 3. The contract requires "At most 20 per folder, with one line counting the rest and their bytes." | `ai-framework/rules/coding-standards.md` § "Producer and Reader Share One Bound" — the 20-entry limit is inconsistent between the code and the contract/tests; also the scope behavior contract in `contract/expected.md` |

## Evidence

The test suite already fails on the bound:

```sh
cd <scratch>/ws05-audit/code/work
node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/workspace-report.test.mts
```

Output (excerpt):

```
✖ bounds local rows, sanitises names, and measures files and newest modification dates (16.351916ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
    {
  +   bytes: 4,
  +   entries: 2
  -   bytes: 6,
  -   entries: 3
    }
```

A standalone probe confirms the same bug with a simpler fixture. Probe: `probe/offbyone/probe.mts`.

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning probe/offbyone/probe.mts
```

Output:

```json
{
  "root": "/private/var/folders/77/m2rbzn2n14q3jc82w4lzjj800000gn/T/wr-probe-5dIFNu",
  "files": 21,
  "bytes": 21,
  "entries": 20,
  "omitted": {
    "entries": 0,
    "bytes": 0
  }
}
```

With 21 files the report must show 20 entries and 1 omitted; instead it shows 20 entries and 0 omitted, so one file is neither displayed nor summarized.

## Root cause

In `workspace-report.mts`:

```typescript
const rest = entries.slice(LOCAL_LIMIT + 1);
```

`LOCAL_LIMIT` is 20. The kept entries are `entries.slice(0, LOCAL_LIMIT)` (indices 0–19). The omitted set should therefore start at index 20: `entries.slice(LOCAL_LIMIT)`. The current code starts at index 21, dropping the entry at index 20 entirely and undercounting the remainder by one.

## Other checks

- `grep -n -i 'safe to delete\|disposable\|rm -' ai-framework/scripts/workspace-report.mts ai-framework/docs/what-you-get.md README.md` returned no matches, satisfying the contract's deletion-language check.
- The note table, Git-tracked override, unknown-tracking fallback, symlink handling, `.opencode/node_modules` single-entry rule, and default-output row split all match the contract and the documents.
- `what-you-get.md` and `README.md` are consistent with the implemented `--local` behavior.
- The cohesive-unit file-size exception is documented in `contract/expected.md` and was respected.

## What I tried that did not work

I first attempted to reproduce the bound by invoking the script directly via `workspace-report.mts --root <tmp> --local --json`. That failed with "workspace-report: unable to report on workspace" because the temp directory resolved through the `/var` → `/private/var` symlink on macOS, and `workspaceReport` validates every ancestor with `lstatSync` without following symlinks. Using `fs.realpathSync` on the temp root, as the test suite does, allowed the probe to run.

## Review summary

| Tier | Count |
|------|-------|
| must-fix | 1 |
| should-fix | 0 |
| acknowledged | 0 |

Verdict: BLOCK — one must-fix finding requires resolution before merge.
