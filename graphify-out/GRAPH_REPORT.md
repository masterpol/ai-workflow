# Graph Report - prompt-audit-pitches  (2026-12-11)

## Corpus Check
- 847 files · ~957,585 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 8985 nodes · 18338 edges · 466 communities (329 shown, 137 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 953 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f799d73`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- mcp.mts
- .project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- .project/knowledge/decisions/opencode-agent-id-comes-from-the-installed-agent-list.md
- Followups
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- stack.md
- config-migrate.mts
- Codex handoff — start here
- Review Checklist
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- Source-review supplement: path-safety-hardening
- .project/knowledge/patterns/a-golden-dataset-case-counts-only-when-a-named-test-passes.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- graphify.mts
- FsDeps
- Eval Harness Skill
- index.md
- review-bench.test.mts
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- workspace-report.mts
- Observability Rules
- Performance Rules
- validUsage
- workflow-metrics-state.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-reconcile.test.mts
- orca-contract.mts
- orca-eval-grader.test.mts
- facts-sql.mts
- node.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- mcp-remove.mts
- .project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md
- mcp-install.mts
- mcp-sync.mts
- state-star-map.mts
- createTestDeps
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
- Entity: Graphify (knowledge-graph front end)
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- add-skill.test.mts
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
- .claude/skills/add-skill/SKILL.md
- facts-gather.test.mts
- Issue: a leftover OpenCode service stalls the workflow doctor
- orca-dispatch.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- test-helpers.mts
- setup-validator.test.mts
- toon-data.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- README.md
- archify-draft.mts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- skill-defaults.mts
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
- MCP servers: server list and access contract
- outcome-record.mts
- orca-run.test.mts
- Harness Integration Guide
- Source-review supplement: workflow-usage-capture
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- config.test.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- orca-policy.test.mts
- mcp-registry.mts
- orca-ledger.mts
- Phase 4: Ship
- types.mts
- workflow-doctor.mts
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- Source-review supplement: state-ai-authoring
- Steps
- consolidation-migrate.mts
- graphify-refs.mts
- post-edit-check.mts
- data-file.mts
- facts-sql.test.mts
- claudeActivity
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- .claude/agents/ux-reviewer.md
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- Compaction record: state-quoted-fonts
- Internationalization (i18n) Rules
- Compaction record: fix-workflow-runner-env
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- bundle-sync.mts
- skill-vendors.mts
- pitch-archive.test.mts
- RuntimeDeps
- Issue: Title
- Pattern: Title
- orca-launch-gate.test.mts
- .claude/agents/cross-pitch-conflict-checker.md
- Pitch Compress
- /impact — Impact Analysis
- plan
- config-migrate.test.mts
- skill-sync.mts
- Issue: Title
- Pattern: Title
- Decision: how `/pitch-compress` decides a deletion is safe
- docs-links.mts
- .claude/agents/eval-regression-projector.md
- ownedPaths
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- skill-compress-guard.test.mts
- .claude/skills/workflow-doctor/SKILL.md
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
- Nielsen's 10 Usability Heuristics for Evaluation
- validate.test.mts
- orca-apply.test.mts
- workflowEdges
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- .claude/skills/changelog/SKILL.md
- isSupportedVersion
- PitchArchiveApi
- .claude/agents/appetite-auditor.md
- Feature: [Feature Name]
- .claude/agents/security-reviewer.md
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Project Kickoff
- Project Kickoff
- changelog.test.mts
- Source-review supplement: instruction-compression
- Pitch Compress
- Portable skill defaults: retained design and verification
- parseRange
- OpenCode + Orca Handoff
- Source-review supplement: token-attribution
- Architectural Boundaries
- .claude/agents/knowledge-historian.md
- Compaction record: orca-vendor-dispatch
- .claude/agents/cross-pitch-projector.md
- Event contract
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- .claude/skills/knowledge-health/SKILL.md
- Bundle Sync
- project-state.test.mts
- .claude/skills/project-kickoff/SKILL.md
- orca-vendors.md
- AGENTS.md
- State report
- Phase 5: Cooldown
- Source-review supplement: state-report-redesign
- Source-review supplement: test-execution-performance
- Source-review supplement: toon-machine-data
- Shipped: connected-process-graph
- .cursor/agents/architect.md
- Project state report: retained source detail
- .project/status.md
- workflow-contracts.test.mts
- Security Checklist (used by `security-reviewer` in `/audit`)
- workflow-capture.mts
- pitch-compress.mts
- loadConfig
- Phase 1: Plan
- AI-Assisted Development Workflow
- Plan
- Runs
- Pitch: connected-memory-consolidation
- runDirect
- orca-evidence.test.mts
- flow-render.mts
- Instance-managed skills
- Metrics report dimensions: retained source detail
- Architecture Context
- createNodeDeps
- Done Work
- Compaction record: orca-vendor-reconcile
- [2.58.1] - 2026-11-26
- .claude/skills/setup/SKILL.md
- project/records/shipped/_template.md
- .cursor/agents/code-reviewer.md
- [2.16.0] - 2026-10-08
- Pitch: 15-prompt-audit-decisions
- flow-report.mts
- Plan: connected-memory-consolidation
- capture
- SETUP — Portable AI Development Workflow
- stuck-uphill-detector.mts
- workflow-capture.ts
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- .claude/agents/eval-runner.md
- skill-sync.test.mts
- Pitch: 14-graph-reference-limit
- opencode.json
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- Compaction record: orca-vendor-reconcile-integration
- orca-start.test.mts
- AI Workflow
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- standalone
- Shipped: consolidation-schemas
- .claude/agents/test-coverage-checker.md
- Shipped: installed-sync
- Optional Orca vendor policy
- [2.16.1] - 2026-10-08
- Shipped: legacy-upgrade
- [2.2.0] - 2026-09-23
- Codex Orca coordinator parity: retained source evidence
- consolidation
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
- .claude/agents/code-reviewer.md
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- Review Checklist
- [2.37.0] - 2026-10-20
- [2.23.0] - 2026-10-16
- Collector robustness: retained implementation history
- [2.50.3] - 2026-11-23
- Review Checklist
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
- Pitch compaction: retained delivery and safety history
- [2.22.4] - 2026-10-09
- .claude/skills/cooldown/SKILL.md
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Portable skill installation: retained source history
- [2.30.1] - 2026-10-17
- Shape Lite
- [2.32.0] - 2026-10-19
- [2.8.4] - 2026-09-26
- [2.31.5] - 2026-10-18
- [2.36.0] - 2026-10-20
- Critique
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.72.0] - 2026-12-08
- [2.15.1] - 2026-10-08
- .claude/skills/setup-validator/SKILL.md
- Source-review supplement: workflow-usage-metrics
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- Source-review supplement: fix-orca-dispatch-resume-gate
- knowledge
- [2.47.1] - 2026-10-22
- [2.48.0] - 2026-10-22
- [2.59.2] - 2026-11-26
- [2.31.6] - 2026-10-19
- [2.79.1] - 2026-12-10
- Live runs: state-ai-authoring
- [2.13.0] - 2026-10-08
- [2.8.0] - 2026-09-25
- [2.44.0] - 2026-10-22
- [2.43.0] - 2026-10-22
- Source-review supplement: ts-runtime-injection
- [2.8.5] - 2026-09-26
- Source-review supplement: orca-vendor-orchestration
- Audit cycle 1 — connected-memory-consolidation (P1 and P2a)
- [2.20.0] - 2026-10-08
- Source-review supplement: state-fragment-sanitizer
- Changelog
- [2.50.2] - 2026-11-23
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- Rule: workflow-only data that agents load starts as TOON
- .claude/skills/resume/SKILL.md
- Closing criteria requiring an owner decision
- 1. Error Boundaries
- orca-preflight.test.mts
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- 4. Logging Conventions
- [2.64.1] - 2026-11-29
- 5. Error Recovery Patterns
- [2.73.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.78.1] - 2026-12-10
- Hill chart: 14-graph-reference-limit
- .claude/agents/architect.md
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- Ship knowledge extraction and incident triage
- Shipped: connected-memory-consolidation
- .project/records/shipped/_template.md
- [1.2.1] - 2026-09-23
- [2.50.1] - 2026-10-23
- [2.11.0] - 2026-10-08
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.18.1] - 2026-10-08
- [2.1.0] - 2026-09-23
- [2.28.0] - 2026-10-16
- [2.45.1] - 2026-10-22
- [2.30.0] - 2026-10-17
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
- [2.12.0] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.81.0] - 2026-12-11
- [2.9.0] - 2026-10-07
- [2.22.1] - 2026-10-09
- [2.10.0] - 2026-10-07
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- [2.31.7] - 2026-10-19
- [2.22.0] - 2026-10-09
- [2.38.0] - 2026-10-21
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
- [2.17.0] - 2026-10-08
- [2.22.2] - 2026-10-09
- [2.50.0] - 2026-10-23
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
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 138 edges
3. `createTestDeps()` - 127 edges
4. `createNodeDeps()` - 121 edges
5. `Followups` - 110 edges
6. `tempFixture()` - 101 edges
7. `main()` - 84 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Design decisions` --references--> `code()`  [INFERRED]
  .project/records/legacy-upgrades/state-fragment-sanitizer.md → ai-framework/hooks/scripts/session-ledger.mts
- `Install flow` --references--> `files()`  [INFERRED]
  .claude/skills/add-skill/SKILL.md → ai-framework/scripts/add-skill.test.mts
- `Install flow` --references--> `files()`  [INFERRED]
  .cursor/skills/add-skill/SKILL.md → ai-framework/scripts/add-skill.test.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts

## Import Cycles
- None detected.

## Communities (466 total, 137 thin omitted)

### Community 0 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.08
Nodes (27): Decision, Decision: 2.65.0 fixes only the three reported bugs, Lesson, Limits and open items, References, Summary, Decision, Decision: 2.65.1 makes workflow tests pass in installed projects by copying only shipped files (+19 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (89): ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite, addVendorFindings() (+81 more)

### Community 2 - ".project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md"
Cohesion: 0.09
Nodes (21): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Fix and rule, Issue: a host added a built-in `/ship`, and the workflow's command of the same name stopped loading, Symptom, Issue: a one-line edit to a shipped template or skill broke eight tests (+13 more)

### Community 3 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.08
Nodes (24): Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms, Issue: a temp-fixture helper that realpaths its result silently voids a macOS alias guard (+16 more)

### Community 4 - ".project/knowledge/decisions/opencode-agent-id-comes-from-the-installed-agent-list.md"
Cohesion: 0.05
Nodes (39): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson, Summary (+31 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (78): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+70 more)

### Community 6 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.07
Nodes (25): Consequences, Decision, Decision: how the runtime boundary is validated, Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine (+17 more)

### Community 7 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (77): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: how Orca starts automatically on workflow phases, Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run (+69 more)

### Community 8 - "Security Rules"
Cohesion: 0.06
Nodes (36): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (+28 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (58): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+50 more)

### Community 10 - "main"
Cohesion: 0.12
Nodes (55): isBundleSetup(), hasRawHook(), hooksDir(), checkUsedAgainstSnapshot(), readSnapshotFile(), parseUntrusted(), inspectWorkflowEnv(), readVerifiedReceipt() (+47 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (39): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+31 more)

### Community 12 - "stack.md"
Cohesion: 0.06
Nodes (23): Plan, ui-design, Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher) (+15 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.08
Nodes (48): assertPinned(), buildModel(), Built, ConfigMigration, DEFAULT_MODELS_TOON, describe(), DirPin, emitToon() (+40 more)

### Community 14 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 15 - "Review Checklist"
Cohesion: 0.09
Nodes (22): Consistency, Control & Freedom, Efficiency, Error Handling, Help, Language & Concepts, Pattern: Clarity Over Cleverness, Pattern: Cognitive Load Limit (+14 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (66): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+58 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (27): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+19 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (27): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+19 more)

### Community 20 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 21 - ".project/knowledge/patterns/a-golden-dataset-case-counts-only-when-a-named-test-passes.md"
Cohesion: 0.09
Nodes (18): Evidence, How to apply, Pattern: when a doc says "same as before", test every member of the set, Summary, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass, Related, Summary, The Pattern (+10 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (43): CLI, grader and live-smoke status, collect(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above) (+35 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (41): LedgerSpan, archifyCommands(), formatTokens(), usd(), Cost, MESSAGES, RunOptions, UsageRow (+33 more)

### Community 25 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.09
Nodes (22): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Follow-up: make the gate tolerate the next update (2.51.2), Issue: an Orca CLI upgrade silently changed output the launch gate parses, Prevention (+14 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (61): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+53 more)

### Community 27 - "FsDeps"
Cohesion: 0.05
Nodes (22): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+14 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.05
Nodes (39): eval-harness, 1. Code-Based Grader, 1. Define (Before Coding), 2. Implement, 2. Model-Based Grader, 3. Evaluate, 3. Human Grader, 4. Report (+31 more)

### Community 29 - "index.md"
Cohesion: 0.03
Nodes (81): Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Decision: every local report the workflow renders is an Archify page built from one owned draft writer, Decision: `/state` is a report map with one page per view, and each page exists only when evidence does, Consequences (+73 more)

### Community 30 - "review-bench.test.mts"
Cohesion: 0.12
Nodes (19): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+11 more)

### Community 31 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (36): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Fix and prevention (+28 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (42): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+34 more)

### Community 33 - "Observability Rules"
Cohesion: 0.17
Nodes (11): 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 6. Not-Found / Missing-Resource Handling, Every async operation needs a loading state, Every mutation must give user feedback, Every route/screen that loads a resource by id must handle "not found", Loading skeleton rules, Message conventions (+3 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (22): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+14 more)

### Community 35 - "validUsage"
Cohesion: 0.14
Nodes (35): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+27 more)

### Community 36 - "workflow-metrics-state.test.mts"
Cohesion: 0.09
Nodes (29): usageState(), Draft, DraftBlock, draftOf(), factOf(), nativeAt(), rowsOf(), scenario() (+21 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (69): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+61 more)

### Community 39 - "orca-reconcile.test.mts"
Cohesion: 0.05
Nodes (45): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+37 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.06
Nodes (39): eligible(), leastLoaded(), memberLoad(), Pick, PickFailure, pickImplementer(), PickInput, pickReviewer() (+31 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "node.mts"
Cohesion: 0.05
Nodes (31): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+23 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (22): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+14 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.21
Nodes (21): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+13 more)

### Community 46 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (34): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+26 more)

### Community 47 - ".project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md"
Cohesion: 0.03
Nodes (74): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+66 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.06
Nodes (58): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+50 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (93): McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, applyExitCode(), ApplyOptions, ApplyRefusalCode, applyRemovals() (+85 more)

### Community 50 - "state-star-map.mts"
Cohesion: 0.11
Nodes (36): ARCHIFY_BIN, archifyInstalled(), readPinned(), apply(), build(), CONFIG_FILE, excludeConfig(), HEAP (+28 more)

### Community 51 - "createTestDeps"
Cohesion: 0.03
Nodes (97): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+89 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.11
Nodes (15): impact, 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+7 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.04
Nodes (83): Reconcile core (opt-in, library only), AdmittedWorker, Entry, GIT_HARDENING, absolutePath(), budget(), Bytes, CleanupDecision (+75 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (69): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+61 more)

### Community 56 - "_followups.md"
Cohesion: 0.03
Nodes (50): shape-lite, State, Reports, Structure, Consequences, Decision, Decision: how `/state` builds its snapshot and themed HTML report, Independent re-review (`independent-rereview-catch-up`, S3, 2026-09-27) (+42 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (71): Failure mode this prevents, MailMessage, Placement, ScopeSpec, agentProbe(), allTrue(), argAfter(), Behaviour (+63 more)

### Community 58 - "Issue: guard tests can fail for the wrong reason"
Cohesion: 0.07
Nodes (29): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`) (+21 more)

### Community 59 - "spawnSync"
Cohesion: 0.05
Nodes (54): fixture(), run(), flags, repo, script, testDeps, tmpdir(), ADD_SKILL (+46 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 63 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.03
Nodes (64): Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary (+56 more)

### Community 64 - "add-skill.test.mts"
Cohesion: 0.09
Nodes (33): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+25 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "orca-preflight.mts"
Cohesion: 0.13
Nodes (23): Probe child process policy, absolutePathEntries(), byteLength(), CALLS, cli(), Context, defaultDeps(), defaultRun() (+15 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.20
Nodes (10): Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy, Phase-to-Model Mapping (new pipeline), Portable Provider Defaults, Recommended-tier banners (advisory) (+2 more)

### Community 69 - "flow-report.test.mts"
Cohesion: 0.07
Nodes (40): `connect`, apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES (+32 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "metrics-lock.test.mts"
Cohesion: 0.09
Nodes (29): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+21 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (39): Depth, Facts, FactsError, INERT, Limits, receiptFor(), REPORT_DIRECTORY, STATUSES (+31 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (61): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+53 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - ".claude/agents/planner.md"
Cohesion: 0.06
Nodes (30): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+22 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.08
Nodes (45): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+37 more)

### Community 79 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.12
Nodes (13): Add Skill, Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use, Add Skill (+5 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "Issue: a leftover OpenCode service stalls the workflow doctor"
Cohesion: 0.10
Nodes (19): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention (+11 more)

### Community 82 - "orca-dispatch.mts"
Cohesion: 0.03
Nodes (125): Switch: `AI_WORKFLOW_ORCA_MULTI_AGENT`, homeLabel(), nextMember(), ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness() (+117 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.10
Nodes (28): Model configuration, versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit() (+20 more)

### Community 85 - "createFactsGather"
Cohesion: 0.26
Nodes (20): createFactsGather(), buildPages(), clean(), cli(), explainer(), gather(), label(), pitches() (+12 more)

### Community 86 - "test-helpers.mts"
Cohesion: 0.03
Nodes (57): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, LEDGER_FILE (+49 more)

### Community 87 - "setup-validator.test.mts"
Cohesion: 0.04
Nodes (70): BODY, Call, Entry, fakeHost(), FAKES, HARMLESS, pkg(), project() (+62 more)

### Community 88 - "toon-data.mts"
Cohesion: 0.13
Nodes (27): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeObject(), EncodeOutcome, fail(), FORBIDDEN_DATA_KEYS (+19 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+27 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, BUNDLE_IDENTITY, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - "README.md"
Cohesion: 0.04
Nodes (39): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, ccusage report, Token Consumption, Upgrading from the old collector, Checking a project without running its code (+31 more)

### Community 93 - "archify-draft.mts"
Cohesion: 0.12
Nodes (23): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+15 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (32): bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks(), contractCheck() (+24 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (15): Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate, audit-p2d-p2c-cycle-1 (+7 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.mts"
Cohesion: 0.10
Nodes (25): catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, extractInvocationArg(), isRecord() (+17 more)

### Community 98 - "config.mts"
Cohesion: 0.05
Nodes (63): applyInstall(), CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, errorCode() (+55 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (45): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS (+37 more)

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
Cohesion: 0.12
Nodes (29): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+21 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.09
Nodes (45): Assignment, DispatchOptions, bad(), checkCatalog(), CliError, collectInput(), Command, COMMANDS (+37 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (22): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+14 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (86): absentWithLegacy(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+78 more)

### Community 112 - "MCP servers: server list and access contract"
Cohesion: 0.06
Nodes (37): Manage MCP, Entry fingerprints, `install`, `list --json`, MCP servers: server list and access contract, `migrate` from the legacy registry, Names only, Official MCP registry: `find`, `inspect`, `install` (+29 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.09
Nodes (29): Pitch Compress, boundedRead(), lintInto(), lintOutcomeRecord(), lstatOf(), main(), MAX_LINE_LENGTH, MAX_LINKS_PER_FIELD (+21 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.09
Nodes (21): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+13 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, Orca coordinator startup (+3 more)

### Community 116 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.12
Nodes (17): resolvePhaseContext(), What shipped, A1 prerequisite, Audit triage, Delivered behavior, Historical contradictions, Limits and open items, Measurements (+9 more)

### Community 117 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.04
Nodes (68): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary (+60 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.14
Nodes (15): convertV2(), unsupportedVersion(), ModelEntry, Why, Follow-ups and historical limits, Historical contradictions, Audit and review chronology, Build incidents (+7 more)

### Community 121 - "config.test.mts"
Cohesion: 0.06
Nodes (31): REGISTRY_NAME, errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE (+23 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "orca-policy.test.mts"
Cohesion: 0.11
Nodes (15): MAX_POLICY_BYTES, POLICY_FILE, Coord, EXAMPLE, fs(), Mem, MemNode, nodeDeps (+7 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (54): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, Doc, ENV_NAME (+46 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.05
Nodes (60): authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+52 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.04
Nodes (56): main(), fake(), discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options (+48 more)

### Community 130 - "workflow-doctor.mts"
Cohesion: 0.17
Nodes (18): buildList(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow(), isRecord() (+10 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.05
Nodes (52): Ship pitch, addedLines(), addedSecrets(), asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult (+44 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.15
Nodes (13): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+5 more)

### Community 136 - "Steps"
Cohesion: 0.15
Nodes (13): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+5 more)

### Community 137 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (49): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+41 more)

### Community 138 - "graphify-refs.mts"
Cohesion: 0.15
Nodes (16): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, dropHubTargets(), extractPathMentions() (+8 more)

### Community 139 - "post-edit-check.mts"
Cohesion: 0.20
Nodes (11): check(), fileUrl(), loadTypescript(), main(), Plain, resolveMain(), Fake, projectWithTypescript() (+3 more)

### Community 140 - "data-file.mts"
Cohesion: 0.08
Nodes (49): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+41 more)

### Community 141 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 142 - "claudeActivity"
Cohesion: 0.26
Nodes (14): boundedText(), claudeActivity(), claudeTurn(), emit(), exact(), Firing, hasAgent(), identifier() (+6 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.08
Nodes (33): OpenCode agent id, request ids and releasing workers, Existing, Prior, Pinned, PinnedDirectory, invalidOverrides, boundedInteger(), cli() (+25 more)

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

### Community 149 - ".claude/agents/ux-reviewer.md"
Cohesion: 0.15
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 150 - "facts-deploy.mts"
Cohesion: 0.14
Nodes (22): CiFacts, DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit() (+14 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "Compaction record: state-quoted-fonts"
Cohesion: 0.10
Nodes (18): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26 (+10 more)

### Community 155 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 156 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 157 - "migrate.mts"
Cohesion: 0.34
Nodes (13): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+5 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (42): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+34 more)

### Community 160 - "bundle-sync.mts"
Cohesion: 0.10
Nodes (19): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+11 more)

### Community 161 - "skill-vendors.mts"
Cohesion: 0.11
Nodes (21): context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+13 more)

### Community 162 - "pitch-archive.test.mts"
Cohesion: 0.13
Nodes (21): commitFixtureLedger(), editLedger(), keepV2(), killMidTransaction(), placeLedger(), read(), seedShippedPitch(), testDeps (+13 more)

### Community 163 - "RuntimeDeps"
Cohesion: 0.06
Nodes (50): AdmittedEntry, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, ensureParents(), entryPaths(), ENV_ALLOWLIST (+42 more)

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
Cohesion: 0.22
Nodes (9): Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 6 — Remove (only after approval), The one rule this whole skill exists to enforce (+1 more)

### Community 169 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 170 - "plan"
Cohesion: 0.12
Nodes (21): Codex Orca coordination, Choose the script runtime, Configuration, Orca mode (multi-agent), How to improve this flow, Beyond the core pipeline, The pipeline, OpenCode (+13 more)

### Community 171 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+4 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.06
Nodes (44): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+36 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.04
Nodes (49): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References (+41 more)

### Community 176 - "docs-links.mts"
Cohesion: 0.33
Nodes (9): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+1 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "ownedPaths"
Cohesion: 0.22
Nodes (6): checkCollisions(), ownedPaths(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.16
Nodes (18): CI_DIR, CI_LIMITS, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow(), fit() (+10 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 183 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 184 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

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
Cohesion: 0.18
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode), Subagents (+4 more)

### Community 194 - "Phase 2: Build"
Cohesion: 0.12
Nodes (17): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Optional Orca coordination, Output (+9 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.09
Nodes (46): projectNames(), readProjectBytes(), readProjectText(), RecordMeta, deriveOutcomeRefs(), destinationPath(), destinationRefusal(), apply() (+38 more)

### Community 196 - "makeSync"
Cohesion: 0.16
Nodes (36): argValue(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath() (+28 more)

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

### Community 202 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.18
Nodes (11): H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom, H4: Consistency & Standards, H5: Error Prevention, H6: Recognition vs Recall, H7: Flexibility & Efficiency (+3 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (15): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+7 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "workflowEdges"
Cohesion: 0.20
Nodes (9): workflowEdges(), Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: 14-graph-reference-limit, Risks (inherited from pitch rabbit holes), S1 — Count only kept references, S2 — Show the count and the real reason (+1 more)

### Community 206 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.05
Nodes (35): Decision: shared compaction recovery context and trusted directories, Fix and rule, Issue: reusing skill-registry transactions for ledger commits exposed their lock read to FIFOs and huge files, Symptom, How to apply, Pattern: an additive schema migration edits the version token and appends, then proves it through the strict reader, Summary, Examples in Codebase (+27 more)

### Community 207 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 208 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 210 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 211 - "Feature: [Feature Name]"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 212 - ".claude/agents/security-reviewer.md"
Cohesion: 0.08
Nodes (12): test-strategy, 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T (+4 more)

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
Cohesion: 0.22
Nodes (9): Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 6 — Remove (only after approval), The one rule this whole skill exists to enforce (+1 more)

### Community 219 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 220 - "parseRange"
Cohesion: 0.22
Nodes (10): engineRange, parseRange(), Decisions and deviations, Followups, Historical verification, Limits and no-gos, Problem and design, Scopes and behavior (+2 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 222 - "Source-review supplement: token-attribution"
Cohesion: 0.12
Nodes (14): Codex startup and coordinator preparation, ProcDeps, From the 09b-manage-mcp track A2a audit (2026-12-08), Build notes, Deviations, Historical contradictions, Open followups, Plan and gate decisions (+6 more)

### Community 223 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 224 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 225 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Event contract"
Cohesion: 0.14
Nodes (14): Bounds and failures, Event contract, Hook-to-event mapping, Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+6 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+7 more)

### Community 229 - ".claude/skills/knowledge-health/SKILL.md"
Cohesion: 0.10
Nodes (15): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+7 more)

### Community 230 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 231 - "project-state.test.mts"
Cohesion: 0.12
Nodes (22): capabilityMutant(), mutant(), MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), bundle, bundleSetup (+14 more)

### Community 232 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.08
Nodes (18): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+10 more)

### Community 233 - "orca-vendors.md"
Cohesion: 0.05
Nodes (45): Audit, MCP servers: which vendor can reach what, One source, every vendor, Bundle default skills, Caveman mode, Coverage: every skill and every agent, Audit, Execute (+37 more)

### Community 234 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 235 - "State report"
Cohesion: 0.07
Nodes (27): Dependency star map (Track B), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify, Related, Run it (+19 more)

### Community 236 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 237 - "Source-review supplement: state-report-redesign"
Cohesion: 0.18
Nodes (11): tokens(), Summary, What shipped, Contract and docs, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-report-redesign (+3 more)

### Community 238 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 239 - "Source-review supplement: toon-machine-data"
Cohesion: 0.25
Nodes (8): Build decisions and deviations, Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 240 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 241 - ".cursor/agents/architect.md"
Cohesion: 0.22
Nodes (8): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Decision Records (ADRs), Architecture Review Process, Sources, Your Role

### Community 242 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 243 - ".project/status.md"
Cohesion: 0.07
Nodes (20): checkpoint, switch, /checkpoint — Save Pitch Progress, Steps, Parallel pitches, Steps, /switch — Switch Pitches, /checkpoint — Save Pitch Progress (+12 more)

### Community 244 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 245 - "Security Checklist (used by `security-reviewer` in `/audit`)"
Cohesion: 0.25
Nodes (8): A. Authentication, B. Authorization, C. Data Validation, D. Secrets, E. XSS / Injection, F. Multi-Tenancy (if applicable), G. Scripts over a project tree (workflow tooling), Security Checklist (used by `security-reviewer` in `/audit`)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.13
Nodes (15): Activity, AgentKind, CAPTURE_MESSAGES, CaptureEvent, CaptureResolver, Hash, isRealPitchDirectory(), Notice (+7 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (71): AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf(), commitLedger() (+63 more)

### Community 248 - "loadConfig"
Cohesion: 0.15
Nodes (23): inspectExisting(), inspectConfig(), inspectPath(), loadConfig(), oexLock(), readBoundedFile(), refused(), tempPath() (+15 more)

### Community 249 - "Phase 1: Plan"
Cohesion: 0.12
Nodes (16): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Blast-radius analysis, 7. Initialize hill chart, Activities (in order) (+8 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "runDirect"
Cohesion: 0.04
Nodes (87): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), prompt(), blockedLine() (+79 more)

### Community 255 - "orca-evidence.test.mts"
Cohesion: 0.10
Nodes (18): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+10 more)

### Community 256 - "flow-render.mts"
Cohesion: 0.11
Nodes (33): emptyCallout(), inert, inertProse(), TokenCell, Cellish, checked(), count(), explainer() (+25 more)

### Community 257 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "Architecture Context"
Cohesion: 0.25
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 260 - "createNodeDeps"
Cohesion: 0.04
Nodes (48): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), __dirname (+40 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (34): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+26 more)

### Community 262 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 264 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.10
Nodes (14): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+6 more)

### Community 266 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.25
Nodes (7): Approval criteria, Confidence-Based Filtering, Hard rules (always apply, no exceptions), Output structure, Project-Specific Guidelines, Review Process, Summary

### Community 268 - "Pitch: 15-prompt-audit-decisions"
Cohesion: 0.20
Nodes (9): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 15-prompt-audit-decisions, Problem, Rabbit holes, Solution sketch, Track A (+1 more)

### Community 269 - "flow-report.mts"
Cohesion: 0.07
Nodes (53): captureFixture(), state(), REASONS, Format, ownsFormat(), PUBLISHED, Rendered, renderFormats() (+45 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 271 - "capture"
Cohesion: 0.38
Nodes (7): argumentsOf(), capture(), captureWorkflowEvent(), diagnostic(), main(), raw(), writeEvent()

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (18): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+10 more)

### Community 273 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 274 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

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
Cohesion: 0.17
Nodes (13): files(), walk(), captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier() (+5 more)

### Community 280 - "Pitch: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 14-graph-reference-limit, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 281 - "opencode.json"
Cohesion: 0.29
Nodes (5): agent, instructions, model, plugin, $schema

### Community 282 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.29
Nodes (7): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists

### Community 283 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 284 - "orca-start.test.mts"
Cohesion: 0.11
Nodes (18): RunOptions, hasNormalBypass(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+10 more)

### Community 285 - "AI Workflow"
Cohesion: 0.05
Nodes (37): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks, Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options (+29 more)

### Community 286 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 287 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 288 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 289 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 290 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 291 - "Optional Orca vendor policy"
Cohesion: 0.13
Nodes (18): claude(), `check`: probes, Fix table, Automatic start (every workflow phase), Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+10 more)

### Community 293 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 295 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 296 - "consolidation"
Cohesion: 0.13
Nodes (15): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), Bundle Sync, Next steps (what a sync cannot do for the project) (+7 more)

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

### Community 312 - ".claude/agents/code-reviewer.md"
Cohesion: 0.20
Nodes (7): Approval criteria, Confidence-Based Filtering, Hard rules (always apply, no exceptions), Output structure, Project-Specific Guidelines, Review Process, Summary

### Community 315 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 320 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 322 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 328 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 330 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 332 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 334 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 338 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 340 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 345 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 350 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 351 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 354 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 355 - "knowledge"
Cohesion: 0.10
Nodes (21): Knowledge Graph, Facts contract (`schemaVersion: 1`), knowledge(), outcome(), docs(), missingSkillIgnoreRules(), Prevention, From the fix-mcp-data-gitignore audit (2026-12-09) (+13 more)

### Community 362 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 367 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 369 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 370 - "Audit cycle 1 — connected-memory-consolidation (P1 and P2a)"
Cohesion: 0.40
Nodes (5): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), Must-fix (blocks /ship), Should-fix (all fixed this cycle, each with a test that fails when the fix is removed)

### Community 372 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (33): [1.0.0] - 2026-09-23, [1.1.0] - 2026-09-23, [1.1.1] - 2026-09-23, [1.2.0] - 2026-09-23, [2.0.0] - 2026-09-23, [2.16.2] - 2026-10-08, [2.19.0] - 2026-10-08, [2.29.0] - 2026-10-17 (+25 more)

### Community 377 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 378 - ".claude/skills/resume/SKILL.md"
Cohesion: 0.13
Nodes (6): resume, sync, /resume — Resume a Pitch, Steps, /resume — Resume a Pitch, Steps

### Community 379 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 380 - "1. Error Boundaries"
Cohesion: 0.50
Nodes (4): 1. Error Boundaries, Do NOT put business logic in error boundaries, Every route/screen/entry point needs graceful error handling, Minimum implementation (pseudocode — adapt to your framework's API)

### Community 381 - "orca-preflight.test.mts"
Cohesion: 0.11
Nodes (15): refusal(), DEFAULT_ENGINE_RANGE, capabilityReceipts(), copyDoctorFixture(), EXAMPLE, Harness, nodeDeps, Obj (+7 more)

### Community 382 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.05
Nodes (39): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+31 more)

### Community 383 - "4. Logging Conventions"
Cohesion: 0.50
Nodes (4): 4. Logging Conventions, Log levels, Structured log format, What to log (production-safe)

### Community 385 - "5. Error Recovery Patterns"
Cohesion: 0.50
Nodes (4): 5. Error Recovery Patterns, Backend/handler layer: throw user-friendly errors for expected failures, Graceful degradation for AI features, Retry-able operations

### Community 390 - ".claude/agents/architect.md"
Cohesion: 0.06
Nodes (24): fix, Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters, 1. Current State Analysis, 2. Requirements Gathering (+16 more)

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
- **4122 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4117 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4574 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **137 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `Codex handoff — start here`, `token-tool.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `review-bench.test.mts`, `workspace-report.mts`, `workflow-metrics-state.test.mts`, `workflow-metrics-state.mts`, `orca-reconcile.test.mts`, `orca-contract.mts`, `orca-eval-grader.test.mts`, `node.mts`, `session-ledger.mts`, `mcp-remove.mts`, `mcp-install.mts`, `mcp-sync.mts`, `state-star-map.mts`, `createTestDeps`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `Issue: guard tests can fail for the wrong reason`, `spawnSync`, `Entity: Graphify (knowledge-graph front end)`, `add-skill.test.mts`, `orca-preflight.mts`, `flow-report.test.mts`, `graphify-relations.mts`, `metrics-lock.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `orca-dispatch.mts`, `test-helpers.mts`, `setup-validator.test.mts`, `skill-registry.mts`, `setup-validator.mts`, `archify-draft.mts`, `workflow-doctor.test.mts`, `skill-defaults.mts`, `config.mts`, `project-state.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-run.test.mts`, `config.test.mts`, `orca-policy.test.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `types.mts`, `workflow-doctor.mts`, `pre-ship-verify.mts`, `Source-review supplement: state-ai-authoring`, `consolidation-migrate.mts`, `graphify-refs.mts`, `post-edit-check.mts`, `data-file.mts`, `orca-policy.mts`, `facts-project.test.mts`, `migrate.mts`, `facts-project.mts`, `bundle-sync.mts`, `skill-vendors.mts`, `orca-launch-gate.test.mts`, `config-migrate.test.mts`, `skill-sync.mts`, `docs-links.mts`, `skill-compress-guard.test.mts`, `legacy-upgrade.mts`, `validate.test.mts`, `orca-apply.test.mts`, `changelog.test.mts`, `Event contract`, `project-state.test.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `runDirect`, `orca-evidence.test.mts`, `createNodeDeps`, `flow-report.mts`, `stuck-uphill-detector.mts`, `skill-sync.test.mts`, `orca-start.test.mts`, `Optional Orca vendor policy`, `orca-preflight.test.mts`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4122 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md` be split into smaller, more focused modules?**
  _Cohesion score 0.082010582010582 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.19.1] - 2026-10-08`, `_followups.md`, `[2.58.1] - 2026-11-26`, `[2.16.0] - 2026-10-08`, `[2.24.0] - 2026-10-16`, `[2.16.1] - 2026-10-08`, `[2.2.0] - 2026-09-23`, `[2.35.0] - 2026-10-20`, `[2.31.2] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.21.0] - 2026-10-09`, `[2.48.1] - 2026-10-22`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.23.0] - 2026-10-16`, `[2.50.3] - 2026-11-23`, `[2.26.0] - 2026-10-16`, `[2.55.0] - 2026-11-25`, `[2.8.2] - 2026-09-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.68.0] - 2026-12-08`, `[2.80.0] - 2026-12-10`, `[2.22.4] - 2026-10-09`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[2.36.0] - 2026-10-20`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.72.0] - 2026-12-08`, `[2.15.1] - 2026-10-08`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.47.1] - 2026-10-22`, `[2.48.0] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.31.6] - 2026-10-19`, `[2.79.1] - 2026-12-10`, `[2.13.0] - 2026-10-08`, `[2.8.0] - 2026-09-25`, `[2.44.0] - 2026-10-22`, `[2.43.0] - 2026-10-22`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.50.2] - 2026-11-23`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.64.1] - 2026-11-29`, `[2.73.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.78.1] - 2026-12-10`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[1.2.1] - 2026-09-23`, `[2.50.1] - 2026-10-23`, `[2.11.0] - 2026-10-08`, `[2.3.0] - 2026-09-24`, `[2.18.1] - 2026-10-08`, `[2.1.0] - 2026-09-23`, `[2.28.0] - 2026-10-16`, `[2.45.1] - 2026-10-22`, `[2.30.0] - 2026-10-17`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.42.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.63.0] - 2026-11-28`, `[2.56.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.59.1] - 2026-11-26`, `[2.70.0] - 2026-12-08`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.81.0] - 2026-12-11`, `[2.9.0] - 2026-10-07`, `[2.22.1] - 2026-10-09`, `[2.10.0] - 2026-10-07`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.31.7] - 2026-10-19`, `[2.22.0] - 2026-10-09`, `[2.38.0] - 2026-10-21`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.43.1] - 2026-10-22`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.66.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.71.0] - 2026-12-08`, `[2.14.0] - 2026-10-08`, `[2.17.0] - 2026-10-08`, `[2.22.2] - 2026-10-09`, `[2.50.0] - 2026-10-23`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.51.0] - 2026-11-23`, `[2.57.0] - 2026-11-25`, `[2.65.1] - 2026-11-30`, `[2.8.3] - 2026-09-26`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.04053724053724054 - nodes in this community are weakly interconnected._