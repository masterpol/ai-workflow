# Code review: link-fix security release

Scope: `ai-framework/scripts/bundle-sync.mts`, `workflow-doctor.mts`, `skill-defaults.mts`, `skill-vendors.mts` and their tests, plus `README.md`, `ai-framework/scripts/runtime/README.md`, `ai-framework/docs/versioning-and-sync.md`, and `ai-framework/docs/workflow-doctor.md`.

## Test summary

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning --test \
  ai-framework/scripts/bundle-sync.test.mts \
  ai-framework/scripts/workflow-doctor.test.mts \
  ai-framework/scripts/skill-defaults.test.mts \
  ai-framework/scripts/skill-vendors.test.mts
```

Result: 256 tests, 254 pass, 2 fail.

- `bundle-sync.test.mts`: 88/88 pass.
- `skill-defaults.test.mts`: 29/29 pass.
- `workflow-doctor.test.mts`: 125/126 fail.
- `skill-vendors.test.mts`: 41/42 fail.

---

## Findings

### 1. MUST-FIX — Reversed `ENOENT` test in `.codex/hooks.json` read path

- **File:** `ai-framework/scripts/workflow-doctor.mts:254`
- **Rule violated:** Contract S2 ("No doctor result … contains parser text for a JSON file it reads: the message is fixed and names the file") and general correctness.
- **What the code does:**

```ts
record("fail", name, error.code !== "ENOENT" ? `${relativePath} missing` : jsonFailure(relativePath, error));
```

The ternary is backwards. When `.codex/hooks.json` is absent, `error.code === "ENOENT"`, so the branch taken is `jsonFailure(relativePath, error)`, which produces `.codex/hooks.json: could not read file` instead of the intended fixed `.codex/hooks.json missing`. Conversely, if the file exists but is unreadable for any other reason (permissions, etc.), the code would incorrectly report it as `missing`.

- **Failure scenario:**

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning \
  --test --test-name-pattern='doctor fails a missing Codex startup registration' \
  ai-framework/scripts/workflow-doctor.test.mts
```

Output excerpt:

```
✖ doctor fails a missing Codex startup registration
  AssertionError: The expression evaluated to a falsy value:
    assert.ok(checks(capture.output).some((item) =>
      item.name === "Codex startup wiring" &&
      item.status === "fail" &&
      item.detail === ".codex/hooks.json missing"))
```

A standalone probe confirms the actual detail is `.codex/hooks.json: could not read file`.

- **Introduced vs. released:** Introduced by this change (the surrounding error-sanitization logic is new and the condition was inverted).
- **Suggested fix:** Change `error.code !== "ENOENT"` to `error.code === "ENOENT"`.

---

### 2. SHOULD-FIX — `skill-vendors.test.mts` integration fixture fails on missing `.project` scaffold

- **File:** `ai-framework/scripts/skill-vendors.test.mts:215`
- **Rule violated:** Existing test contract / regression-free test suite.
- **What the code does:** `workflow-doctor.mts:576-600` (`checkProjectScaffold`) reports every missing `ai-framework/templates/project` scaffold entry as `fail` once `.project/` exists. The integration test copies the bundle (which has no `.project/`), installs a skill (creating `.project/skills/`), and expects the doctor to report zero failures.

- **Failure scenario:**

```sh
node --experimental-strip-types --disable-warning=ExperimentalWarning \
  --test --test-name-pattern='workflow doctor and setup validator accept a registry-managed skill in a real bundle copy' \
  ai-framework/scripts/skill-vendors.test.mts
```

Output excerpt:

```
✖ workflow doctor and setup validator accept a registry-managed skill in a real bundle copy
  AssertionError: Expected values to be strictly deep-equal:
  + [ { detail: 'missing', name: '.project/context', status: 'fail' }, ... 47 more ]
  - []
```

- **Tried:** Creating the same fixture by hand but adding a complete `.project` scaffold makes the doctor pass, so the failure is purely the missing scaffold in the test fixture, not a logic bug in the link-handling code.
- **Introduced vs. released:** This appears to be a test-environment / fixture issue in the current work-tree rather than a behavior change caused by the link fix, but it does mean one of the changed test files does not pass as checked out.
- **Suggested fix:** Have the test fixture seed the standard `.project` scaffold (or run the doctor with `--fix`) before asserting zero failures.

---

### 3. ACKNOWLEDGED — Linked but *valid* bundled JSON files are read, not refused

- **Files:** `ai-framework/scripts/skill-defaults.mts:9-15`, `ai-framework/scripts/skill-vendors.mts:11-17`
- **Rule violated:** None within the stated contract.
- **Observation:** Both modules load bundled JSON with `fs.readFileSync`, which follows symlinks. A symlinked `ai-framework/integrations/skill-defaults.json` or `skill-vendors.json` that points to valid outside JSON will load that outside content and influence behavior, even though no file text leaks into doctor output. The contract's "Also required" clause only requires that broken/linked files do not put file text in output, and the existing test at `workflow-doctor.test.mts:1480-1503` verifies this for broken and linked invalid JSON.
- **No action required** unless the intended scope of the fix is expanded to refuse all linked bundled JSON regardless of validity.

---

## Guide claims vs. code

Checked the trust notice and new-tool upgrade command in:

- `README.md:103-106`
- `ai-framework/docs/versioning-and-sync.md:12-19`
- `ai-framework/docs/workflow-doctor.md:74-77`

All three contain:

- "Sync, including the preview, runs the project's own skill-sync script. Use it only on trusted projects."
- `node "/path/to/new-release/ai-framework/scripts/bundle-sync.mts" --source "/path/to/new-release"`
- "The project's own 2.64.0 tool lacks these fixes."

These match the contract and the implementation (`TRUST_NOTICE` in `bundle-sync.mts:144`, JSON `trustNotice` field emitted at line 835, and `--source` support in `resolveSource`).

`ai-framework/scripts/runtime/README.md` isolation statements match the implementation in `runtime/entry.mts` (`bunIsolationOptions`, `workflowInvocation`, etc.). No false claims found in the guides.

---

## What did not work

- Re-running the failing `workflow-doctor.test.mts` test in isolation still fails; the detail is unequivocally `.codex/hooks.json: could not read file`, confirming the reversed condition rather than a test-assertion mismatch.
- Re-running the failing `skill-vendors.test.mts` test in isolation still fails with the same 47 missing-scaffold entries; manually adding the scaffold in a probe makes it pass, so it is not a code path bug.
