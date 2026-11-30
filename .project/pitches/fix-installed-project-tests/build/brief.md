# Brief: tests in installed projects, and an object `payload` in a worker report

You are the only writer. Read `../log.md` for the triage. Base: `3742d4d` (2.65.0). Make the smallest change that does the following.

An **installed project** is one this workflow was copied into (see `SETUP.md` Step 1): it has the framework files and its own `.project/`,
entry files, model routing, relations and rules. It does not have this repository's history, records, datasets or root `SETUP.md`.

## A. Report payload

`collectReport` in `ai-framework/scripts/orca-dispatch.mts` accepts `message.payload` only as a JSON string. Also accept a plain object,
through the same grammar and the same size limit as the string form (bound its serialized form). An array, number, boolean, null, a value that
cannot be serialized, an oversize object, and an object without the required fields stay refused with the existing reasons. An object holding
only ids (what a concise listing returns) must not complete an attempt. Add tests that fail without the change.

## B. Six tests

Tests only; change no production script for these. **None of them may start skipping in this repository**, and each must still check what it
checked before. A skip needs a reason string and must depend on what the test really needs.

1. `installed-upgrade.test.mts`, two-pass upgrade: skip when the commit it needs (`BASE_REF`) is not available.
2. `installed-upgrade.test.mts`, fresh setup: it builds an install from this repository's own files; run it only in the source repository.
3. `toon-convert.test.mts`, real datasets (and its companion "not touched" test if it depends on them): run only in the source repository.
   In the source repository a missing dataset must still fail, not skip.
4. and 5. `skill-vendors.test.mts` and `skill-defaults.test.mts`, "real bundle copy": they replace the project's `ai-workflow.toon` with the
   shipped example, so a project that sets `doctor.modelRouting: project` fails. Keep the host's routing choice in the fixture. First
   confirm the cause in the doctor's code; do not weaken any assertion, and in this repository the fixture must stay as it is today.
   `skill-defaults.test.mts` copies the example in more than one place; look at each.
6. `orca-preflight.test.mts`, "doctor validates the toon Orca policy": in a project with its own `.project/relations.toon` and
   `.project/rules/`, the fixture's knowledge check fails. First confirm the cause; then have the fixture carry what it needs when present.

For "the source repository", prefer the signal the repository already uses (the root `SETUP.md` with the bundle's own title, `isBundleSetup`
in `entry-import.mts`). Note that `setup-validator` and the doctor fail there if that file is missing; say so if you rely on another signal.

## Exits (report each command and its result)

- Build a disposable installed-style copy under a temporary directory: framework files per `SETUP.md` Step 1, `.project/` from
  `ai-framework/templates/project`, own entry-file identity, a Git repository with a fresh commit, `doctor.modelRouting: project` with one
  adapter model that differs from the example, and a project relations file with one project rule. For each of the six tests show it failing
  there with the old test file and passing or skipping with its reason with the new one.
- In this repository, the changed test files pass with `node --test` and none of the six is skipped. Also `bun test` on them if bun is installed.
- The new payload tests fail against the old `orca-dispatch.mts`.
- `node ai-framework/hooks/scripts/pre-ship-verify.mts`, with nothing excluded. If a rule below prevents running it, say so and do not alter it.

## Rules

Use only disposable fixtures with harmless markers. Never run `bundle-sync --apply` or `workflow-doctor --fix` on this checkout. Never type an
`opencode` command or `--live-opencode` yourself (running the verifier as written is allowed). Never read secret files. Do not edit `.project`,
`graphify-out`, `VERSION` or `CHANGELOG.md`; the checkout already holds uncommitted changes there that you must keep. Never run git checkout,
restore, reset, stash, clean, switch, commit or push on this checkout. Do not start phases or spawn workers.
