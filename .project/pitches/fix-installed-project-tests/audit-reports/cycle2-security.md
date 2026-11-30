# Cycle 2 security review

The reviewed change has three must-fix findings. The dispatch collector accepts a class instance as a completion, the new overlay copy path admits conventional OpenSSH private-key names, and a valid overlay can invalidate the doctor test's check that the doctor does not create legacy policy files.

| Severity | File | Rule | Failure scenario and evidence | Suggested fix |
| --- | --- | --- | --- | --- |
| must-fix | `ai-framework/scripts/orca-dispatch.mts:474` | `contract/expected.md` A and `contract/fixes.md` item 3 require accepting only plain payload objects. Security checklist C requires validating input shape. | **Introduced.** The check compares the prototype with `undefined`, which is neither an ordinary object's prototype nor a class instance's prototype. The focused dispatch test failed at `ai-framework/scripts/orca-dispatch.test.mts:358`: it received `[true, "accepted"]` for an input that should return `[false, "invalid-payload"]`. The first case reaching this branch with valid completion fields is the class instance at line 347. | Check the prototype against the allowed plain-object prototypes before serialization. Keep the existing class-instance test. |
| must-fix | `ai-framework/scripts/orca-preflight.test.mts:471` and `ai-framework/scripts/orca-preflight.test.mts:511` | `contract/fixes.md` item 2 prohibits copying secret-named files, including keys. Security §9 and checklist G require a guarded project-tree reader. | **Introduced for project overlay endpoints.** An overlay endpoint whose basename matches the OpenSSH host private-key names `ssh_host_ed25519_key` or `ssh_host_rsa_key` passes the name predicate. An ordinary file with either name would then reach the fixture copy. The name-only probe printed `preflightRejects false` for both names. The released fixture did not copy overlay endpoints. | Reject standard OpenSSH host private-key names alongside the existing private-key patterns. For relation targets where only existence matters, validate the host target and create a harmless fixture file instead of reading its contents. |
| must-fix | `ai-framework/scripts/orca-preflight.test.mts:501` and `ai-framework/scripts/orca-preflight.test.mts:585` | `contract/fixes.md` item 2 requires preserving doctor assertions for valid overlays and copying only what the fixture needs. | **Introduced.** A valid project overlay declares the existing `.project/orchestration.json` as a standalone entry. The helper copies it before the doctor runs. The targeted test then fails with `doctor must not create a legacy policy in an installed project` and `true !== false`. The isolated helper probe validates the overlay and observes the file in the fixture before invoking any doctor. | Run the policy-absence assertion before staging that overlay, or use a separate fixture for the overlay consistency check. Preserve the assertion that the doctor leaves the legacy file absent. |
| should-fix | `ai-framework/scripts/orca-preflight.test.mts:481` and `ai-framework/scripts/orca-preflight.test.mts:511` | Security §9 and checklist G require a size bound before reading files in a project tree. | **Introduced for project overlay endpoints.** The implementation checks kind and containment, then copies a declared regular file regardless of its size. The probe copied a 1,048,577-byte harmless marker. The printed 1,048,576-byte comparison is the existing data reader's bound, provided as a reference. The overlay path has no bound of its own, so eligible files can consume fixture disk and time in proportion to their size. | Bound content that must be copied. Use a harmless fixture file for endpoints whose content the doctor never inspects. |
| acknowledged | `ai-framework/scripts/skill-defaults.test.mts:35` and `ai-framework/scripts/skill-vendors.test.mts:222` | Security §9 and checklist G concern fixture input filtering. The literal lower-case prefix in `contract/fixes.md` item 4 is covered. | **Present in the prior fixture behavior.** The name-only probe confirmed that both filters reject `.envBackup` and `.envrc` but accept `.ENV.local`. Preflight rejects all three. The two broad copy filters also continue to admit symlink and non-regular entries. Out-of-scope for the literal lower-case filter fix. | Use the same case-insensitive secret-name policy across these fixtures if the exclusion is intended to cover case variants. |

