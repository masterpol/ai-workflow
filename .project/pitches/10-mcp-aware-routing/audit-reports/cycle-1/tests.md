# test-coverage-checker — pitch 10 (2.73.0), cycle 1

Suite: 251, pass 250, fail 1 (H1 test, the planted canary). Scratch source restored and byte-compared. 75 mutants run one at a
time over the four orca test files; 26 re-run with a corrected filter; 41 unverified (first sweep counted the canary failure as
a kill; budget ran out).

1. must-fix — `ai-framework/scripts/orca-dispatch.mts:677-678`: non-empty `filesModified` accepted as positive proof (H1 test red). The H1 test loops,
   so later cases (string `filesModified`, empty/invalid/duplicate servers, `failureReason` text/undefined) stay unproven until
   fixed; mutants dropping `Array.isArray(filesModified)` and the `failureReason` check are masked.
2. should-fix — `~:262` `row.declared?.state === "declared"` (worker basis): mutant `true &&` survived; add connected-but-not-declared case.
3. should-fix — `~:240-241` `Object.hasOwn` on `ACCESS_VENDOR` and proof: survived; add `constructor`/`toString`/`__proto__` vendor cases.
4. should-fix — `~:237` `homeOf(vendor) === null ||` (coordinator): survived; add missing `homes` entry case (maybe equivalent).
5. nit — `excluded()` `runner !== "coordinator"`: survived, probably equivalent.
6. nit — `claimForCoordinator` `validAuthorizedPaths` pre-check: survived (ledger refuses too); pin the reason.
7. nit — `orca-ledger.mts:~417` patch `validServerIds` → `invalid`: survived (validateRecord rejects too); pin the status.

Killed (reliable): access validity, staleness, mtime, home label, worktree proof, vendors list, connected, local scope, proof
scopes, exclusion and rotation, vendor/owner unqualified, pool and admit filters, normal-to-blocked, fallback, fix ids, capacity,
runner, resume, overlap, finish transitions, loadOf skip, ledger predicates and transitions, CLI exit code, `--outcome`, needs bounds.
Exit criteria S1–S4 each have a named test, except the H1 exactness (finding 1). No network, real Orca/vendor CLI or real home.
