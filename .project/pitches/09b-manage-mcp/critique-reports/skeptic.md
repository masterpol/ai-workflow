# Skeptic critique: 09b-manage-mcp

Input: `.project/pitches/09b-manage-mcp/pitch.md`. Read-only review of source and records; no tests or vendor commands were run.
Severity follows the role prompt: **high** means the failure class has burned this repository before; **medium** means a
well-known hazard for this stack.

| ID | Severity | Type | Suggestion |
|----|----------|------|------------|
| S1 | high | missed-rabbit-hole | Adding `integrations.mcp` can make the whole config invalid for readers that have nothing to do with MCP. |
| S2 | high | missed-rabbit-hole | A valid toon can still drive wrong removals: R1 covers only an absent, invalid or sectionless file. |
| S3 | medium | missed-rabbit-hole | The per-machine list will edit project-scope vendor configs that are tracked and shared. |

## S1. The new section reaches every reader of `ai-workflow.toon`

**Evidence**

- `ai-framework/scripts/runtime/config.mts:554-558`: an integration with no registered validator adds the problem
  `unknown integration "mcp"`. The registry is a per-process `Map` (`:84-90`).
- No production script calls `registerIntegrationValidator` today; only tests do. A validator registered by `mcp.mts` alone is
  therefore absent in every other process.
- Consumers that react to any problem: `inspectConfig` refuses (`config.mts:709-711`), `skill-defaults.mts:94` throws, and
  `workflow-doctor.mts:694-708` records a failure for an unregistered slot.
- `config-migrate.mts:289-290`: `emitToon` throws for any integration other than `orca`.
- `config.mts:73,330`: `constructor` and `prototype` are forbidden TOON keys, but both pass the server-name rule
  (`mcp-vendors.mts:14`). Adopting a server with such a name would write an invalid file.
- `config.mts:6`: the whole file is capped at 64 KiB, and the pitch allows an unbounded adopted list.
- Related records: `issues/a-schema-version-bump-left-98-stale-tests-and-the-migrator-on-the-old-version`,
  `issues/changing-a-shipped-template-or-skill-has-hidden-consumers`.

**Suggestion (resolve before bet or as the first Track A scope)**

- Register the validator where every `loadConfig` caller gets it (inside `config.mts` or a module it imports), not in `mcp.mts`.
- Add a test that loads a toon holding `integrations.mcp` through the doctor, `skill-defaults`, the Orca start path and
  `config-migrate`.
- Before publishing, read the new bytes back through `loadConfig` and require zero problems (the `roundTrip` approach in
  `config-migrate.mts:320`). Refuse forbidden key names, and output over the cap, at adoption.
- State what an older bundle does with the new section.

## S2. "Line missing" is not enough proof of intent to remove

**Evidence**

- The pitch defines *remove* as a managed server whose line was deleted. `managed.json` and the toon are per checkout, while
  user-scope vendor configs are shared by every project on the machine. Deleting a line in one project can remove a server
  that other projects use, and another project's records then show it as *missing*.
- `09a-mcp-access-check/spike/probes.md`, finding 4: Orca sessions use their own vendor homes (`CLAUDE_CONFIG_DIR`,
  `CODEX_HOME`). `sync` run from an Orca session and from a normal terminal reads different files. Removal could clear only
  one home, drop the ownership record and leave the server installed in the other.
- `managed.json` stores an entry hash, but the pitch never says removal compares it. A server re-added or edited by hand
  under the same name would be deleted as if it were the adopted one.
- The toon has one `transport` and one `scope` per id. Vendors have up to five config locations (`mcp-vendors.mts:60-82`), and
  the same name can hold different servers in different places.
- Narrowing `vendors` from `all` to a list, or renaming an id, fits none of the four preview groups clearly, and it is not
  stated whether the more-than-half guard counts it.
- Preview and `--apply` are separate runs, so the approved removal set can differ from the applied one.
  `patterns/a-writer-reinspects-the-target-at-the-publish-step` records this limit ("replace only the version I showed
  earlier").
- `issues/hardening-a-shared-reader-made-its-writer-destructive`: this repository has already lost data when a writer treated
  "could not see it" as "not there". `mcp.mts:115-117` keeps `config-unreadable` apart from `not-declared`; `sync` must too.

**Suggestion (resolve the rules at shape; details to plan)**

- Remove only the exact recorded target (resolved home, file, scope, vendor) and only while the entry hash still matches.
  A mismatch is reported as *changed* and left alone.
- Record the resolved home identity in `managed.json`; refuse or skip when the current environment resolves a different one.
- An unreadable config blocks both the removal conclusion and deletion of the ownership record for that vendor.
- Require an extra confirmation for user-scope removal that says it affects every project.
- `--apply` takes a digest of the previewed plan and refuses if the recomputed plan differs.
- After each removal, including one done by a vendor CLI, read the config again before dropping the record. Do not trust the
  exit status: in the spike, `codex mcp add` was killed on timeout and its entry stayed (`probes.md`, real capture).

## S3. Project-scope writes change tracked, shared files

**Evidence**

- `git ls-files` shows `.codex/config.toml` and `.opencode/opencode.json` as tracked here, and both are in
  `ai-framework/templates/shipped-files.txt`. Neither currently contains an MCP entry.
- `bundle-sync.mts:139` lists both as flagged files that sync only reports for review.
- R5 says project-scope writes come first, while the no-gos say the server list is per machine and not shared.
- Consequence: removal or install on one machine becomes a Git change for everyone. A second machine that still has the line
  and record would then show *missing* (and could reinstall it), and a teammate's newly committed server would be offered for
  adoption and later removal.

**Suggestion (decide before bet)**

- State the policy for tracked configs: skip them, or name each tracked file in the preview and require separate approval.
- Treat an entry that disappeared from a tracked file as an external change, not as something to restore automatically.
- Never write a machine-specific path or literal credential value into a tracked file.
- Edit only the managed entry, so shipped comments and other settings in these files stay byte-identical, and confirm that
  `bundle-sync` review of the flagged files stays usable (carried finding X5 covers part of this).
