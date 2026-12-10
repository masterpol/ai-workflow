# Graph Report - wt-11park  (2026-12-10)

## Corpus Check
- 849 files · ~961,449 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 9060 nodes · 18349 edges · 464 communities (329 shown, 135 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 961 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `075349a6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- mcp.mts
- .project/knowledge/decisions/workspace-report-reads-and-never-acts.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- Pattern: Resolve the real path before matching it against a protected-directory list
- Followups
- orca-dispatch.mts
- review-bench.test.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- config-migrate.mts
- runDirect
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- mcp-remove.mts
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- .project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md
- graphify.mts
- skill-vendors.test.mts
- Eval Harness Skill
- Eval Harness Skill
- .project/knowledge/decisions/inode-anchoring-and-stable-inode-locks.md
- index.md
- workspace-report.mts
- Observability Rules
- Performance Rules
- validUsage
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-reconcile.test.mts
- orca-contract.mts
- orca-eval-grader.test.mts
- facts-sql.mts
- loadConfig
- /setup — Project Setup & Context Generation
- session-ledger.mts
- config.test.mts
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- mcp-install.mts
- mcp-sync.mts
- archify-draft.test.mts
- test-helpers.mts
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- _followups.md
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- .project/knowledge/decisions/project-state-report-design.md
- orca-diff-admit.test.mts
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- FsDeps
- Model Routing Strategy
- flow-report.test.mts
- graphify-relations.mts
- createNodeDeps
- facts-gather.mts
- token-tool.test.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- /sync — Sync Tasks with Notion
- Security Reviewer
- .claude/agents/planner.md
- mcp-json-entry.test.mts
- Issue: Node's strip-only TypeScript mode rejects constructor parameter properties
- facts-gather.test.mts
- skill-registry.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- ownedPaths
- skill-vendors.mts
- mcp.test.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- README.md
- workflow-doctor.mts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- RuntimeDeps
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- .cursor/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- MCP servers: server list and access contract
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /setup — Project Setup & Context Generation
- mcp-vendors.mts
- sync
- outcome-record.mts
- orca-run.test.mts
- Harness Integration Guide
- orca-launch-gate.mts
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- project-state.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- browser-runtime.test.mts
- mcp-registry.mts
- orca-ledger.mts
- Phase 4: Ship
- types.mts
- consolidation-migrate.test.mts
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- config-migrate.test.mts
- legacy-upgrade.mts
- node.mts
- toon-data.mts
- data-file.mts
- facts-sql.test.mts
- stuck-uphill-detector.mts
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- runtime.test.mts
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- Compaction record: bundle-sync-marker-fix
- Phase 1: Plan
- Compaction record: fix-workflow-runner-env
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- Version Log & Bundle Sync
- skill-sync.test.mts
- pitch-archive.test.mts
- orca-reconcile.mts
- Issue: Title
- Pattern: Title
- orca-launch-gate.test.mts
- .claude/agents/cross-pitch-conflict-checker.md
- workflow-capture.ts
- .claude/skills/ship-pitch/SKILL.md
- .cursor/agents/code-reviewer.md
- Source-review supplement: workflow-usage-capture
- add-skill.mts
- Issue: Title
- Pattern: Title
- Decision: how `/pitch-compress` decides a deletion is safe
- Pitch Compress
- .claude/agents/eval-regression-projector.md
- skill-sync.mts
- Decision Title
- facts-ci.mts
- Internationalization (i18n) Rules
- .claude/skills/dependency-security/SKILL.md
- Testing Rules
- Source-review supplement: state-ai-authoring
- Compaction record: workflow-usage-metrics
- dispatchWithRetries
- /sync — Sync Tasks with Notion
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- Plan
- Build Error Resolver
- AGENTS.md
- Phase 2: Build
- legacy-upgrade.test.mts
- makeSync
- connected-memory-consolidation
- Decision Title
- Activities (in order)
- /test-strategy — Smart Testing
- Lossless projection in replace-style upserts
- Manage MCP
- validate.test.mts
- orca-apply.test.mts
- /impact — Impact Analysis
- add-skill.test.mts
- .claude/skills/changelog/SKILL.md
- AI Workflow
- checkAgent
- .claude/agents/appetite-auditor.md
- skill-compress-guard.test.mts
- Build Error Resolver
- Compaction record: state-quoted-fonts
- Project Kickoff
- Project Kickoff
- changelog.mts
- Source-review supplement: instruction-compression
- Pitch Compress
- Steps
- bundle-sync.mts
- OpenCode + Orca Handoff
- Plan: 11-state-multi-page (Track A)
- Architectural Boundaries
- workflow-contracts.test.mts
- Compaction record: orca-vendor-dispatch
- .claude/agents/cross-pitch-projector.md
- Event contract
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Source-review supplement: workflow-usage-state
- Compaction record: orca-vendor-reconcile-integration
- .claude/skills/eval-harness/SKILL.md
- Feature: [Feature Name]
- legacy-upgrades/instruction-compression.md
- Source-review supplement: toon-machine-data
- capture
- Phase 5: Cooldown
- .claude/agents/knowledge-historian.md
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- .claude/agents/architect.md
- Shipped: connected-process-graph
- ADR-NNNN: [Decision Title]
- .project/status.md
- .claude/skills/switch/SKILL.md
- Project state report: retained source detail
- Shipped: consolidation-schemas
- workflow-capture.mts
- pitch-compress.mts
- Shipped: installed-sync
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- spawnSync
- Runs
- Pitch: connected-memory-consolidation
- orca-preflight.mts
- /fix — Bug-Fix Entry
- flow-render.mts
- Instance-managed skills
- Metrics report dimensions: retained source detail
- Decision: the 2.64.1 link fix claims only reproduced cases
- .claude/skills/resume/SKILL.md
- Done Work
- Compaction record: ts-runtime-injection
- [2.58.1] - 2026-11-26
- Status
- project/records/shipped/_template.md
- Eval Workflow
- [2.16.0] - 2026-10-08
- Eval Workflow
- flow-report.mts
- Plan: connected-memory-consolidation
- [2.16.2] - 2026-10-08
- SETUP — Portable AI Development Workflow
- [2.79.0] - 2026-12-10
- StatLike
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- .claude/agents/eval-runner.md
- Grader Types
- Integration Patterns
- Portable skill defaults: retained design and verification
- Grader Types
- Integration Patterns
- orca-start.test.mts
- Compaction record: readme-split
- Entity: Graphify (knowledge-graph front end)
- standalone
- Codex handoff — start here
- Pitch: {slug}
- Plan: {slug}
- Optional Orca vendor policy
- Closing criteria requiring an owner decision
- [2.47.0] - 2026-10-22
- Plan
- Source-review supplement: token-attribution
- Bundle Sync
- Audit — 11-state-multi-page (Track B, dependency star map)
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- outcome
- Rollout readiness: workflow-v3-rollout
- Ledger
- Bundle Sync
- Critique
- Live runs: state-ai-authoring
- Ship knowledge extraction and incident triage
- Shipped: connected-memory-consolidation
- Audit cycles 1–2 — 11-state-multi-page (Track A)
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- orca-start.mts
- [2.37.0] - 2026-10-20
- .claude/skills/workflow-doctor/SKILL.md
- Collector robustness: retained implementation history
- Shipped: legacy-upgrade
- .claude/skills/shape-lite/SKILL.md
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- Source-review supplement: fix-instruction-conflicts
- Architectural Principles
- [2.8.2] - 2026-09-26
- Critique
- Architectural Principles
- Architecture Review Process
- .claude/agents/skeptic.md
- [1.2.0] - 2026-09-23
- [2.19.0] - 2026-10-08
- .project/context/README.md
- System Design Checklist
- [2.22.4] - 2026-10-09
- Architecture Review Process
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- [2.31.1] - 2026-10-18
- [2.30.1] - 2026-10-17
- System Design Checklist
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- [2.8.4] - 2026-09-26
- [2.31.5] - 2026-10-18
- Audit cycle 1 — connected-memory-consolidation (P1 and P2a)
- Common Patterns
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.72.0] - 2026-12-08
- [2.15.1] - 2026-10-08
- Project-Specific Architecture (Example)
- [2.46.0] - 2026-10-22
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- Source-review supplement: fix-orca-dispatch-resume-gate
- 4. Design recommendations
- [2.0.0] - 2026-09-23
- [2.48.0] - 2026-10-22
- [2.31.6] - 2026-10-19
- [2.13.0] - 2026-10-08
- [2.40.0] - 2026-10-21
- [2.44.0] - 2026-10-22
- [2.42.0] - 2026-10-22
- [2.8.5] - 2026-09-26
- isSupportedVersion
- Pitch: 11-state-multi-page
- [2.20.0] - 2026-10-08
- Source-review supplement: state-fragment-sanitizer
- Changelog
- [2.50.2] - 2026-11-23
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [2.56.0] - 2026-11-25
- [2.59.1] - 2026-11-26
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- [2.1.0] - 2026-09-23
- [2.64.1] - 2026-11-29
- [1.1.1] - 2026-09-23
- [2.73.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.78.1] - 2026-12-10
- [2.29.0] - 2026-10-17
- [2.54.0] - 2026-11-24
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- .claude/skills/critique/SKILL.md
- .project/records/shipped/_template.md
- [2.30.0] - 2026-10-17
- [2.50.1] - 2026-10-23
- [2.58.0] - 2026-11-26
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.60.0] - 2026-11-27
- [2.45.1] - 2026-10-22
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.8.6] - 2026-09-28
- [2.63.0] - 2026-11-28
- [2.2.0] - 2026-09-23
- [2.52.1] - 2026-11-24
- [2.77.0] - 2026-12-10
- [2.78.0] - 2026-12-10
- [1.2.1] - 2026-09-23
- [2.12.0] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.18.1] - 2026-10-08
- [2.16.1] - 2026-10-08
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
- toon-machine-data
- usage-log.md
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- [2.62.0] - 2026-11-28
- [2.66.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- [2.71.0] - 2026-12-08
- [2.14.0] - 2026-10-08
- [2.17.0] - 2026-10-08
- Hill chart: 11-state-multi-page (Tracks A and B)
- [2.22.2] - 2026-10-09
- /fix — Bug-Fix Entry
- [2.43.0] - 2026-10-22
- [2.50.0] - 2026-10-23
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.41.0] - 2026-10-22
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
2. `Changelog` - 135 edges
3. `createTestDeps()` - 126 edges
4. `createNodeDeps()` - 120 edges
5. `Followups` - 110 edges
6. `tempFixture()` - 100 edges
7. `main()` - 83 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Design decisions` --references--> `code()`  [INFERRED]
  .project/records/legacy-upgrades/state-fragment-sanitizer.md → ai-framework/hooks/scripts/session-ledger.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Positions` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/hill.md → ai-framework/scripts/facts-gather.mts
- `Scopes` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/SHIPPED-A.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (464 total, 135 thin omitted)

### Community 0 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.04
Nodes (48): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+40 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (88): ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite, addVendorFindings() (+80 more)

### Community 2 - ".project/knowledge/decisions/workspace-report-reads-and-never-acts.md"
Cohesion: 0.06
Nodes (30): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+22 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.04
Nodes (50): Add Skill, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context (+42 more)

### Community 4 - "Pattern: Resolve the real path before matching it against a protected-directory list"
Cohesion: 0.08
Nodes (24): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+16 more)

### Community 5 - "Followups"
Cohesion: 0.02
Nodes (81): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+73 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.05
Nodes (75): OpenCode agent id, request ids and releasing workers, readRegistry(), homeLabel(), invalidOverrides, ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit() (+67 more)

### Community 7 - "review-bench.test.mts"
Cohesion: 0.12
Nodes (19): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+11 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.06
Nodes (59): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+51 more)

### Community 10 - "main"
Cohesion: 0.15
Nodes (48): context(), snapshot, externalSkillReport(), main(), absolute(), checkCavemanState(), checkClaudeCaptureWiring(), checkClaudeStartupWiring() (+40 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (41): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+33 more)

### Community 12 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (64): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives (+56 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (30): ConfigMigration, DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), HARD_REFUSALS, LEGACY, LegacyFile (+22 more)

### Community 14 - "runDirect"
Cohesion: 0.08
Nodes (37): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), prompt(), blockedLine() (+29 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (67): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+59 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (29): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+21 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (37): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+29 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.25
Nodes (7): Architecture Decision Records (ADRs), Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns, Red Flags, Your Role

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (51): CLI, grader and live-smoke status, collect(), cmp(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), Verification history, 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready (+43 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (41): LedgerSpan, archifyCommands(), formatTokens(), inert, usd(), Cost, MESSAGES, RunOptions (+33 more)

### Community 25 - ".project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md"
Cohesion: 0.04
Nodes (48): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention (+40 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (61): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+53 more)

### Community 27 - "skill-vendors.test.mts"
Cohesion: 0.05
Nodes (32): directory(), LEDGER_FILE, CAPTURE_REGISTRATIONS, state(), CaptureHookGroup, captureSettings(), CONTEXT, metricTexts() (+24 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - ".project/knowledge/decisions/inode-anchoring-and-stable-inode-locks.md"
Cohesion: 0.08
Nodes (21): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Fix and rule, Issue: reusing skill-registry transactions for ledger commits exposed their lock read to FIFOs and huge files, Symptom, Assurance limits (+13 more)

### Community 31 - "index.md"
Cohesion: 0.03
Nodes (79): Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision, Decision: the pinned ccusage report is the only token source (+71 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (42): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+34 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "validUsage"
Cohesion: 0.28
Nodes (22): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+14 more)

### Community 36 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.05
Nodes (34): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson (+26 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (77): usageState(), nativeAt(), scenario(), activityKey(), add(), addRecord(), addRow(), addSummary() (+69 more)

### Community 39 - "orca-reconcile.test.mts"
Cohesion: 0.05
Nodes (43): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+35 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (34): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+26 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.06
Nodes (39): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+31 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (24): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+16 more)

### Community 43 - "loadConfig"
Cohesion: 0.10
Nodes (41): Dispatch core (opt-in, library only), assertPinned(), buildModel(), ensureDirectory(), entry(), errorCode(), ignoreLine(), inspectExisting() (+33 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.21
Nodes (22): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+14 more)

### Community 46 - "config.test.mts"
Cohesion: 0.06
Nodes (30): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+22 more)

### Community 47 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (92): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+84 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (56): How to improve this flow, buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable() (+48 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (97): applyInstall(), McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, applyExitCode(), ApplyOptions, ApplyRefusalCode (+89 more)

### Community 50 - "archify-draft.test.mts"
Cohesion: 0.06
Nodes (60): ARCHIFY_BIN, ArchifyDraftError, archifyInstalled(), ChainLink, codeOf(), count(), countBy(), createExclusive() (+52 more)

### Community 51 - "test-helpers.mts"
Cohesion: 0.03
Nodes (100): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+92 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (46): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+38 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (66): Agg, Bounds, cells(), child(), count(), entries(), exactPhase(), exactPitch() (+58 more)

### Community 56 - "_followups.md"
Cohesion: 0.04
Nodes (41): Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix and rule, Issue: a lazy fence-stripping regex over CLAUDE.md was quadratic, Pattern: green fixture tests do not prove the real config file loads, Summary, The Pattern (+33 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (69): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+61 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.12
Nodes (19): Lease, withLease(), LIMITS, name(), SCHEMA_VERSION, apply(), at(), capture() (+11 more)

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.12
Nodes (26): ADD_SKILL, applyWith(), assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git() (+18 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.10
Nodes (21): Compaction record: orca-vendor-foundation, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 13: deviations.md#d2-portable-fixture-assertions, Section 14: deviations.md#d3-cohesive-policy-module, Section 15: deviations.md#d4-conservative-runtime-proof, Section 16: log.md#s1-test-review, Section 17: log.md#s2-boundary-and-evidence-review (+13 more)

### Community 62 - ".project/knowledge/decisions/project-state-report-design.md"
Cohesion: 0.04
Nodes (43): State, Reports, Structure, Consequences, Decision, Decision: how `/state` builds its snapshot and themed HTML report, Independent re-review (`independent-rereview-catch-up`, S3, 2026-09-27), Multipage report (`state-multipage-report`, 2026-10-08) (+35 more)

### Community 63 - "orca-diff-admit.test.mts"
Cohesion: 0.07
Nodes (19): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+11 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.19
Nodes (17): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+9 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "FsDeps"
Cohesion: 0.07
Nodes (11): FsDeps, injectBoundaryFile(), The Pattern, The Pattern, The Pattern, Residual, Summary, The pattern (+3 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "flow-report.test.mts"
Cohesion: 0.11
Nodes (23): apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES, outsideDir() (+15 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (39): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+31 more)

### Community 71 - "createNodeDeps"
Cohesion: 0.07
Nodes (37): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+29 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (37): Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES, Answer (+29 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (63): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+55 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.10
Nodes (16): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+8 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - ".claude/agents/planner.md"
Cohesion: 0.05
Nodes (33): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+25 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.08
Nodes (44): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult, JsonRemoveResult (+36 more)

### Community 79 - "Issue: Node's strip-only TypeScript mode rejects constructor parameter properties"
Cohesion: 0.07
Nodes (25): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms (+17 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "skill-registry.test.mts"
Cohesion: 0.09
Nodes (14): mode(), Operation, RegistryContext, require, shim, testDeps, withKill(), Open items (+6 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (53): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+45 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.07
Nodes (39): Choose the script runtime, Configuration, Model configuration, Orca mode (multi-agent), engineRange, bump(), Comparator, compareVersions() (+31 more)

### Community 85 - "createFactsGather"
Cohesion: 0.11
Nodes (38): Knowledge Graph, Dependency star map (Track B), Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify (+30 more)

### Community 86 - "ownedPaths"
Cohesion: 0.25
Nodes (11): classify(), codeOf(), compareDir(), fileHash(), nextSteps(), readIfExists(), sourceManifest(), walk() (+3 more)

### Community 87 - "skill-vendors.mts"
Cohesion: 0.12
Nodes (18): Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson, discoverVendors() (+10 more)

### Community 88 - "mcp.test.mts"
Cohesion: 0.05
Nodes (30): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), VENDOR_BY_COMMAND (+22 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.14
Nodes (28): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+20 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.07
Nodes (53): Setup Validator, `connect` (09b track B2), baseline(), command(), deps, durableHashes(), exists(), flags (+45 more)

### Community 92 - "README.md"
Cohesion: 0.03
Nodes (74): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, Copied bundle identity, File reads, Output and helpers, Setup Validator (+66 more)

### Community 93 - "workflow-doctor.mts"
Cohesion: 0.15
Nodes (19): hasRawHook(), hooksDir(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow() (+11 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.11
Nodes (31): bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks(), contractCheck() (+23 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (15): Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate, audit-p2d-p2c-cycle-1 (+7 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "RuntimeDeps"
Cohesion: 0.04
Nodes (60): Bundle default skills, Caveman mode, Coverage: every skill and every agent, BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution (+52 more)

### Community 98 - "config.mts"
Cohesion: 0.05
Nodes (60): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, errorCode(), expectBoolean() (+52 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (35): CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount, FileRef, HASH_PATTERN (+27 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.17
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 103 - ".cursor/agents/planner.md"
Cohesion: 0.15
Nodes (12): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+4 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "MCP servers: server list and access contract"
Cohesion: 0.14
Nodes (18): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only, Reading rules, `recover` (+10 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.10
Nodes (43): Assignment, DispatchOptions, RUN_ID_PATTERN, report(), bad(), checkCatalog(), CliError, collectInput() (+35 more)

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
Nodes (86): absentWithLegacy(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+78 more)

### Community 112 - "sync"
Cohesion: 0.20
Nodes (12): Beyond the core pipeline, The pipeline, Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), Ownership ledger: `.project/mcp/managed.json`, `sync`: preview of adopt and remove (09b track A2a), find() (+4 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (45): scanRecords(), DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, dropHubTargets() (+37 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.06
Nodes (31): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+23 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.17
Nodes (12): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+4 more)

### Community 116 - "orca-launch-gate.mts"
Cohesion: 0.11
Nodes (21): BriefResult, CONTROL, Env, InstalledAgentsOptions, Json, LaunchDecision, launcherAcceptable(), LaunchOptions (+13 more)

### Community 117 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.04
Nodes (59): ccusage report, Token Consumption, Upgrading from the old collector, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Issue: a forced-fold loop spins on a hand-edited frontier (+51 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.12
Nodes (17): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Follow-ups and historical limits, Historical contradictions (+9 more)

### Community 121 - "project-state.mts"
Cohesion: 0.05
Nodes (61): files(), walk(), BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES (+53 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.18
Nodes (11): Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit, Section 3: SHIPPED.md#no-gos-and-documentation, Section 4: SHIPPED.md#knowledge-and-remaining-work, Section 5: SHIPPED.md#delivery, Section 6: pitch.md#no-gos (+3 more)

### Community 125 - "browser-runtime.test.mts"
Cohesion: 0.11
Nodes (24): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+16 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.05
Nodes (68): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+60 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.07
Nodes (59): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+51 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.06
Nodes (53): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+45 more)

### Community 130 - "consolidation-migrate.test.mts"
Cohesion: 0.11
Nodes (16): MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES, PREVIOUS_TEMPLATE_HASHES, base, beforeRename, beforeSlim, decision, fixture (+8 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.09
Nodes (36): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+28 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.14
Nodes (14): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, Issue: a lock that answers "busy" at once turns brief contention into a failure (+6 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+4 more)

### Community 137 - "legacy-upgrade.mts"
Cohesion: 0.08
Nodes (68): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), migrate(), MigrationResult (+60 more)

### Community 138 - "node.mts"
Cohesion: 0.06
Nodes (22): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, boundedClose() (+14 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.10
Nodes (36): DATA_GRAMMAR_VERSION, DATA_HEADER, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+28 more)

### Community 140 - "data-file.mts"
Cohesion: 0.11
Nodes (37): What to do, candidates(), checkJsonValue(), DataFormat, DataReadResult, DataRefusal, DataWriteResult, defaultDeps() (+29 more)

### Community 141 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 142 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 143 - "hooks"
Cohesion: 0.15
Nodes (12): _comment, hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart (+4 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.07
Nodes (39): boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath(), isRecord() (+31 more)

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

### Community 149 - "runtime.test.mts"
Cohesion: 0.03
Nodes (66): Call, Entry, fakeHost(), project(), testDeps, tmpdir(), toon(), Fake (+58 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.14
Nodes (22): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+14 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 155 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 156 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 157 - "migrate.mts"
Cohesion: 0.30
Nodes (14): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+6 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.10
Nodes (43): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+35 more)

### Community 160 - "Version Log & Bundle Sync"
Cohesion: 0.40
Nodes (5): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync

### Community 161 - "skill-sync.test.mts"
Cohesion: 0.10
Nodes (20): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+12 more)

### Community 162 - "pitch-archive.test.mts"
Cohesion: 0.29
Nodes (11): commitFixtureLedger(), editLedger(), keepV2(), killMidTransaction(), placeLedger(), read(), seedShippedPitch(), testDeps (+3 more)

### Community 163 - "orca-reconcile.mts"
Cohesion: 0.06
Nodes (59): AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, ensureParents(), entryPaths() (+51 more)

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

### Community 168 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 169 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 170 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 171 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.11
Nodes (19): isRealPitchDirectory(), resolvePhaseContext(), staysUnderRoot(), What shipped, A1 prerequisite, Audit triage, Delivered behavior, Historical contradictions (+11 more)

### Community 172 - "add-skill.mts"
Cohesion: 0.10
Nodes (25): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+17 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.04
Nodes (53): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+45 more)

### Community 176 - "Pitch Compress"
Cohesion: 0.20
Nodes (10): Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 5 — Gate, Step 6 — Remove (only after approval) (+2 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "skill-sync.mts"
Cohesion: 0.09
Nodes (24): checkCollisions(), CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult (+16 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.16
Nodes (16): CI_DIR, CI_LIMITS, CiFacts, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow() (+8 more)

### Community 181 - "Internationalization (i18n) Rules"
Cohesion: 0.07
Nodes (25): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+17 more)

### Community 182 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 183 - "Testing Rules"
Cohesion: 0.12
Nodes (14): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+6 more)

### Community 184 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.15
Nodes (13): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+5 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "dispatchWithRetries"
Cohesion: 0.15
Nodes (15): dispatchWithRetries(), buildWorkerEnv(), prepareOpencode(), Fix / rule, Audit chronology, Critique findings, Incidents, Knowledge and lessons (+7 more)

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
Cohesion: 0.07
Nodes (27): tokens(), Summary, Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions (+19 more)

### Community 191 - "Plan"
Cohesion: 0.14
Nodes (9): Plan, Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit (+1 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.06
Nodes (27): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+19 more)

### Community 194 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 195 - "legacy-upgrade.test.mts"
Cohesion: 0.14
Nodes (16): MAX_LEGACY_SCAN_BYTES, MAX_RECEIPT_BYTES, applyDeps, approvalOptions, approvedFixture(), base, driftFixture(), fixture (+8 more)

### Community 196 - "makeSync"
Cohesion: 0.18
Nodes (29): argValue(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths() (+21 more)

### Community 197 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "Manage MCP"
Cohesion: 0.29
Nodes (6): Connect, Guardrails, Install from the official registry, Manage MCP, See, When to use

### Community 203 - "validate.test.mts"
Cohesion: 0.09
Nodes (24): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+16 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 206 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

### Community 207 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 208 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

### Community 209 - "checkAgent"
Cohesion: 0.17
Nodes (15): checkAgent(), escapeRegExp(), extractAgentProfile(), loadModelsBlock(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits (+7 more)

### Community 210 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 211 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 212 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 213 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 216 - "changelog.mts"
Cohesion: 0.24
Nodes (16): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+8 more)

### Community 217 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 218 - "Pitch Compress"
Cohesion: 0.13
Nodes (11): Pitch Compress, Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 5 — Gate (+3 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (17): BaseLookup, colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest, NextStep (+9 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 222 - "Plan: 11-state-multi-page (Track A)"
Cohesion: 0.07
Nodes (24): Dispatch plan, Exit criteria per scope (machine-checkable), Exit criteria per scope (machine-checkable, ≥1 per scope), Facts found at /plan that shape the scopes, Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan (+16 more)

### Community 223 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 224 - "workflow-contracts.test.mts"
Cohesion: 0.23
Nodes (8): isBundleSetup(), auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 225 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Event contract"
Cohesion: 0.14
Nodes (14): Bounds and failures, Event contract, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+6 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (18): consolidation(), partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+10 more)

### Community 229 - "Source-review supplement: workflow-usage-state"
Cohesion: 0.17
Nodes (12): memoryLease(), Audit triage, Contract and code, Design decisions, Deviations from plan, Historical contradictions, Plan and exit criteria, Risks and resolutions (+4 more)

### Community 230 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 232 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 233 - "legacy-upgrades/instruction-compression.md"
Cohesion: 0.02
Nodes (92): Audit, fix, impact, Manage MCP, setup, test-strategy, ui-design, Exemptions (+84 more)

### Community 234 - "Source-review supplement: toon-machine-data"
Cohesion: 0.25
Nodes (8): Build decisions and deviations, Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 235 - "capture"
Cohesion: 0.36
Nodes (8): argumentsOf(), capture(), captureWorkflowEvent(), diagnostic(), main(), captureFixture(), raw(), writeEvent()

### Community 236 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 237 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 238 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.08
Nodes (22): Evidence, Pattern: a grader reports executed and unexecuted cases separately, Summary, The Pattern, Evidence, Pattern: a thin CLI keeps every guard in the library, Summary, The Pattern (+14 more)

### Community 239 - ".claude/agents/architect.md"
Cohesion: 0.20
Nodes (7): Architecture Decision Records (ADRs), Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Red Flags, Scalability Plan, Your Role

### Community 240 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 241 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 242 - ".project/status.md"
Cohesion: 0.11
Nodes (13): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps, Active pitches, /cooldown due now (31 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped) (+5 more)

### Community 243 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 244 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 245 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.13
Nodes (27): Activity, AgentKind, boundedText(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver, claudeActivity(), claudeTurn() (+19 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (74): accountFiles(), bodyHashOf(), groupHashOf(), isGroupPath(), AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+66 more)

### Community 248 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "spawnSync"
Cohesion: 0.07
Nodes (34): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Leased, leaseFor() (+26 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (36): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALL_TIMEOUT_MS, CALLS, cli(), Context (+28 more)

### Community 255 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 256 - "flow-render.mts"
Cohesion: 0.12
Nodes (30): emptyCallout(), inertProse(), Cellish, checked(), count(), explainer(), flatten(), GENERATOR (+22 more)

### Community 257 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "Decision: the 2.64.1 link fix claims only reproduced cases"
Cohesion: 0.18
Nodes (11): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Issue: a static JSON import prints the file before any handler runs, Prevention (+3 more)

### Community 260 - ".claude/skills/resume/SKILL.md"
Cohesion: 0.20
Nodes (5): resume, /resume — Resume a Pitch, Steps, /resume — Resume a Pitch, Steps

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (32): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+24 more)

### Community 262 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 264 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-report.mts"
Cohesion: 0.07
Nodes (51): REASONS, Format, ownsFormat(), PUBLISHED, Rendered, renderFormats(), applyReport(), Chain (+43 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "StatLike"
Cohesion: 0.20
Nodes (7): Existing, Prior, Pinned, PinnedDirectory, Location, Location, StatLike

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 277 - "Parked: 11c-state-request-chain (Track C of 11-state-multi-page)"
Cohesion: 0.29
Nodes (6): Parked: 11c-state-request-chain (Track C of 11-state-multi-page), Problem (still open), Re-shape idea (start here), Reusable from the parked build, Revive when, Why it was parked

### Community 278 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "orca-start.test.mts"
Cohesion: 0.11
Nodes (19): RunOptions, capabilityMutant(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+11 more)

### Community 285 - "Compaction record: readme-split"
Cohesion: 0.22
Nodes (9): Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#followups, Section 5: pitch.md#no-gos, Section 6: pitch.md#rabbit-holes, Section 7: log.md#2026-10-07 (+1 more)

### Community 286 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 287 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 288 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 289 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 290 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 291 - "Optional Orca vendor policy"
Cohesion: 0.15
Nodes (16): claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+8 more)

### Community 292 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 294 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 295 - "Source-review supplement: token-attribution"
Cohesion: 0.25
Nodes (8): Deviations, Historical contradictions, Open followups, Plan and gate decisions, Rabbit holes and risks, Rollout, Source-review supplement: token-attribution, Standing constraints

### Community 296 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 297 - "Audit — 11-state-multi-page (Track B, dependency star map)"
Cohesion: 0.25
Nodes (7): Audit — 11-state-multi-page (Track B, dependency star map), code-reviewer, cross-pitch-conflict-checker, Owner-flagged items, security-reviewer, security-reviewer (cycle 2), test-coverage-checker

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "outcome"
Cohesion: 0.29
Nodes (7): outcome(), docs(), missingSkillIgnoreRules(), Prevention, From the fix-mcp-data-gitignore audit (2026-12-09), P2a-S4 — Outcome-record template + lint, 4.3 Destinations and single ownership (capability 2)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 308 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 309 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 310 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 311 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 312 - "Audit cycles 1–2 — 11-state-multi-page (Track A)"
Cohesion: 0.29
Nodes (6): Audit cycles 1–2 — 11-state-multi-page (Track A), code-reviewer, cross-pitch-conflict-checker, Evidence, security-reviewer, test-coverage-checker

### Community 315 - "orca-start.mts"
Cohesion: 0.12
Nodes (26): ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass(), listPages() (+18 more)

### Community 317 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 320 - ".claude/skills/shape-lite/SKILL.md"
Cohesion: 0.12
Nodes (13): shape-lite, Arguments, Guardrails, Shape Lite, Steps, Transition, When to use, Arguments (+5 more)

### Community 321 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.08
Nodes (23): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+15 more)

### Community 322 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 323 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 325 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 326 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 327 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 328 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 332 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 334 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 340 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 341 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 344 - "Audit cycle 1 — connected-memory-consolidation (P1 and P2a)"
Cohesion: 0.40
Nodes (5): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), Must-fix (blocks /ship), Should-fix (all fixed this cycle, each with a test that fails when the fix is removed)

### Community 345 - "Common Patterns"
Cohesion: 0.50
Nodes (4): Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns

### Community 350 - "Project-Specific Architecture (Example)"
Cohesion: 0.50
Nodes (4): Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Scalability Plan

### Community 354 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 355 - "4. Design recommendations"
Cohesion: 0.17
Nodes (11): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4), 4.6 Graph and /state (capability 5) (+3 more)

### Community 369 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.05
Nodes (41): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 3a — Dependency star map (only when the user asks for it), Step 4 — Validate every page, then deliver, Step 5 — Report (+33 more)

### Community 372 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [2.11.0] - 2026-10-08, [2.21.0] - 2026-10-09, [2.23.0] - 2026-10-16, [2.26.0] - 2026-10-16, [2.28.0] - 2026-10-16, [2.31.0] - 2026-10-17, [2.32.0] - 2026-10-19 (+23 more)

### Community 382 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.03
Nodes (71): node(), Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related (+63 more)

### Community 394 - ".claude/skills/critique/SKILL.md"
Cohesion: 0.09
Nodes (16): Critique, Shape, Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition (+8 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 449 - "toon-machine-data"
Cohesion: 0.08
Nodes (24): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+16 more)

### Community 464 - "Hill chart: 11-state-multi-page (Tracks A and B)"
Cohesion: 0.40
Nodes (4): Hill chart: 11-state-multi-page (Tracks A and B), Hill positions reference, Positions, Stuck-uphill watch

### Community 467 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4189 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4184 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4644 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **135 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `Followups`, `orca-dispatch.mts`, `review-bench.test.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `config-migrate.mts`, `runDirect`, `token-tool.mts`, `mcp-remove.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `skill-vendors.test.mts`, `workspace-report.mts`, `workflow-metrics-state.mts`, `orca-reconcile.test.mts`, `orca-contract.mts`, `orca-eval-grader.test.mts`, `session-ledger.mts`, `config.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `archify-draft.test.mts`, `test-helpers.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `orca-diff-admit.test.mts`, `skill-source.mts`, `flow-report.test.mts`, `graphify-relations.mts`, `createNodeDeps`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `skill-registry.test.mts`, `orca-dispatch.test.mts`, `skill-vendors.mts`, `mcp.test.mts`, `skill-registry.mts`, `setup-validator.mts`, `workflow-doctor.mts`, `workflow-doctor.test.mts`, `config.mts`, `MCP servers: server list and access contract`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-run.test.mts`, `orca-launch-gate.mts`, `project-state.mts`, `browser-runtime.test.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `types.mts`, `consolidation-migrate.test.mts`, `pre-ship-verify.mts`, `config-migrate.test.mts`, `legacy-upgrade.mts`, `node.mts`, `data-file.mts`, `stuck-uphill-detector.mts`, `orca-policy.mts`, `runtime.test.mts`, `facts-project.test.mts`, `migrate.mts`, `facts-project.mts`, `skill-sync.test.mts`, `orca-reconcile.mts`, `orca-launch-gate.test.mts`, `add-skill.mts`, `skill-sync.mts`, `Source-review supplement: state-ai-authoring`, `legacy-upgrade.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `add-skill.test.mts`, `skill-compress-guard.test.mts`, `changelog.mts`, `bundle-sync.mts`, `Event contract`, `workflow-capture.mts`, `pitch-compress.mts`, `spawnSync`, `orca-preflight.mts`, `Compaction record: ts-runtime-injection`, `flow-report.mts`, `orca-start.test.mts`, `Entity: Graphify (knowledge-graph front end)`, `Codex handoff — start here`, `orca-start.mts`, `.project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4189 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md` be split into smaller, more focused modules?**
  _Cohesion score 0.0420899854862119 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.19.1] - 2026-10-08`, `_followups.md`, `[1.1.0] - 2026-09-23`, `[2.58.1] - 2026-11-26`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.79.0] - 2026-12-10`, `[2.24.0] - 2026-10-16`, `[2.47.0] - 2026-10-22`, `[2.35.0] - 2026-10-20`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.8.2] - 2026-09-26`, `[1.2.0] - 2026-09-23`, `[2.19.0] - 2026-10-08`, `[2.22.4] - 2026-10-09`, `[2.4.0] - 2026-09-25`, `[2.31.1] - 2026-10-18`, `[2.30.1] - 2026-10-17`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.72.0] - 2026-12-08`, `[2.15.1] - 2026-10-08`, `[2.46.0] - 2026-10-22`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.48.0] - 2026-10-22`, `[2.31.6] - 2026-10-19`, `[2.13.0] - 2026-10-08`, `[2.40.0] - 2026-10-21`, `[2.44.0] - 2026-10-22`, `[2.42.0] - 2026-10-22`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.50.2] - 2026-11-23`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.56.0] - 2026-11-25`, `[2.59.1] - 2026-11-26`, `[2.1.0] - 2026-09-23`, `[2.64.1] - 2026-11-29`, `[1.1.1] - 2026-09-23`, `[2.73.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.78.1] - 2026-12-10`, `[2.29.0] - 2026-10-17`, `[2.54.0] - 2026-11-24`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.58.0] - 2026-11-26`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.60.0] - 2026-11-27`, `[2.45.1] - 2026-10-22`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[1.2.1] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.22.1] - 2026-10-09`, `[2.10.0] - 2026-10-07`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.31.7] - 2026-10-19`, `[2.22.0] - 2026-10-09`, `[2.38.0] - 2026-10-21`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.43.1] - 2026-10-22`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.62.0] - 2026-11-28`, `[2.66.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.71.0] - 2026-12-08`, `[2.14.0] - 2026-10-08`, `[2.17.0] - 2026-10-08`, `[2.22.2] - 2026-10-09`, `[2.43.0] - 2026-10-22`, `[2.50.0] - 2026-10-23`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.41.0] - 2026-10-22`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.51.0] - 2026-11-23`, `[2.57.0] - 2026-11-25`, `[2.65.1] - 2026-11-30`, `[2.8.3] - 2026-09-26`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.04169787765293383 - nodes in this community are weakly interconnected._