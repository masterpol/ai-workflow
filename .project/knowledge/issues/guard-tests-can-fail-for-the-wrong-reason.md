---
id: guard-tests-can-fail-for-the-wrong-reason
type: issue
created: 2026-10-07
updated: 2026-11-29
tags: [testing, mutation, fixtures, filesystem]
related: [prove-a-guard-test-with-an-in-memory-mutant, a-gate-must-not-audit-its-own-instrument]
source: orca-vendor-foundation
severity: medium
confidence: medium
resolved: true
---

# Issue: guard tests can fail for the wrong reason

A failure is guard evidence only when the intended assertion failed. The foundation's first
mutation scratch copy omitted its relative example fixture, making unrelated reads fail.
Those results were discarded; the complete disposable layout first passed unmodified, then
fifteen weakened guards failed. A descriptor test also spread a native Node Stats object and
lost its prototype methods, allowing refusal for a malformed mock instead of the inode mismatch.
Preserving the Stats prototype restored the intended evidence. Doctor fixtures needed the
normal generated followups artifact as well as copied templates.

Require a passing baseline in the same fixture layout, inspect the failing assertion, and
preserve native-object methods when mocking one field. Keep a zero-read assertion where the
contract requires refusal before opening contents. These findings reinforce
[[prove-a-guard-test-with-an-in-memory-mutant]]; mutation failures caused by absent fixtures
are not counted as detected guards. Existing sandbox socket restrictions are environmental
failures and likewise cannot establish a source regression.

## Recurrence: token-time-report (2026-10-21)

Guard-mutant rejection regexes could match scenario labels rather than the reason for failure. The regression now requires an actual success/publication outcome against the expected refusal. Separately, 1e12 reader-cap mutants failed through excessive allocations, not the desired input-size boundary. A finite cap change isolated the intended assertion; confounded failures were discarded. Both passing baselines and exact failed assertions are retained in audit evidence. This is a second independent context for the same failure mode, raising confidence to medium.

## Recurrence: review-bench-hardening (2026-11-26)

Two more shapes. A test **passed** for the wrong reason: a planted fake `git` wrote its marker beside whichever copy ran, and the test watched
the original's path, so it could never fail; adding a positive control (show the planted program does run) fixed it. And mutants reported
"killed" against a baseline that was already red, because the scratch copy lacked a file a new test read. Check that the baseline is green in
the same copy before reading any mutant result.

## Recurrence: workspace-slim (2026-11-26)

A "never reads a file" spy that only threw passed even when code read a file and caught the error. A spy for something that must not happen
should record the call, and the test should assert the record is empty. Also, a "never touches application code" check that searched paths for
`/app` matched `/Applications` on `PATH`.

## Recurrence: fix-doctor-fix-follows-template-links (2026-11-29)

A check that corrupted each JSON file in a project and found no leak ran the tool **from a different copy of the code**, so files the tool
imports from its own folder were never the corrupted ones. It reported 0 leaking paths of 21; two leaked. Run the tool from the tree you corrupt,
and require the old release to show the harm in the same layout. See [[a-static-json-import-prints-the-file-before-any-handler-runs]].