## Commands and results

Commands ran from the assigned scratch work folder with Node 24.21.0 selected on PATH and `TMPDIR="$PWD/probe/tmp"`. All marker files were disposable.

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning probe/review.mjs
```

```text
needed-copy ordinary marker true unrelatedCopied false
path-refused final-link.md true
path-refused internal-link/guide.md true
path-refused external-link/marker.md true
path-refused ../sibling/marker.md true
path-refused (absolute) true
path-refused marker-pipe true
path-refused docs true
path-refused missing.md true
name-filter .envrc preflightRejects true defaultsRejects true vendorsRejects true
name-filter .envBackup preflightRejects true defaultsRejects true vendorsRejects true
name-filter .ENV.local preflightRejects true defaultsRejects false vendorsRejects false
name-filter credentials.json preflightRejects true defaultsRejects true vendorsRejects true
name-filter settings.local.json preflightRejects true defaultsRejects true vendorsRejects true
name-filter server.pem preflightRejects true defaultsRejects false vendorsRejects false
name-filter id_ed25519 preflightRejects true defaultsRejects false vendorsRejects false
name-filter ssh_host_ed25519_key preflightRejects false defaultsRejects false vendorsRejects false
name-filter ssh_host_rsa_key preflightRejects false defaultsRejects false vendorsRejects false
large-copy 1048577 reference bound 1048576
policy-overlay-problems 0
legacy-policy-present-before-doctor true
missing-overlay-target-refused true
```

The probe uses the checked-in helper bodies. It tests secret-like basenames as strings and uses ordinary marker content for copies. The symlink targets and FIFO are inside `probe/`.

```sh
/usr/bin/timeout 30 node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='plain object worker_done|object report payloads' ai-framework/scripts/orca-dispatch.test.mts
/usr/bin/timeout 30 node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='doctor validates the toon Orca policy' ai-framework/scripts/orca-preflight.test.mts
/usr/bin/timeout 30 node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='doctor validates the toon Orca policy' probe/preflight-overlay/ai-framework/scripts/orca-preflight.test.mts
/usr/bin/timeout 30 node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern='real bundle copy|live caveman state' probe/skill-source-drift/ai-framework/scripts/{skill-defaults,skill-vendors}.test.mts
```

- Dispatch passed the plain-object completion and replay test. The grammar test failed with `accepted` where it expected `invalid-payload`.
- The unmodified preflight doctor test passed. The copy with the valid legacy-policy overlay failed at line 585 with `true !== false`.
- Both real-bundle-copy tests rejected the drifted source adapter with `expected Codex model to match models.codex.fast.model (gpt-6-luna)`, even with the source fixture's local TOON set to `project`. Both skill-defaults cases passed in the undrifted fixture. The skill-vendors baseline passed once the disposable source fixture contained the generated context and graph artifacts its setup-validator requires.
- The second skill-defaults test passed with the source fixture's local TOON set to `project`. Its assertions check that the seeded configuration enforces bundle routing.

## Security summary

| Tier | Count |
| --- | ---: |
| must-fix | 3 |
| should-fix | 1 |
| acknowledged | 1 |

**Checked** — Static symlinks at the leaf and in ancestors, attempted root escapes, a FIFO, missing endpoints, normal overlay and rule copying, secret-name filters, copy-size enforcement, reserved legacy policy, source routing drift, and object payload shape. The preflight doctor uses the copied bundle entry point with the restricted fixture PATH and its executable sentinel. The successful test showed the sentinel stayed absent.

**Unverified** — Concurrent changes between source inspection and `copyFileSync`. Inspection and copy reopen the pathname separately, so the static symlink results only cover a stable tree. The dispatch grammar test stopped at the class-instance failure before reaching later cases. The full suite, release checkout and Windows were outside this pass.

**Verdict** — BLOCK. Three must-fix findings require resolution.
