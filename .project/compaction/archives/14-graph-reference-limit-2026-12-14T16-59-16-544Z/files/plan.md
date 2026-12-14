# Plan: 14-graph-reference-limit

**Pitch**: pitch.md  •  **Appetite**: small-batch  •  **Hill**: hill.md

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | Count only kept references | `ai-framework/scripts/graphify-refs.mts`, `graphify.mts`, `graphify.test.mts` | 60 | — | — | no: about 10 lines of logic | — |
| S2 | Show the count and the real reason | `ai-framework/scripts/graphify.mts`, `graphify.test.mts` | 60 | S1 | — | no: same files as S1 | — |
| S3 | Version entry | `VERSION`, `CHANGELOG.md` | 20 | S2 | — | no: one command | — |

Five files in total, which is the small-batch limit. No scope needs an MCP server.

**S1**: `deriveRefs` applies the total limit to the edges that `dropHubTargets` keeps. It still returns every edge, so its existing tests stay unchanged. The error text says that boilerplate is not counted. The result also carries the kept count.

**S2**: the plain report prints `References: N of 400`, and the JSON report gets `workflow.references: { kept, limit }`. When `--check --json` finds errors, it also writes up to three of them to stderr, then "and N more". The doctor already prints stderr, so it needs no change.

## Exit criteria per scope (machine-checkable)

`T` = `node --experimental-strip-types --disable-warning=ExperimentalWarning --test`

### S1 — Count only kept references
- `T ai-framework/scripts/graphify.test.mts ai-framework/scripts/graphify-refs.test.mts` exit 0, with new cases through `workflowEdges`:
  - more than 400 references counted, at most 400 kept → no error
  - exactly 400 kept → no error; 401 kept → one error that names 401 and 400
  - one source over 20 targets still fails, even when those targets are boilerplate
- `git diff --exit-code 8abd154 -- ai-framework/scripts/graphify-refs.test.mts` exit 0: the limits 400, 20 and 20 and their tests are unchanged
- The 400/401 case fails when the fix is reverted (recorded in `log.md`)

### S2 — Show the count and the real reason
- `T ai-framework/scripts/graphify.test.mts ai-framework/scripts/workflow-doctor.test.mts ai-framework/scripts/setup-validator.test.mts ai-framework/scripts/pitch-compress.test.mts` exit 0, with new cases:
  - a failing `--check --json` keeps valid JSON on stdout and names the limit on stderr
  - a passing `--check --json` writes nothing to stderr
  - five errors print three and "and 2 more"
- On a scratch copy with `.project/skills/registry.json` and over 400 kept references, `node ai-framework/scripts/workflow-doctor.mts` prints the limit message, not "invalid knowledge entries"

### S3 — Version entry
- `node ai-framework/scripts/changelog.mts --check` exit 0
- Full suite: `T 'ai-framework/**/*.test.mts'` has 0 failures
- `node ai-framework/scripts/workflow-doctor.mts`, `setup-validator.mts` and `graphify.mts --check` exit 0
- A scratch copy of the maintainer's checkout reports about 258 of 400, not 397

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| A reader of `--check --json` expects empty stderr | S2 | no, checked | `setup-validator` reads the exit code and stdout, `pitch-compress` reads stdout, and the doctor prefers stderr. Stderr changes only on failure |
| The test misses a checkout that has `registry.json` | S1, S2 | no | The S2 doctor check and the S3 scratch copy both include it |
| Building on 2.81.0 before pull request 37 merges | S3 | no | Build on a branch from `feat/prompt-audit-2.81.0`. If its review changes that branch, rebase before shipping |

## Parallel dispatch plan

S1, then S2, then S3, in one session. They share files, so nothing runs in parallel.

## Living-spec deviations log

(Empty at /plan time.)
