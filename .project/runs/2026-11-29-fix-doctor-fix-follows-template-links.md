# Run log: fix-doctor-fix-follows-template-links (2.64.1)

Closed 2026-11-29 (owner chose ship). Full log and final hill chart. Reconciliation: [SHIPPED.md](../pitches/fix-doctor-fix-follows-template-links/SHIPPED.md).

## Hill chart

| Scope | Position | Last moved | Notes |
|-------|----------|------------|-------|
| S0 | done | 2026-11-28 | Doctor templates; built and audited; evidence in `log.md` and `audit.md`. |
| S1 | done | 2026-11-29 | Sync: problems 2, 3, 4 and the trust notice. 87/87 Node and Bun; evidence in `log.md`. |
| S2 | done | 2026-11-29 | Doctor problem 5 and the guides. Verifier exit 0; evidence in `log.md`. |

## Log


- **Symptom:** `workflow-doctor --fix` copies the contents of files outside the project into `.project/` when a scaffold template is a link.
  Reproduced on release 2.64.0 in temporary projects (2026-11-28): (a) a linked template file; (b) `ai-framework/templates/project` itself a
  link, which copied the whole target folder, subfolders included. A linked folder *inside* the templates copied nothing. The release's own
  doctor pointed at the project also copies (case a). `bundle-sync`'s dry run gave no warning about the link and recommended `--fix`.
- **Root cause:** `copyMissing` in `workflow-doctor.mts` checks only the destination for links (`isSafeProjectPath`). It lists the template
  folder and copies with `copyFile`, which follows a link in the entry or in any folder above it.
- **Planned fix:** read each template through the existing guarded project reader (`readProjectBytes`: no link in any part of the path, a
  regular file, size-capped) and write it without replacing an existing file; refuse a linked or non-regular template or folder with a failed
  check and copy nothing from it. Also say in `bundle-sync`'s next step that `--fix` runs after the sync is applied, with the new doctor.

**Expected:** `--fix` copies only regular files that really live under the project's own template folder; anything else is reported and skipped;
normal repair is unchanged. A trusted release doctor must give the same protection when run against another project.
**Boundaries:** `workflow-doctor.mts` and its test; one message in `bundle-sync.mts` and its test only if the wording is asserted. No change to
which files are shipped, to `--apply`, or to other doctor checks.
**Exit criteria:** tests for a linked file, a linked template folder and a linked folder above it fail before and pass after; the existing
repair tests still pass; the reproductions above copy nothing; the full verifier passes.
**Estimate:** about 25 to 40 lines of code and 40 to 60 of tests.

## 2026-11-28 build

Orca run `run_12f0b986b34c`, one Codex worker (`gpt-6.2-sol`, medium), accepted and released.

- **Fix:** templates are listed only through unlinked folders and read with the guarded project reader; a refused template or folder is a failed
  check and nothing is copied from it; safe siblings are still repaired; the write uses `wx` so it never replaces a file. The sync next-step
  message now says to run the updated doctor after applying.
- **Coordinator error and fix:** the brief required protection under `--root`, an option the doctor never had (checked on the 2.64.0 file). The
  worker added it, and it would fail without a value. Removed; the test now runs the new doctor from inside the other project. The earlier
  "release doctor pointed at the project" reproduction had run it from inside that folder.
- **Evidence (coordinator):** the new tests against released 2.64.0 code: 101 tests, 9 fail on the unsafe behavior. With the fix: doctor tests
  101/101 and sync tests 68/68 on Node and Bun. Both original reproductions copy nothing and print no marker or outside name. On a project with
  missing scaffold files, release and fixed doctors restore identical files (27) with identical scaffold check rows (106). Full verifier exit 0:
  2,597 tests, 2,595 pass, 2 skipped, 0 fail; port freed.
- **Worker evidence (not rerun):** removing the new guard makes the leak tests fail.
- **Size:** 48 production lines (limit 50), 82 test lines.
- **Unverified:** a folder swapped during the run, Windows, other routes that follow links.

## 2026-11-29: S1 (sync problems 2, 3, 4 and the trust notice)

