# Cycle 2 test coverage review

Two must-fix findings. The class-instance regression test fails against the supplied change, and a valid installed-project relations overlay can make the Orca policy fixture fail. The source-routing and second-seed checks rejected the targeted regressions in disposable copies.

Commands below run from the supplied work folder unless they show a different working directory. `probe/run.sh` selects Node 24.21.0, confines Node fixture files to `probe/tmp`, and runs `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern="$pattern" "ai-framework/scripts/$file.test.mts"` from the named probe root.

## Findings

### Must-fix / ai-framework/scripts/orca-dispatch.mts:474 / Testing Rule and Guards and Fixes

Introduced by this change. The new prototype check compares against `undefined`. A class instance with the three valid completion fields has a class prototype, passes the check, and completes the attempt. This violates audit fix 3. The released string-only parser refused that input.

| Command | Output |
| --- | --- |
| `sh probe/run.sh base orca-dispatch 'plain object worker_done\|object report payloads'` | Exit 1. The plain-object completion and replay test passed. The grammar test expected `[false, 'invalid-payload']` and received `[true, 'accepted']` at `ai-framework/scripts/orca-dispatch.test.mts:358`. |
| `sh probe/run.sh prototype-removed orca-dispatch 'plain object worker_done\|object report payloads'` | Exit 1 with the same pass and the same failure. The positive test survives removing the check. |
| `sh probe/run.sh prototype-corrected orca-dispatch 'plain object worker_done\|object report payloads'` | Exit 0, two passed. The probe allowed only `Object.prototype` and `null` prototypes. |
| `sh probe/run.sh class-case-removed orca-dispatch 'plain object worker_done\|object report payloads'` | Exit 0, two passed after removing only the class row from the test. The row catches this failure independently of the other input cases. |

### Must-fix / ai-framework/scripts/orca-preflight.test.mts:579 / Test as You Build and the valid-overlay exit criterion

Introduced by the endpoint copy. The installed-style probe defines a valid overlay whose rule reads `.project/orchestration.json`. The fixture copies that host endpoint during setup, then line 585 asserts it is absent after invoking the doctor. The doctor exits zero and the test fails on the file the fixture itself created. Graphify accepts the host overlay. Its manifest supports `phaseDoc`, `dispatches`, `reads`, and `writes` to regular non-mirror targets. The preflight fixture needs to preserve the endpoint while keeping its legacy-policy creation, ignore, and rewrite assertions meaningful.

| Command | Output |
| --- | --- |
| `cd probe/overlay-collision && <home-path> --experimental-strip-types --disable-warning=ExperimentalWarning ai-framework/scripts/graphify-relations.mts --check --json` | Exit 0, `"ok":true,"overlayEntries":1` and `"problems":[]`. |
| `sh probe/run.sh overlay-collision orca-preflight 'doctor validates the toon Orca policy'` | Exit 1 at line 585, `doctor must not create a legacy policy in an installed project`, `true !== false`. |

### Should-fix / ai-framework/scripts/orca-preflight.test.mts:481 / Guards and Fixes, Prove the Test Can Fail

Coverage gap in the new fixture code. The baseline preflight test passes on a bundle without a project overlay even when the entire relations-copy call is removed. An overlay with a regular docs endpoint makes the omission visible. The same test passes with the path-component check widened from `lstatSync` to `statSync` on a host link to a harmless in-project docs directory. The widened probe copies the linked content as a regular file, so the downstream graph check accepts the fixture. The current guard rejects the link at fixture setup. Persist an isolated overlay case with a regular endpoint and a symlink rejection case.

| Command | Output |
| --- | --- |
| `sh probe/run.sh overlay-loop-removed orca-preflight 'doctor validates the toon Orca policy'` | Exit 0, one passed without an overlay or copy call. |
| `sh probe/run.sh overlay orca-preflight 'doctor validates the toon Orca policy'` | Exit 0, one passed with a project rule and a regular `docs/fixture.md` endpoint. |
| `sh probe/run.sh overlay-mut orca-preflight 'doctor validates the toon Orca policy'` | Exit 1 after dropping declared edge targets, `Knowledge graph` failed with `graphify reported invalid knowledge entries`. |
| `sh probe/run.sh overlay-missing orca-preflight 'doctor validates the toon Orca policy'` | Exit 1, `Cannot copy relation file from host project: docs/missing.md`. |
| `sh probe/run.sh overlay-linked orca-preflight 'doctor validates the toon Orca policy'` | Exit 1, `Cannot copy relation file from host project: alias/fixture.md`. |
| `sh probe/run.sh overlay-linked-mut orca-preflight 'doctor validates the toon Orca policy'` | Exit 0, one passed with the widened check and the same link. |

