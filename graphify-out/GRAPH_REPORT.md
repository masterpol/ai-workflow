# Graph Report - prompt-audit-pitches  (2026-12-11)

## Corpus Check
- 849 files · ~958,532 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 8994 nodes · 18349 edges · 467 communities (325 shown, 142 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 953 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `627a44bd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- mcp.mts
- .project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- Issue: Node's strip-only TypeScript mode rejects constructor parameter properties
- Followups
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- Security Rules
- createPitchArchive
- main
- workflow-metrics-report.mts
- .cursor/agents/i18n-checker.md
- config-migrate.mts
- Codex handoff — start here
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- orca-dispatch.mts
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- .project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md
- graphify.mts
- Testing Rules
- Eval Harness Skill
- .project/knowledge/decisions/archify-renders-the-state-report.md
- mcp-connect.mts
- toon-machine-data
- workspace-report.mts
- Observability Rules
- Performance Rules
- orca-reconcile.mts
- workflow-metrics-state.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- orca-eval-grader.test.mts
- facts-sql.mts
- test-helpers.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- mcp-remove.mts
- index.md
- mcp-install.mts
- mcp-sync.mts
- state-star-map.mts
- mcp.test.mts
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- _followups.md
- orca-eval-grader.mts
- Issue: guard tests can fail for the wrong reason
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- opencode-plugin.test.mts
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- orca-preflight.mts
- Model Routing Strategy
- flow-report.test.mts
- graphify-relations.mts
- metrics-lock.test.mts
- facts-gather.mts
- token-tool.test.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- /sync — Sync Tasks with Notion
- Security Reviewer
- .claude/agents/planner.md
- mcp-json-entry.test.mts
- files
- facts-gather.test.mts
- browser-runtime.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- createTestDeps
- FsDeps
- toon-data.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- README.md
- orca-start-hook.test.mts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- skill-defaults.test.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- project-state.mts
- Refactor & Dead Code Cleaner
- Steps
- Compaction record: bundle-sync-marker-fix
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /setup — Project Setup & Context Generation
- mcp-vendors.mts
- sync
- outcome-record.mts
- orca-run.test.mts
- Harness Integration Guide
- workflow-capture.mts
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- config.test.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- setup-validator.test.mts
- mcp-registry.mts
- orca-ledger.mts
- Phase 4: Ship
- entry.mts
- workflow-doctor.mts
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- Source-review supplement: state-ai-authoring
- .claude/skills/knowledge-health/SKILL.md
- consolidation-migrate.mts
- orca-launch-gate.mts
- pitch-compress.mts
- data-file.mts
- installed-upgrade.test.mts
- loadConfig
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- skill-sync.mts
- Internationalization (i18n) Rules
- workspace-report.test.mts
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- bundle-sync.mts
- skill-vendors.test.mts
- pitch-archive.test.mts
- RuntimeDeps
- Issue: Title
- Pattern: Title
- orca-launch-gate.test.mts
- .claude/agents/cross-pitch-conflict-checker.md
- Pitch Compress
- /impact — Impact Analysis
- shape
- config-migrate.test.mts
- add-skill.mts
- Issue: Title
- Pattern: Title
- Decision: how `/pitch-compress` decides a deletion is safe
- orca-assign.mts
- .claude/agents/eval-regression-projector.md
- reconcile
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- fail
- runDirect
- Compaction record: workflow-usage-metrics
- Source-review supplement: agent-model-sweep
- /sync — Sync Tasks with Notion
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- .claude/skills/critique/SKILL.md
- Build Error Resolver
- AGENTS.md
- Phase 2: Build
- legacy-upgrade.mts
- makeSync
- connected-memory-consolidation
- Decision Title
- Activities (in order)
- /test-strategy — Smart Testing
- Eval Harness
- toon-convert.test.mts
- validate.test.mts
- orca-apply.test.mts
- Plan: 14-graph-reference-limit
- .project/knowledge/patterns/warn-text-must-be-self-consistent-with-the-code-it-ships.md
- .claude/skills/changelog/SKILL.md
- isSupportedVersion
- pitch-archive.mts
- .claude/agents/appetite-auditor.md
- Feature: [Feature Name]
- Build Error Resolver
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Project Kickoff
- Project Kickoff
- changelog.test.mts
- Source-review supplement: instruction-compression
- Pitch Compress
- Pattern: Resolve the real path before matching it against a protected-directory list
- harnesses.md
- OpenCode + Orca Handoff
- Source-review supplement: token-attribution
- Architectural Boundaries
- .claude/agents/knowledge-historian.md
- Compaction record: orca-vendor-dispatch
- .claude/agents/cross-pitch-projector.md
- orca-reconcile.test.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Steps
- Bundle Sync
- add-skill.test.mts
- ADR-NNNN: [Decision Title]
- orca-vendors.md
- AGENTS.md
- workflow
- Phase 5: Cooldown
- Source-review supplement: state-report-redesign
- AI Workflow
- Source-review supplement: toon-machine-data
- Shipped: connected-process-graph
- .cursor/agents/architect.md
- Project state report: retained source detail
- Status
- workflow-contracts.test.mts
- .cursor/agents/planner.md
- Refactor & Dead Code Cleaner
- createPitchCompress
- Source-review supplement: unified-toon-config
- Phase 1: Plan
- AI-Assisted Development Workflow
- entry-import.mts
- Runs
- Pitch: connected-memory-consolidation
- orca-start.mts
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- flow-render.mts
- Instance-managed skills
- Metrics report dimensions: retained source detail
- Architecture Context
- createNodeDeps
- Done Work
- Compaction record: orca-vendor-reconcile
- [2.58.1] - 2026-11-26
- Status
- project/records/shipped/_template.md
- .cursor/agents/code-reviewer.md
- [2.16.0] - 2026-10-08
- Pitch: 15-prompt-audit-decisions
- flow-report.mts
- Plan: connected-memory-consolidation
- Pitch: {slug}
- SETUP — Portable AI Development Workflow
- types.mts
- Pattern: Warn text patches need their own test assertion
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- .claude/agents/eval-runner.md
- skill-sync.test.mts
- Pitch: 14-graph-reference-limit
- opencode.json
- Source-review supplement: fix-instruction-conflicts
- collect
- orca-start.test.mts
- Compaction record: readme-split
- Ledger
- graphify.test.mts
- Shipped: consolidation-schemas
- Ship pitch
- Shipped: installed-sync
- MCP servers: server list and access contract
- [2.16.1] - 2026-10-08
- Shipped: legacy-upgrade
- [2.2.0] - 2026-09-23
- Ship pitch
- Bundle Sync
- Source-review supplement: runner-aware-runtime-boundary-validator
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- Shape
- Rollout readiness: workflow-v3-rollout
- [2.31.2] - 2026-10-18
- Phase 0: Shape
- Shape
- [2.40.0] - 2026-10-21
- [2.21.0] - 2026-10-09
- [2.48.1] - 2026-10-22
- Track ship records: connected-memory-consolidation
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- Review Checklist
- [2.37.0] - 2026-10-20
- [2.23.0] - 2026-10-16
- Collector robustness: retained implementation history
- [2.50.3] - 2026-11-23
- /fix — Bug-Fix Entry
- [2.26.0] - 2026-10-16
- Shape Lite
- [2.55.0] - 2026-11-25
- [2.8.2] - 2026-09-26
- [2.62.0] - 2026-11-28
- [2.31.0] - 2026-10-17
- [2.68.0] - 2026-12-08
- .claude/agents/skeptic.md
- [2.80.0] - 2026-12-10
- Critique
- .project/context/README.md
- Product Context
- [2.22.4] - 2026-10-09
- .claude/skills/cooldown/SKILL.md
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Decision: TOON subset grammar for `ai-workflow.toon`
- [2.30.1] - 2026-10-17
- .claude/skills/pitch-compress/SKILL.md
- [2.32.0] - 2026-10-19
- [2.8.4] - 2026-09-26
- [2.31.5] - 2026-10-18
- [2.36.0] - 2026-10-20
- Critique
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.72.0] - 2026-12-08
- Setup Validator
- .claude/skills/setup-validator/SKILL.md
- Testing
- Version Log & Bundle Sync
- [2.18.0] - 2026-10-08
- launched
- 4. Design recommendations
- [2.47.1] - 2026-10-22
- /fix — Bug-Fix Entry
- [2.59.2] - 2026-11-26
- [2.31.6] - 2026-10-19
- [2.79.1] - 2026-12-10
- orca-diff-admit.test.mts
- [2.13.0] - 2026-10-08
- [2.8.0] - 2026-09-25
- [2.44.0] - 2026-10-22
- [2.43.0] - 2026-10-22
- versioning-and-sync.md
- [2.8.5] - 2026-09-26
- Stack Context
- Audit cycle 2 — connected-memory-consolidation
- [2.20.0] - 2026-10-08
- code
- Changelog
- Log: 14-graph-reference-limit
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [1.0.0] - 2026-09-23
- [1.1.0] - 2026-09-23
- Closing criteria requiring an owner decision
- [2.16.2] - 2026-10-08
- copyDoctorFixture
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- [2.19.0] - 2026-10-08
- [2.64.1] - 2026-11-29
- [2.29.0] - 2026-10-17
- [2.73.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.78.1] - 2026-12-10
- Hill chart: 14-graph-reference-limit
- Lossless projection in replace-style upserts
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- Ship knowledge extraction and incident triage
- Shipped: connected-memory-consolidation
- .project/records/shipped/_template.md
- [2.31.1] - 2026-10-18
- [2.50.1] - 2026-10-23
- [2.11.0] - 2026-10-08
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.18.1] - 2026-10-08
- [2.1.0] - 2026-09-23
- [2.28.0] - 2026-10-16
- [2.45.1] - 2026-10-22
- [2.31.4] - 2026-10-18
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.8.6] - 2026-09-28
- [2.42.0] - 2026-10-22
- [2.54.0] - 2026-11-24
- [2.63.0] - 2026-11-28
- [2.56.0] - 2026-11-25
- [2.58.0] - 2026-11-26
- [2.77.0] - 2026-12-10
- [2.78.0] - 2026-12-10
- [2.59.1] - 2026-11-26
- [2.70.0] - 2026-12-08
- [2.41.0] - 2026-10-22
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.81.0] - 2026-12-11
- [2.9.0] - 2026-10-07
- [2.46.0] - 2026-10-22
- [2.47.0] - 2026-10-22
- [2.10.0] - 2026-10-07
- [2.52.1] - 2026-11-24
- [2.22.5] - 2026-10-09
- [2.60.0] - 2026-11-27
- [2.79.0] - 2026-12-10
- [2.64.0] - 2026-11-28
- [2.31.7] - 2026-10-19
- [2.22.0] - 2026-10-09
- [2.81.1] - 2026-12-11
- [2.38.0] - 2026-10-21
- 14-graph-reference-limit/deviations.md
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.43.1] - 2026-10-22
- [2.35.1] - 2026-10-20
- [2.49.0] - 2026-10-23
- [2.53.0] - 2026-11-24
- [2.59.3] - 2026-11-27
- [2.67.0] - 2026-12-08
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.66.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.71.0] - 2026-12-08
- [2.14.0] - 2026-10-08
- [2.22.2] - 2026-10-09
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.51.0] - 2026-11-23
- [2.57.0] - 2026-11-25
- [2.65.1] - 2026-11-30
- [2.8.3] - 2026-09-26
- [2.22.3] - 2026-10-09
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 139 edges
3. `createTestDeps()` - 127 edges
4. `createNodeDeps()` - 121 edges
5. `Followups` - 110 edges
6. `tempFixture()` - 101 edges
7. `main()` - 84 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts
- `What this project uses` --references--> `knowledge()`  [INFERRED]
  AGENTS.md → ai-framework/scripts/facts-gather.mts
- `1. Parse Search Query` --references--> `knowledge()`  [INFERRED]
  .claude/skills/search/SKILL.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (467 total, 142 thin omitted)

### Community 0 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.05
Nodes (44): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+36 more)

### Community 1 - "mcp.mts"
Cohesion: 0.05
Nodes (71): Manage MCP, ACCESS_HOME_LABELS, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, addVendorFindings(), areUnchanged(), buildCheck() (+63 more)

### Community 2 - ".project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md"
Cohesion: 0.09
Nodes (21): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Fix and rule, Issue: a host added a built-in `/ship`, and the workflow's command of the same name stopped loading, Symptom, Issue: a one-line edit to a shipped template or skill broke eight tests (+13 more)

### Community 3 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.05
Nodes (39): fs(), Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary (+31 more)

### Community 4 - "Issue: Node's strip-only TypeScript mode rejects constructor parameter properties"
Cohesion: 0.11
Nodes (18): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms (+10 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (77): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+69 more)

### Community 6 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.04
Nodes (49): node(), Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary (+41 more)

### Community 7 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.03
Nodes (82): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), Limits and followups (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary (+74 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (+36 more)

### Community 9 - "createPitchArchive"
Cohesion: 0.13
Nodes (30): archive(), codeOf(), createPitchArchive(), archive(), checkSlug(), cli(), isRegularFile(), latestArchiveDir() (+22 more)

### Community 10 - "main"
Cohesion: 0.12
Nodes (58): isBundleSetup(), hasRawHook(), hooksDir(), checkUsedAgainstSnapshot(), readSnapshotFile(), inspectWorkflowEnv(), validateRuntimeImports(), context() (+50 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.07
Nodes (48): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+40 more)

### Community 12 - ".cursor/agents/i18n-checker.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 13 - "config-migrate.mts"
Cohesion: 0.10
Nodes (41): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+33 more)

### Community 14 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (70): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Cost (+62 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (27): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+19 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (27): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+19 more)

### Community 20 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (53): ACCESS_VENDOR, AccessPass, Assignment, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished() (+45 more)

### Community 21 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.03
Nodes (56): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Evidence (+48 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (37): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups (+29 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (74): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+66 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.12
Nodes (31): archifyCommands(), archifyInstalled(), formatTokens(), usd(), RunOptions, Vendor, addCost(), addRow() (+23 more)

### Community 25 - ".project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md"
Cohesion: 0.03
Nodes (70): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route (+62 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (39): DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), FrontmatterValue, GITIGNORE_BLOCK, Graph, GRAPH_FILE, GraphEdge (+31 more)

### Community 27 - "Testing Rules"
Cohesion: 0.18
Nodes (11): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features, Testing Rules (+3 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.05
Nodes (39): eval-harness, 1. Code-Based Grader, 1. Define (Before Coding), 2. Implement, 2. Model-Based Grader, 3. Evaluate, 3. Human Grader, 4. Report (+31 more)

### Community 29 - ".project/knowledge/decisions/archify-renders-the-state-report.md"
Cohesion: 0.05
Nodes (33): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+25 more)

### Community 30 - "mcp-connect.mts"
Cohesion: 0.09
Nodes (31): ACCESS_PATH, AccessResult, AccessWrite, CLAUDE_PROBE_WARNING, collectStrings(), connectExitCode(), connectMain(), ConnectOutcome (+23 more)

### Community 31 - "toon-machine-data"
Cohesion: 0.13
Nodes (13): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar (+5 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.13
Nodes (28): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+20 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (22): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+14 more)

### Community 35 - "orca-reconcile.mts"
Cohesion: 0.11
Nodes (26): WorktreeRef, buildWorkerEnv(), ATTEMPT_PREFIX, pathAuthorized(), validAuthorizedPaths(), AttemptResult, AttemptState, CHECK_DEFINITIONS (+18 more)

### Community 36 - "workflow-metrics-state.test.mts"
Cohesion: 0.07
Nodes (38): captureFixture(), raw(), state(), usageState(), blankState(), migrateV1Text(), name(), now() (+30 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (91): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+83 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (31): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+23 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.07
Nodes (29): DispatchOptions, DispatchOutcome, dispatchScope(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport, GraderLibraries (+21 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "test-helpers.mts"
Cohesion: 0.05
Nodes (37): withNet(), copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE (+29 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.19
Nodes (22): appendLedgerRow(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+14 more)

### Community 46 - "mcp-remove.mts"
Cohesion: 0.10
Nodes (35): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+27 more)

### Community 47 - "index.md"
Cohesion: 0.03
Nodes (117): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Consequences, Decision (+109 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (55): How to improve this flow, buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable() (+47 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (94): applyInstall(), McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode, applyRemovals() (+86 more)

### Community 50 - "state-star-map.mts"
Cohesion: 0.07
Nodes (57): ARCHIFY_BIN, ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState (+49 more)

### Community 51 - "mcp.test.mts"
Cohesion: 0.05
Nodes (34): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), setup() (+26 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (39): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+31 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (46): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+38 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (66): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+58 more)

### Community 56 - "_followups.md"
Cohesion: 0.03
Nodes (60): shape-lite, State, Reports, Structure, Consequences, Decision: how Orca starts automatically on workflow phases, Consequences, Decision (+52 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (68): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+60 more)

### Community 58 - "Issue: guard tests can fail for the wrong reason"
Cohesion: 0.07
Nodes (27): Issue: a missing tracked file is not an undeleted deletion, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: editing a canonical file alone breaks the byte-identity mirror check, Prevention (+19 more)

### Community 59 - "spawnSync"
Cohesion: 0.08
Nodes (38): ADD_SKILL, assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git(), installSkill() (+30 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "opencode-plugin.test.mts"
Cohesion: 0.12
Nodes (12): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, V1Plugin (+4 more)

### Community 63 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.04
Nodes (54): Add Skill, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context (+46 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.16
Nodes (18): frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource, inspectSource() (+10 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (36): Probe child process policy, fake(), refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context (+28 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.20
Nodes (10): Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy, Phase-to-Model Mapping (new pipeline), Portable Provider Defaults, Recommended-tier banners (advisory) (+2 more)

### Community 69 - "flow-report.test.mts"
Cohesion: 0.13
Nodes (19): apply(), FsOverrides, full(), generations(), group(), NAMES, outsideDir(), ownsAll() (+11 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "metrics-lock.test.mts"
Cohesion: 0.10
Nodes (28): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+20 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.09
Nodes (26): Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES, Answer (+18 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.07
Nodes (30): LedgerSpan, CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, MESSAGES, OTHER_MODEL, archifyBin, base (+22 more)

### Community 74 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (68): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Consequences, Context (+60 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - ".claude/agents/planner.md"
Cohesion: 0.14
Nodes (11): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+3 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.08
Nodes (46): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+38 more)

### Community 79 - "files"
Cohesion: 0.12
Nodes (16): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+8 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "browser-runtime.test.mts"
Cohesion: 0.11
Nodes (24): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+16 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.07
Nodes (50): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+42 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.07
Nodes (42): Model configuration, engineRange, bump(), Comparator, compareVersions(), desugar(), holds(), isDigit() (+34 more)

### Community 85 - "createFactsGather"
Cohesion: 0.18
Nodes (25): Knowledge Graph, Facts contract (`schemaVersion: 1`), createFactsGather(), buildPages(), clean(), cli(), explainer(), gather() (+17 more)

### Community 86 - "createTestDeps"
Cohesion: 0.02
Nodes (113): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+105 more)

### Community 87 - "FsDeps"
Cohesion: 0.04
Nodes (53): BODY, Call, Entry, fakeHost(), FAKES, HARMLESS, pkg(), project() (+45 more)

### Community 88 - "toon-data.mts"
Cohesion: 0.14
Nodes (25): DATA_GRAMMAR_VERSION, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject(), EncodeOutcome, FORBIDDEN_DATA_KEYS (+17 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, defaultDeps(), digest(), fromBase64(), Journal (+27 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.12
Nodes (35): parseUntrusted(), runWorkflow(), MAX_SOURCE_BYTES, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry (+27 more)

### Community 92 - "README.md"
Cohesion: 0.15
Nodes (12): Set up, ccusage report, Token Consumption, Upgrading from the old collector, Checking a project without running its code, What you get, Bundle-only checks, Project-owned model routing (+4 more)

### Community 93 - "orca-start-hook.test.mts"
Cohesion: 0.11
Nodes (19): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+11 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.09
Nodes (35): urlPath(), bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks() (+27 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (16): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate (+8 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.test.mts"
Cohesion: 0.05
Nodes (45): CATALOG, CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport (+37 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (51): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultOrca(), engineValidators, expectBoolean(), expectInteger(), expectString() (+43 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (41): accountFiles(), bodyHashOf(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount (+33 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.17
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 103 - "project-state.mts"
Cohesion: 0.08
Nodes (47): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+39 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.08
Nodes (24): Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+16 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.11
Nodes (44): defaultDeps(), dispatchWithRetries(), finishCoordinatorAttempt(), needsOutcome(), validServerIds(), report(), bad(), checkCatalog() (+36 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (78): advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry, ConfigOutcome (+70 more)

### Community 112 - "sync"
Cohesion: 0.10
Nodes (25): Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install`, Ownership ledger: `.project/mcp/managed.json`, `sync`: preview of adopt and remove, Dispatch core (opt-in, library only), find(), missing() (+17 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (47): scanRecords(), DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, dropHubTargets() (+39 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.06
Nodes (33): bytes(), tree(), Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture (+25 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, Orca coordinator startup (+3 more)

### Community 116 - "workflow-capture.mts"
Cohesion: 0.05
Nodes (63): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+55 more)

### Community 117 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.04
Nodes (66): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences (+58 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.15
Nodes (14): Built, convertV2(), ConfigModel, Why, Follow-ups and historical limits, Historical contradictions, Audit and review chronology, Delivered behavior (+6 more)

### Community 121 - "config.test.mts"
Cohesion: 0.09
Nodes (18): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+10 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "setup-validator.test.mts"
Cohesion: 0.08
Nodes (21): Fake, ok(), World, Call, ProbeCall, Fake, SpawnOptions, BUNDLE_ROOT (+13 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (60): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+52 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (60): settleWithoutEvidence(), authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger() (+52 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "entry.mts"
Cohesion: 0.06
Nodes (54): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+46 more)

### Community 130 - "workflow-doctor.mts"
Cohesion: 0.09
Nodes (26): Bundle Sync, Workflow Doctor, CONSOLIDATION_COMMAND, MAX_TEMPLATE_BYTES, absentWithLegacy(), buildList(), runConnect(), expectedVendors() (+18 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.09
Nodes (37): addedLines(), addedSecrets(), asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource (+29 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.14
Nodes (14): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+6 more)

### Community 136 - ".claude/skills/knowledge-health/SKILL.md"
Cohesion: 0.11
Nodes (15): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+7 more)

### Community 137 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (45): Change, ensureDirectory(), errorCode(), inspect(), main(), MAX_MIGRATION_FILES, migrate(), MigrationResult (+37 more)

### Community 138 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (25): BriefResult, CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json, LaunchDecision, launcherAcceptable() (+17 more)

### Community 139 - "pitch-compress.mts"
Cohesion: 0.10
Nodes (25): AcceptedGap, buildLedger(), CliOptions, commitLedger(), CommitOptions, CommitResult, cli(), parseJson() (+17 more)

### Community 140 - "data-file.mts"
Cohesion: 0.12
Nodes (31): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+23 more)

### Community 141 - "installed-upgrade.test.mts"
Cohesion: 0.15
Nodes (21): `connect`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>`, SYNCED_DIRS, baseline(), command(), deps, durableHashes() (+13 more)

### Community 142 - "loadConfig"
Cohesion: 0.17
Nodes (20): inspectExisting(), unsupportedVersion(), errorCode(), inspectConfig(), inspectPath(), isSameVersion(), loadConfig(), lstatOrNull() (+12 more)

### Community 143 - "hooks"
Cohesion: 0.15
Nodes (12): _comment, hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart (+4 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.05
Nodes (50): OpenCode agent id, request ids and releasing workers, Existing, Prior, Pinned, PinnedDirectory, boundedInteger(), cli(), Coordinator (+42 more)

### Community 145 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 146 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 147 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 148 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 149 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.12
Nodes (16): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, Issue: a lock that answers "busy" at once turns brief contention into a failure (+8 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.15
Nodes (21): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+13 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "skill-sync.mts"
Cohesion: 0.13
Nodes (18): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+10 more)

### Community 155 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 156 - "workspace-report.test.mts"
Cohesion: 0.16
Nodes (15): base, capture(), git(), gitEnv, gitOk(), localReport(), lstatSync(), marker() (+7 more)

### Community 157 - "migrate.mts"
Cohesion: 0.30
Nodes (14): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+6 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (41): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+33 more)

### Community 160 - "bundle-sync.mts"
Cohesion: 0.10
Nodes (25): argValue(), BaseLookup, classify(), colors, commandFailure(), Digest, Flagged, FLAGGED_FILES (+17 more)

### Community 161 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (40): projectIgnoreRules(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+32 more)

### Community 162 - "pitch-archive.test.mts"
Cohesion: 0.29
Nodes (13): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read() (+5 more)

### Community 163 - "RuntimeDeps"
Cohesion: 0.06
Nodes (49): Harness, AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, ensureParents() (+41 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "Pitch Compress"
Cohesion: 0.18
Nodes (11): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+3 more)

### Community 169 - "/impact — Impact Analysis"
Cohesion: 0.13
Nodes (14): 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 170 - "shape"
Cohesion: 0.10
Nodes (20): Codex Orca coordination, Choose the script runtime, Configuration, Orca mode (multi-agent), Beyond the core pipeline, The pipeline, OpenCode, shape() (+12 more)

### Community 171 - "config-migrate.test.mts"
Cohesion: 0.11
Nodes (11): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+3 more)

### Community 172 - "add-skill.mts"
Cohesion: 0.11
Nodes (24): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+16 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.03
Nodes (66): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+58 more)

### Community 176 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "reconcile"
Cohesion: 0.23
Nodes (5): checkCollisions(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.15
Nodes (19): CI_DIR, CI_LIMITS, CiFacts, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow() (+11 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 183 - "fail"
Cohesion: 0.28
Nodes (9): DataError, fail(), parseCells(), parseScalar(), Reader, readHeader(), readKey(), readQuoted() (+1 more)

### Community 184 - "runDirect"
Cohesion: 0.17
Nodes (17): evaluateLaunch(), isWorkerContext(), runDirect(), Decision, The Pattern, orca-auto-start-all-phases leftovers (audit cycles 1-2, 2026-10-08), Build log facts, Deviations (+9 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 187 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode), Subagents (+4 more)

### Community 194 - "Phase 2: Build"
Cohesion: 0.11
Nodes (18): markUnknownLiveness(), Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Optional Orca coordination (+10 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.09
Nodes (52): legacyInventory(), projectNames(), readProjectBytes(), readProjectText(), legacyEntries(), deriveOutcomeRefs(), checkEntry(), destinationPath() (+44 more)

### Community 196 - "makeSync"
Cohesion: 0.19
Nodes (29): codeOf(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths(), compareDir(), compareFlagged() (+21 more)

### Community 197 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.22
Nodes (9): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+1 more)

### Community 200 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 201 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 202 - "toon-convert.test.mts"
Cohesion: 0.17
Nodes (12): Conversion, formatMeasure(), main(), measure, deps, project(), REAL, REPO (+4 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (13): createValidator(), lex(), scan(), suggestions, base, check(), evasions, fixture() (+5 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "Plan: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: 14-graph-reference-limit, Risks (inherited from pitch rabbit holes), S1 — Count only kept references, S2 — Show the count and the real reason, S3 — Version entry

### Community 206 - ".project/knowledge/patterns/warn-text-must-be-self-consistent-with-the-code-it-ships.md"
Cohesion: 0.12
Nodes (14): Examples in Codebase, Pattern: Mandatory config files emit one top-level failure, not N per-consumer failures, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use, Examples in Codebase (+6 more)

### Community 207 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 208 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 209 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (27): LedgerFileV2, LedgerSectionV2, ArchiveOptions, ArchiveResult, CliOptions, CompactionContext, defaultDeps(), Ledger (+19 more)

### Community 210 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 211 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 212 - "Build Error Resolver"
Cohesion: 0.18
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 213 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.40
Nodes (5): Exit criteria per scope (machine-checkable, ≥1 per scope), S0 — Enable Orca policy, S1 — Snapshot: structure + base/project skills, S2 — Multipage render + staged atomic write, S3 — Docs, skill mirrors, changelog

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 216 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 217 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 218 - "Pitch Compress"
Cohesion: 0.15
Nodes (13): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+5 more)

### Community 219 - "Pattern: Resolve the real path before matching it against a protected-directory list"
Cohesion: 0.05
Nodes (35): Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically, Consequences, Decision: how the default-skills machinery attributes, guards, and reports readiness (+27 more)

### Community 220 - "harnesses.md"
Cohesion: 0.25
Nodes (4): MCP servers: which vendor can reach what, One source, every vendor, agent-model-sweep, vendor-model-toon

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.18
Nodes (11): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+3 more)

### Community 222 - "Source-review supplement: token-attribution"
Cohesion: 0.20
Nodes (10): Build notes, Deviations, Historical contradictions, Open followups, Plan and gate decisions, Rabbit holes and risks, Rollout, Scope and design (+2 more)

### Community 223 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 224 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 225 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "orca-reconcile.test.mts"
Cohesion: 0.08
Nodes (21): Bounds and failures, Event contract, Hook-to-event mapping, Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+13 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (17): consolidation(), partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+9 more)

### Community 229 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+5 more)

### Community 230 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 231 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

### Community 232 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 233 - "orca-vendors.md"
Cohesion: 0.02
Nodes (89): Audit, checkpoint, fix, impact, resume, setup, Ship pitch, switch (+81 more)

### Community 234 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 235 - "workflow"
Cohesion: 0.08
Nodes (28): Dependency star map (Track B), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify, Related, Run it (+20 more)

### Community 236 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 237 - "Source-review supplement: state-report-redesign"
Cohesion: 0.29
Nodes (7): Contract and docs, Historical contradictions, Limits and open items, Source-review supplement: state-report-redesign, Standing constraints, Verification history, What shipped

### Community 238 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

### Community 239 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 240 - "Shipped: connected-process-graph"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: connected-process-graph, Verification and its limits

### Community 241 - ".cursor/agents/architect.md"
Cohesion: 0.22
Nodes (8): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Decision Records (ADRs), Architecture Review Process, Sources, Your Role

### Community 242 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 243 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (31 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 244 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 245 - ".cursor/agents/planner.md"
Cohesion: 0.17
Nodes (11): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+3 more)

### Community 246 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 247 - "createPitchCompress"
Cohesion: 0.09
Nodes (49): assertPlainPath(), checkDestination(), classify(), codeOf(), CompactionContext, createPitchCompress(), archivedEvidence(), assertPlainPath() (+41 more)

### Community 248 - "Source-review supplement: unified-toon-config"
Cohesion: 0.11
Nodes (23): ConfigMigration, registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), tempPath(), wxRename(), Change, EntryMigration (+15 more)

### Community 249 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (41): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Blast-radius analysis, 7. Initialize hill chart (+33 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "entry-import.mts"
Cohesion: 0.24
Nodes (9): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), Symptom (+1 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-start.mts"
Cohesion: 0.10
Nodes (31): Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass() (+23 more)

### Community 255 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.28
Nodes (8): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit

### Community 256 - "flow-render.mts"
Cohesion: 0.10
Nodes (36): emptyCallout(), inert, inertProse(), TokenCell, Cellish, checked(), count(), explainer() (+28 more)

### Community 257 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "Architecture Context"
Cohesion: 0.29
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 260 - "createNodeDeps"
Cohesion: 0.06
Nodes (41): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+33 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (32): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+24 more)

### Community 262 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.13
Nodes (13): Historical assurance and limitations, Review and commit provenance, Scope and build decisions, Source-review supplement: orca-vendor-reconcile, Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 264 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 266 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 268 - "Pitch: 15-prompt-audit-decisions"
Cohesion: 0.20
Nodes (9): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 15-prompt-audit-decisions, Problem, Rabbit holes, Solution sketch, Track A (+1 more)

### Community 269 - "flow-report.mts"
Cohesion: 0.08
Nodes (48): REASONS, Format, ownsFormat(), renderFormats(), applyReport(), Chain, Collected, collectSources() (+40 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.15
Nodes (13): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+5 more)

### Community 271 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (18): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+10 more)

### Community 273 - "types.mts"
Cohesion: 0.06
Nodes (30): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+22 more)

### Community 274 - "Pattern: Warn text patches need their own test assertion"
Cohesion: 0.25
Nodes (8): Examples in Codebase, Pattern: Warn text patches need their own test assertion, Related Patterns, Summary, The Pattern, What happened, When NOT to Use, When to Use

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 277 - "Parked: 11c-state-request-chain (Track C of 11-state-multi-page)"
Cohesion: 0.29
Nodes (6): Parked: 11c-state-request-chain (Track C of 11-state-multi-page), Problem (still open), Re-shape idea (start here), Reusable from the parked build, Revive when, Why it was parked

### Community 278 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 279 - "skill-sync.test.mts"
Cohesion: 0.22
Nodes (10): options(), captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier(), sourceRepo() (+2 more)

### Community 280 - "Pitch: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 14-graph-reference-limit, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 281 - "opencode.json"
Cohesion: 0.14
Nodes (12): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, agent (+4 more)

### Community 282 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.25
Nodes (8): Findings and owners, Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 283 - "collect"
Cohesion: 0.29
Nodes (7): CLI, grader and live-smoke status, collect(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), Audit cycle 2, Critique findings (auto-populated by /critique for big-batch + AI scopes), Rabbit holes, Risks (inherited from pitch rabbit holes)

### Community 284 - "orca-start.test.mts"
Cohesion: 0.10
Nodes (21): RunOptions, capabilityMutant(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+13 more)

### Community 285 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 287 - "graphify.test.mts"
Cohesion: 0.08
Nodes (28): buildGraph(), extractTitle(), extractWikiLinks(), parseFrontmatter(), RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree() (+20 more)

### Community 288 - "Shipped: consolidation-schemas"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: consolidation-schemas, Verification and its limits

### Community 289 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 290 - "Shipped: installed-sync"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: installed-sync, Verification and its limits

### Community 291 - "MCP servers: server list and access contract"
Cohesion: 0.09
Nodes (30): claude(), Access data: `.project/mcp/access.json`, `check`: probes, Fix table, `list --json`, MCP servers: server list and access contract, Names only, Reading rules (+22 more)

### Community 293 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 295 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 296 - "Bundle Sync"
Cohesion: 0.25
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 297 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "Phase 0: Shape"
Cohesion: 0.29
Nodes (7): Confirmation gate, Lite variant, Output, Phase 0: Shape, Purpose, Transition, Trigger

### Community 308 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 312 - "Track ship records: connected-memory-consolidation"
Cohesion: 0.29
Nodes (7): Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2d.approved.toon), P1 connected-process-graph, P2a consolidation-schemas, P2d installed-sync, Track ship records: connected-memory-consolidation

### Community 315 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 320 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 322 - "Shape Lite"
Cohesion: 0.14
Nodes (12): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use, Arguments, Guardrails (+4 more)

### Community 328 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 330 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 332 - "Product Context"
Cohesion: 0.33
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 334 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 338 - "Decision: TOON subset grammar for `ai-workflow.toon`"
Cohesion: 0.33
Nodes (6): Decision: TOON subset grammar for `ai-workflow.toon`, Line/column contract, Migration rule, Rejection modes, Spec version, Subset grammar

### Community 345 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 349 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 350 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 351 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 352 - "Version Log & Bundle Sync"
Cohesion: 0.40
Nodes (5): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync

### Community 354 - "launched"
Cohesion: 0.40
Nodes (5): launched(), From orca-bounded-control-receipts (2026-11-23), From package-less-ship-verification (audit, 2026-11-25), From review-bench-hardening (build, 2026-11-26), From the 2.65.0 worktree and test fix (2026-11-30)

### Community 355 - "4. Design recommendations"
Cohesion: 0.15
Nodes (12): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4), 4.6 Graph and /state (capability 5) (+4 more)

### Community 358 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 362 - "orca-diff-admit.test.mts"
Cohesion: 0.08
Nodes (21): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), rejected() (+13 more)

### Community 367 - "versioning-and-sync.md"
Cohesion: 0.17
Nodes (9): Design notes, Managed-write safety and interrupted compaction, Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons (+1 more)

### Community 369 - "Stack Context"
Cohesion: 0.40
Nodes (5): Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 370 - "Audit cycle 2 — connected-memory-consolidation"
Cohesion: 0.50
Nodes (4): audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, Must-fix, Should-fix (all fixed, each with a test)

### Community 372 - "code"
Cohesion: 0.13
Nodes (16): code(), `migrate` from the legacy registry, Server list: `integrations.mcp` in `ai-workflow.toon`, docs(), P2a-S4 — Outcome-record template + lint, 4.3 Destinations and single ownership (capability 2), Audit triage, Build history (+8 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (33): [1.1.1] - 2026-09-23, [1.2.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.0.0] - 2026-09-23, [2.11.1] - 2026-10-08, [2.12.0] - 2026-10-08, [2.15.1] - 2026-10-08, [2.17.0] - 2026-10-08 (+25 more)

### Community 379 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 382 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.04
Nodes (50): Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Fix, How to avoid, Issue: bumping `ai-workflow.toon` to schemaVersion 3 left `config-migrate` writing 2 and 98 tests red at HEAD, Summary (+42 more)

### Community 390 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 393 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 394 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4124 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4119 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4578 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **142 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `Followups`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `createPitchArchive`, `workflow-metrics-report.mts`, `config-migrate.mts`, `Codex handoff — start here`, `token-tool.mts`, `orca-dispatch.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `mcp-connect.mts`, `workspace-report.mts`, `orca-reconcile.mts`, `workflow-metrics-state.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `orca-eval-grader.test.mts`, `test-helpers.mts`, `session-ledger.mts`, `mcp-remove.mts`, `mcp-install.mts`, `mcp-sync.mts`, `state-star-map.mts`, `mcp.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `spawnSync`, `skill-source.mts`, `orca-preflight.mts`, `flow-report.test.mts`, `graphify-relations.mts`, `metrics-lock.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `browser-runtime.test.mts`, `orca-dispatch.test.mts`, `createTestDeps`, `FsDeps`, `skill-registry.mts`, `setup-validator.mts`, `orca-start-hook.test.mts`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `project-state.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-run.test.mts`, `workflow-capture.mts`, `config.test.mts`, `setup-validator.test.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `entry.mts`, `workflow-doctor.mts`, `pre-ship-verify.mts`, `Source-review supplement: state-ai-authoring`, `consolidation-migrate.mts`, `orca-launch-gate.mts`, `pitch-compress.mts`, `data-file.mts`, `orca-policy.mts`, `facts-project.test.mts`, `skill-sync.mts`, `workspace-report.test.mts`, `migrate.mts`, `facts-project.mts`, `bundle-sync.mts`, `skill-vendors.test.mts`, `orca-launch-gate.test.mts`, `config-migrate.test.mts`, `add-skill.mts`, `legacy-upgrade.mts`, `toon-convert.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `pitch-archive.mts`, `changelog.test.mts`, `Pattern: Resolve the real path before matching it against a protected-directory list`, `orca-reconcile.test.mts`, `add-skill.test.mts`, `createPitchCompress`, `entry-import.mts`, `orca-start.mts`, `createNodeDeps`, `flow-report.mts`, `types.mts`, `skill-sync.test.mts`, `orca-start.test.mts`, `graphify.test.mts`, `MCP servers: server list and access contract`, `orca-diff-admit.test.mts`, `.project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4124 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md` be split into smaller, more focused modules?**
  _Cohesion score 0.04591836734693878 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `_followups.md`, `[2.58.1] - 2026-11-26`, `[2.16.0] - 2026-10-08`, `[2.24.0] - 2026-10-16`, `[2.16.1] - 2026-10-08`, `[2.2.0] - 2026-09-23`, `[2.35.0] - 2026-10-20`, `[2.31.2] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.21.0] - 2026-10-09`, `[2.48.1] - 2026-10-22`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.23.0] - 2026-10-16`, `[2.50.3] - 2026-11-23`, `[2.26.0] - 2026-10-16`, `[2.55.0] - 2026-11-25`, `[2.8.2] - 2026-09-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.68.0] - 2026-12-08`, `[2.80.0] - 2026-12-10`, `[2.22.4] - 2026-10-09`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[2.36.0] - 2026-10-20`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.72.0] - 2026-12-08`, `[2.18.0] - 2026-10-08`, `[2.47.1] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.31.6] - 2026-10-19`, `[2.79.1] - 2026-12-10`, `[2.13.0] - 2026-10-08`, `[2.8.0] - 2026-09-25`, `[2.44.0] - 2026-10-22`, `[2.43.0] - 2026-10-22`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[1.0.0] - 2026-09-23`, `[1.1.0] - 2026-09-23`, `[2.16.2] - 2026-10-08`, `[2.19.0] - 2026-10-08`, `[2.64.1] - 2026-11-29`, `[2.29.0] - 2026-10-17`, `[2.73.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.78.1] - 2026-12-10`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.31.1] - 2026-10-18`, `[2.50.1] - 2026-10-23`, `[2.11.0] - 2026-10-08`, `[2.3.0] - 2026-09-24`, `[2.18.1] - 2026-10-08`, `[2.1.0] - 2026-09-23`, `[2.28.0] - 2026-10-16`, `[2.45.1] - 2026-10-22`, `[2.31.4] - 2026-10-18`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.42.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.63.0] - 2026-11-28`, `[2.56.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.59.1] - 2026-11-26`, `[2.70.0] - 2026-12-08`, `[2.41.0] - 2026-10-22`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.81.0] - 2026-12-11`, `[2.9.0] - 2026-10-07`, `[2.46.0] - 2026-10-22`, `[2.47.0] - 2026-10-22`, `[2.10.0] - 2026-10-07`, `[2.52.1] - 2026-11-24`, `[2.22.5] - 2026-10-09`, `[2.60.0] - 2026-11-27`, `[2.79.0] - 2026-12-10`, `[2.64.0] - 2026-11-28`, `[2.31.7] - 2026-10-19`, `[2.22.0] - 2026-10-09`, `[2.81.1] - 2026-12-11`, `[2.38.0] - 2026-10-21`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.43.1] - 2026-10-22`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.66.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.71.0] - 2026-12-08`, `[2.14.0] - 2026-10-08`, `[2.22.2] - 2026-10-09`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.51.0] - 2026-11-23`, `[2.57.0] - 2026-11-25`, `[2.65.1] - 2026-11-30`, `[2.8.3] - 2026-09-26`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.04666666666666667 - nodes in this community are weakly interconnected._