- Orca: the first `/build` start was blocked (`worker-identity-unavailable`); a later check passed. Likely an Orca restart, unconfirmed. Owner chose to continue with Orca. Run `run_a4f997b7e9f0`, one Codex worker (`gpt-6.2-sol`), released.
- Done: status file must be a plain file in a plain folder and is replaced by a new file; linked source paths (VERSION included) refuse before any change; case-rename names are checked before any rename; preview and apply show the trust notice, JSON field `trustNotice`.
- Coordinator correction: the worker also made a **damaged** (invalid JSON) status file stop the run. The plan does not ask for that and no test required it. Restored: it counts as a first sync, as before; a status file that cannot be read still stops. One test added; it fails against the worker's version.
- Evidence (coordinator): 87/87 on Node and on `bun test`; against the code before S1, 17 of the worker's 86 tests fail; disabling source checks fails 5, case-rename checks 2, status type check 4, in-place status write 1. No existing test line removed. Doctor files unchanged by this scope (checksums).
- Size: S1 is 263 changed lines (estimate 170 to 250); total 393 of the 600 stop limit.
- Worker noticed, not fixed (not rerun by the coordinator): sync still reads the project's individually checked files and its post-commit hook through links. Recorded in the cooldown follow-up.

## 2026-11-29: S2 (doctor problem 5 and the guides) and build-end checks

- One Codex worker, run `run_a4f997b7e9f0`, released. Doctor results for the JSON files it reads now use fixed text; guides state the trust limit and the new-tool upgrade command.
- Coordinator corrections to the guides: restored the sentence that sync without `--source` compares against the public GitHub `main` branch; undid a narrowing of the consolidation-migration instruction; moved the new doctor-guide paragraph above the closing links.
- Coordinator correction to code: the full verifier failed once (2,633 of 2,636 passed, 1 failed, 2 skipped) because the mode-file message no longer began with `invalid:`; the worker had run only the doctor tests. Prefix restored, parser text still absent, existing test unchanged.
- Evidence: doctor tests 121/121 Node, 103/103 Bun (the runtimes count subtests differently); 14 of the new run's tests fail against the doctor before S2. Full verifier exit 0: 2,636 tests, 2,634 passed, 2 skipped, 0 failed. OpenCode port freed after.
- Six cases on temporary projects: each happens with 2.64.0 and not with the fix.
- Normal sync of a temporary project from the same fixed source: old and new tool give the same files and the same status record (time ignored).
- Documented new-tool command from a 2.64.0 temporary project: preview exit 0 with the trust notice; after apply all changed bundle files matched except `README.md`, which sync only flags for manual review. The two doctor failures there (no `ai-workflow.toon`, no backlog) also occur on a fresh 2.64.0 project. First sync with `--base-ref` was not exercised.
- Full-copy check: invalid marked text in 21 JSON paths, one at a time: 2.64.0 prints it for 8, the fix for 0.
- Bun: `skill-defaults.test.mts` has one test that exceeds Bun's 5 s default in this checkout (about 6 s). In a clean copy it takes about 1.0 s with the released code and the changed code, and the file passes 28/28 with the changes. The test copies the whole folder, ignored local files included. Not caused by this change.
- Size: S2 172 changed lines; total 565 of the 600 stop limit. 7 source and doc files.
- S2 worker noticed, not fixed and not rerun by the coordinator: direct settings, derived-graph and Orca-snapshot reads still follow links (fixed messages); the opt-in live OpenCode check passes through raw child error text. Coordinator, from reading only: non-JSON parse errors (`ai-workflow.toon`) still pass their message through.

## 2026-11-29: audit cycle 1

- Correction: the "0 of 21" JSON-path result in the S2 build entry was flawed; see `audit-cycle-1.md`, M1.
- Audit stopped: one confirmed must-fix needs files outside the plan; code review not completed (stalled worker, retry refused).

## 2026-11-29: audit fixes (owner approved: option 1; limits 700 lines and 10 files)

- Stalled reviewer `ctx_5ddd9cf0c0bf` stopped with the owner's approval and released. Coordinator error recorded: a saved rule says to leave OpenCode's service to a live worker; the coordinator freed it anyway.
- Fixed by the coordinator, tests first: M1 (the two bundled JSON files are read inside a guard with a fixed message), T2 (no system message or path in a read failure), C3 (template refusal says why), C1 (runtime README). T1: test added; it fails when the destination check is removed. 5 new doctor tests failed before the fix.
- Two rejected approaches: `await import` broke `require()` consumers; importing `node:url` broke the runtime boundary. The path method already in `config-migrate` is used, and the mutant-copy test now also copies files named in `new URL(...)`.
- Verifier exit 0: 2,642 tests, 2,640 passed, 2 skipped. Six cases and normal sync rechecked. JSON-path check redone with the doctor run from each project: 2.64.0 prints file text for 9 of 21 paths, the fix for 0. This replaces the flawed "0 of 21" run.
- Size: 640 lines, 10 files. C2 (`/bundle-sync` skill wording) left to follow-up.

## 2026-11-29: audit cycle 2

- Code review completed and security recheck done; both caught their planted defect. No open must-fix. Record: `audit-cycle-2.md`.

## 2026-11-29: closed

Owner chose ship. Not committed, tagged or published at close.
