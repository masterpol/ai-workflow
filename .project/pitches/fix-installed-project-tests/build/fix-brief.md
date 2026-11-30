# Brief: audit fixes (cycle 1)

You are the only writer. The checkout holds the uncommitted build (`brief.md`); keep it. Fix only these:

1. **Source fixtures must not follow local routing** (`skill-vendors.test.mts`, `skill-defaults.test.mts`). In the source repository
   (`isBundleSetup` on the root `SETUP.md`) both fixtures must seed the shipped example unchanged, whatever the local `ai-workflow.toon` says,
   so that adapter drift from the bundle's routes still fails. In an installed project keep honoring a valid `doctor.modelRouting: project`.
   Show: a source-style copy whose local toon selects `project` and has one drifted adapter now fails these tests.
2. **The preflight fixture must carry what the project's overlay needs** (`orca-preflight.test.mts`). A valid `.project/relations.toon` may
   point at project files outside `.project/rules`, such as a doc; today the fixture then fails `graphify --check`. Make the fixture consistent
   for any valid overlay, keeping the doctor assertions and still failing for an overlay whose target is missing in the host. Read the allowed
   target kinds in `graphify-relations.mts`. Copy only what is needed, only regular files that resolve inside the project, never through a
   symbolic link in any path component, and never a secret-named file (`.env*`, `credentials.json`, `settings.local.json`, key files).
   The same limits apply to the rules and overlay copies added in this build.
3. **Test gaps** (`orca-dispatch.test.mts`, `skill-defaults.test.mts`): a class instance with otherwise valid fields is refused (the test must
   fail when the prototype check is removed); the second `seedDoctorConfig` use asserts the doctor's routing result for the valid toon case.
4. In the three changed fixture filters, exclude every name starting with `.env`.

## Exits

- Demonstrations for 1 and 2 in disposable copies under a temporary directory, each failing before and passing after.
- `node --test` on the four changed test files, none of their tests skipped in this repository.
- `node ai-framework/hooks/scripts/pre-ship-verify.mts`, nothing excluded.

## Rules

As in `brief.md`. No production script changes.