### Should-fix / ai-framework/scripts/skill-vendors.test.mts:222, ai-framework/scripts/skill-defaults.test.mts:35, ai-framework/scripts/orca-preflight.test.mts:469 / Guards and Fixes, Prove the Test Can Fail

Coverage gap in the changed prefix filters. Each affected test passes with the prefix rule narrowed to exact `.env`. A predicate probe using only virtual names confirmed that the original rejects both `.env.local` and `.environment`, and all three mutants admit both. No file with a secret name was used. An assertion on the predicates with virtual names would catch this regression.

| Command | Output |
| --- | --- |
| `sh probe/run.sh filter-mut skill-vendors 'registry-managed skill in a real bundle copy'` | Exit 0, one passed. |
| `sh probe/run.sh filter-mut skill-defaults 'real bundle copy\|live caveman state'` | Exit 0, two passed, covering both callers of the shared filter. |
| `sh probe/run.sh filter-mut orca-preflight 'doctor validates the toon Orca policy'` | Exit 0, one passed. This profile also widened a stat check and used an ordinary file tree. |
| `node probe/filters.cjs` | All three original predicates emitted `false` for `.env.local` and `.environment`. All three mutants emitted `true` for both. All rejected `.env` and accepted `harmless.md`. |

## Remaining audit-fix evidence

### Source routing guard

The doctor at `ai-framework/scripts/workflow-doctor.mts:825` uses a valid TOON's `doctor.modelRouting`. Bundled routing enforces the bundled model IDs. Project routing accepts a syntactically valid OpenCode `provider/model` ID. The source-style copy retained the actual bundle title in `SETUP.md`, set local routing to `project`, and changed one OpenCode adapter to a different syntactically valid ID. The installed-style copy had the same override and drift with project-specific entry and context files.

| Command | Output |
| --- | --- |
| `sh probe/run.sh source-drift skill-vendors 'registry-managed skill in a real bundle copy'` | Exit 1, `.opencode/agents/code-reviewer.md` failed with `expected OpenCode model to match models.opencode.fast.model (opencode-go/minimax-m3.1-flash)`. |
| `sh probe/run.sh source-drift skill-defaults 'real bundle copy\|live caveman state'` | The real-bundle doctor test failed with the same adapter mismatch. The caveman-state test passed and its routing assertion checked the bundled mode. |
| `sh probe/run.sh installed-drift skill-vendors 'registry-managed skill in a real bundle copy'` | Exit 0, one passed. |
| `sh probe/run.sh installed-drift skill-defaults 'real bundle copy\|live caveman state'` | Exit 0, two passed. |
| `sh probe/run.sh routing-mut skill-vendors 'registry-managed skill in a real bundle copy'` | Exit 0, one passed with source detection bypassed and the source adapter drift present. |
| `sh probe/run.sh routing-mut skill-defaults 'real bundle copy\|live caveman state'` | Exit 0, two passed with source detection bypassed. The caveman-state assertion derives its expectation from the same host decision as the helper. The real-bundle test is the check that detects the source adapter drift. |

### Second skill-defaults seed

`sh probe/run.sh seed-mut skill-defaults 'live caveman state'` exited 1 when the installed fixture substituted the unchanged shipped example at the second seed. The new routing assertion at `ai-framework/scripts/skill-defaults.test.mts:373` expected `project-owned (ai-workflow.toon doctor.modelRouting)` and found `bundled routes enforced (ai-workflow.toon doctor.modelRouting)`. The unmutated installed-style test passed. `sh probe/run.sh seed-assert-removed skill-defaults 'live caveman state'` exited 0 with one pass after removing only the new routing assertions from the same wrong-seed probe. The assertion independently catches the regression.

## Limits and failed attempts

The first pass of the skill-vendors probes reached unrelated setup-validator failures for the missing `graphify-out/graph.json` and `.project/knowledge/index.md` in the supplied snapshot. I added empty graph and index fixture artifacts under `probe/` and reran the cases. The source adapter mismatch ran before those unrelated checks and was independently visible. An initial multi-case skill-defaults loop was interrupted to limit command duration. The interrupted case was rerun independently. The full suite, original Git baseline, and real source datasets remain unverified in this cycle-1-fix review.
