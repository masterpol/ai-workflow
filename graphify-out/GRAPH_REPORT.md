# Graph Report - ai-workflow-portable  (2026-12-09)

## Corpus Check
- 834 files · ~970,550 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 9127 nodes · 18499 edges · 473 communities (342 shown, 131 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 953 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `83c2d78c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- mcp.mts
- README.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- token-report.mts
- Followups
- orca-dispatch.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- config-migrate.mts
- mcp-registry.mts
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
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- graphify.mts
- oexLock
- Eval Harness Skill
- Eval Harness Skill
- FsDeps
- validUsage
- workspace-report.mts
- Observability Rules
- Performance Rules
- .project/knowledge/decisions/opencode-agent-id-comes-from-the-installed-agent-list.md
- orca-diff-admit.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- project-state.mts
- facts-sql.mts
- mcp.test.mts
- /setup — Project Setup & Context Generation
- add-skill.test.mts
- Pattern: a generated-report writer owns only what carries its marker
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- mcp-install.mts
- mcp-sync.mts
- Decision: how `/pitch-compress` decides a deletion is safe
- Compaction record: bundle-sync-marker-fix
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)
- orca-eval-grader.mts
- flow-report.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- orca-start.mts
- review-bench.test.mts
- Compaction record: state-quoted-fonts
- Knowledge Graph
- Knowledge Graph
- index.md
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- session-ledger.mts
- facts-gather.mts
- semver-range.mts
- Portable skill defaults: retained design and verification
- /sync — Sync Tasks with Notion
- Security Reviewer
- orca-start.test.mts
- test-helpers.mts
- resolvePhaseContext
- facts-gather.test.mts
- token-tool.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- _followups.md
- createFactsGather
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- installed-upgrade.test.mts
- bundle-sync.mts
- missing
- PitchCompressApi
- setup-validator.mts
- spawnSync
- TokenToolError
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- migrate.mts
- skill-defaults.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- orca-launch-gate.mts
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- mcp-json-entry.test.mts
- mcp-vendors.mts
- Source-review supplement: runner-aware-runtime-boundary-validator
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- sync
- browser-runtime.test.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- recordEvent
- Compaction record: readme-split
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- orca-preflight.mts
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- Phase 4: Ship
- types.mts
- .claude/agents/architect.md
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- orca-eval-grader.test.mts
- orca-assign.mts
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- opencode-plugin.test.mts
- orca-start-codex-hook.mts
- data-file.mts
- token-consumption.ts
- runDirect
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- flow-report.test.mts
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- skill-vendors.mts
- opencode-service.mts
- Eval Harness
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- facts-project.mts
- consolidation-migrate.mts
- skill-source.mts
- orca-reconcile.test.mts
- orca-apply.mts
- Issue: Title
- Pattern: Title
- writeReport
- .claude/agents/cross-pitch-conflict-checker.md
- Compaction record: orca-vendor-dispatch
- /test-strategy — Smart Testing
- code
- Phase 2: Build
- skill-sync.mts
- Issue: Title
- Pattern: Title
- Project Kickoff
- connected-memory-consolidation
- .claude/agents/eval-regression-projector.md
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- Decision Title
- facts-ci.mts
- Steps
- Phase 5: Cooldown
- .claude/skills/changelog/SKILL.md
- Entity: Graphify (knowledge-graph front end)
- Compaction record: workflow-usage-metrics
- ADR-NNNN: [Decision Title]
- MCP servers: server list and access contract
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- token-report.test.mts
- opencode.json
- RuntimeDeps
- .cursor/agents/code-reviewer.md
- legacy-upgrade.mts
- makeSync
- project-state.test.mts
- Decision Title
- Activities (in order)
- State
- Lossless projection in replace-style upserts
- Exit criteria per scope (machine-checkable)
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- workspace-report.test.mts
- Build Error Resolver
- .claude/skills/workflow-doctor/SKILL.md
- .claude/agents/knowledge-historian.md
- State
- /search — Search Project Knowledge
- Build Error Resolver
- Project Kickoff
- Source-review supplement: workflow-usage-capture
- .claude/agents/test-coverage-checker.md
- changelog.mts
- skill-compress-guard.test.mts
- Source-review supplement: token-time-report
- Steps
- Source-review supplement: fix-orca-dispatch-resume-gate
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- Testing Rules
- Architectural Principles
- config-migrate.test.mts
- Compaction record: orca-vendor-reconcile
- .claude/agents/cross-pitch-projector.md
- Source-review supplement: workflow-usage-state
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- OpenCode + Orca Handoff
- files
- .claude/skills/eval-harness/SKILL.md
- Phase 1: Plan
- transcript-usage.mts
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- isSupportedVersion
- Pitch Compress
- Source-review supplement: instruction-compression
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- Architectural Boundaries
- orca-contract.test.mts
- Codex Orca coordinator parity: retained source evidence
- .claude/skills/checkpoint/SKILL.md
- Metrics report dimensions: retained source detail
- Compaction record: orca-vendor-reconcile-integration
- Source-review supplement: orca-vendor-foundation
- workflow-capture.mts
- pitch-compress.mts
- Instance-managed skills
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- workflow-contracts.test.mts
- Runs
- Pitch: connected-memory-consolidation
- Status
- .claude/skills/shape/SKILL.md
- toon-data.mts
- Ship pitch
- pitch-archive.test.mts
- Review Checklist
- skill-registry.test.mts
- Done Work
- [2.22.1] - 2026-10-09
- Event contract
- Pitch Compress
- project/records/shipped/_template.md
- Eval Workflow
- [2.16.0] - 2026-10-08
- Eval Workflow
- flow-render.mts
- Plan: connected-memory-consolidation
- [2.16.2] - 2026-10-08
- SETUP — Portable AI Development Workflow
- [2.26.0] - 2026-10-16
- Shipped: connected-process-graph
- standalone
- [2.24.0] - 2026-10-16
- Feature: [Feature Name]
- [2.28.0] - 2026-10-16
- Grader Types
- Integration Patterns
- createNodeDeps
- Grader Types
- Integration Patterns
- Ship pitch
- Bundle default skills
- Source-review supplement: path-safety-hardening
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- Pitch: 12-ccusage-token-tracking
- [2.40.0] - 2026-10-21
- Project state report: retained source detail
- [2.41.0] - 2026-10-22
- /impact — Impact Analysis
- [2.47.0] - 2026-10-22
- Internationalization (i18n) Rules
- Source-review supplement: test-execution-performance
- Live runs: state-ai-authoring
- [2.54.0] - 2026-11-24
- Pitch: workflow-v3-rollout
- [2.62.0] - 2026-11-28
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Rollout readiness: workflow-v3-rollout
- [2.31.5] - 2026-10-18
- [2.64.1] - 2026-11-29
- AGENTS.md
- Critique
- /fix — Bug-Fix Entry
- Shipped: consolidation-schemas
- Shipped: installed-sync
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- transact
- Shape Lite
- Source-review supplement: vendor-model-toon
- Collector robustness: retained implementation history
- Shipped: legacy-upgrade
- orca-vendors.md
- Architecture Context
- [2.8.6] - 2026-09-28
- Closing criteria requiring an owner decision
- [2.8.2] - 2026-09-26
- Pitch compaction: retained delivery and safety history
- .claude/agents/i18n-checker.md
- .claude/skills/setup-validator/SKILL.md
- [2.8.3] - 2026-09-26
- Shape Lite
- Product Context
- .project/context/README.md
- Knowledge Index
- Source-review supplement: state-ai-authoring
- Source-review supplement: ts-runtime-injection
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Source-review supplement: workflow-usage-metrics
- .claude/skills/pitch-compress/SKILL.md
- [2.32.0] - 2026-10-19
- 4. Design recommendations
- [2.8.4] - 2026-09-26
- knowledge
- Source-review supplement: orca-role-pools
- /fix — Bug-Fix Entry
- .cursor/agents/ux-reviewer.md
- Pitch: 11-state-multi-page
- Compaction record: fix-workflow-runner-env
- validateReport
- PitchArchiveApi
- [2.31.6] - 2026-10-19
- .claude/agents/appetite-auditor.md
- [2.18.0] - 2026-10-08
- Compaction record: ts-runtime-injection
- skillDirOfPhase
- [2.0.0] - 2026-09-23
- [2.11.1] - 2026-10-08
- Portable skill installation: retained source history
- docs-links.mts
- Ship knowledge extraction and incident triage
- Setup Validator
- [2.13.0] - 2026-10-08
- Codex handoff — start here
- consolidation
- Hill chart: 12-ccusage-token-tracking (Track A)
- [2.19.0] - 2026-10-08
- [2.8.5] - 2026-09-26
- Testing
- Architecture Review Process
- [2.20.0] - 2026-10-08
- Audit cycles 1–2 — 11-state-multi-page (Track A)
- Changelog
- .claude/agents/skeptic.md
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- .claude/skills/switch/SKILL.md
- node.mts
- [2.43.0] - 2026-10-22
- [2.31.0] - 2026-10-17
- [2.42.0] - 2026-10-22
- Status
- [2.1.0] - 2026-09-23
- Source-review supplement: orca-vendor-orchestration
- [1.1.1] - 2026-09-23
- [2.17.0] - 2026-10-08
- [2.31.3] - 2026-10-18
- [2.22.4] - 2026-10-09
- [2.29.0] - 2026-10-17
- [2.30.1] - 2026-10-17
- [2.37.0] - 2026-10-20
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- [2.23.0] - 2026-10-16
- .project/records/shipped/_template.md
- [2.30.0] - 2026-10-17
- [2.50.1] - 2026-10-23
- [2.36.0] - 2026-10-20
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- [2.48.0] - 2026-10-22
- [2.45.1] - 2026-10-22
- [2.11.0] - 2026-10-08
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.38.0] - 2026-10-21
- [2.50.3] - 2026-11-23
- [2.50.2] - 2026-11-23
- [2.63.0] - 2026-11-28
- [2.53.0] - 2026-11-24
- [2.52.1] - 2026-11-24
- [2.58.1] - 2026-11-26
- ClockDeps
- [2.47.1] - 2026-10-22
- [2.0.1] - 2026-09-23
- [2.12.0] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.18.1] - 2026-10-08
- [2.14.0] - 2026-10-08
- [2.16.1] - 2026-10-08
- [2.56.0] - 2026-11-25
- [2.10.0] - 2026-10-07
- [2.22.2] - 2026-10-09
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.46.0] - 2026-10-22
- [2.21.0] - 2026-10-09
- [2.22.0] - 2026-10-09
- [2.51.0] - 2026-11-23
- Bundle Sync
- Critique
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.35.1] - 2026-10-20
- [2.43.1] - 2026-10-22
- [2.49.0] - 2026-10-23
- [2.59.1] - 2026-11-26
- [2.66.0] - 2026-12-08
- [2.55.0] - 2026-11-25
- [2.58.0] - 2026-11-26
- [2.67.0] - 2026-12-08
- usage-log.md
- [2.68.0] - 2026-12-08
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- [2.73.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- [2.34.0] - 2026-10-19
- Source-review supplement: shape-lite
- metrics-lock.mts
- [2.65.0] - 2026-11-30
- [2.50.0] - 2026-10-23
- [2.8.0] - 2026-09-25
- Hill chart: {slug}
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.59.2] - 2026-11-26
- [2.59.3] - 2026-11-27
- [2.60.0] - 2026-11-27
- [2.22.3] - 2026-10-09
- [2.44.0] - 2026-10-22
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 194 edges
2. `Changelog` - 129 edges
3. `createNodeDeps()` - 126 edges
4. `createTestDeps()` - 124 edges
5. `Followups` - 104 edges
6. `tempFixture()` - 99 edges
7. `main()` - 82 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 64 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Solution sketch (breadboard)` --references--> `resolvePhaseContext()`  [INFERRED]
  .project/pitches/12-ccusage-token-tracking/pitch.md → ai-framework/hooks/scripts/token-consumption.mts
- `Deviations` --references--> `transcriptTokens()`  [INFERRED]
  .project/records/legacy-upgrades/token-attribution.md → ai-framework/hooks/scripts/token-consumption.mts
- `Follow-ups and historical limits` --references--> `convertV2()`  [INFERRED]
  .project/records/legacy-upgrades/orca-role-pools.md → ai-framework/scripts/config-migrate.mts
- `Historical contradictions` --references--> `convertV2()`  [INFERRED]
  .project/records/legacy-upgrades/orca-role-pools.md → ai-framework/scripts/config-migrate.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts

## Import Cycles
- None detected.

## Communities (473 total, 131 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.14
Nodes (15): Created, defaultDeps(), fromBase64(), Journal, LINK_UNSUPPORTED, OwnedRecord, PathContext, PreparedOperation (+7 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (103): Ownership ledger: `.project/mcp/managed.json`, absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult (+95 more)

### Community 2 - "README.md"
Cohesion: 0.04
Nodes (47): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, MCP servers: which vendor can reach what, One source, every vendor, What you get, Bundle-only checks (+39 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (37): Add Skill, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context (+29 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (61): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+53 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (76): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+68 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (56): ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished(), defaultDeps() (+48 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.06
Nodes (67): addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), blankDimensions(), blankFlows() (+59 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (58): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+50 more)

### Community 10 - "main"
Cohesion: 0.07
Nodes (82): isBundleSetup(), hasRawHook(), hooksDir(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData() (+74 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.09
Nodes (40): main(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, createReports() (+32 more)

### Community 12 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (51): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Consequences, Context (+43 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (52): assertPinned(), buildModel(), convertV2(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory() (+44 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (62): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+54 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.07
Nodes (44): breakdowns(), bundleFile(), codexModels(), Count, decoder, ENV_ALWAYS, ENV_VENDOR_DIRS, FailureCode (+36 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (34): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+26 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (44): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups (+36 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (44): Cost, MESSAGES, RunOptions, UsageRow, Vendor, VENDORS, addCost(), addRow() (+36 more)

### Community 25 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.04
Nodes (45): shape-lite, Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically, Consequences (+37 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (58): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+50 more)

### Community 27 - "oexLock"
Cohesion: 0.08
Nodes (32): ConfigMigration, oexLock(), registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), tempPath(), wxRename(), readLegacyFile() (+24 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "FsDeps"
Cohesion: 0.03
Nodes (69): Call, Entry, fakeHost(), project(), testDeps, tmpdir(), toon(), captureSettings() (+61 more)

### Community 31 - "validUsage"
Cohesion: 0.26
Nodes (23): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+15 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.13
Nodes (28): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+20 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - ".project/knowledge/decisions/opencode-agent-id-comes-from-the-installed-agent-list.md"
Cohesion: 0.05
Nodes (38): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson, Summary (+30 more)

### Community 36 - "orca-diff-admit.test.mts"
Cohesion: 0.06
Nodes (28): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+20 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (77): usageState(), nativeAt(), scenario(), activityKey(), add(), addRecord(), addRow(), addSummary() (+69 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (31): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+23 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.15
Nodes (20): buildSnapshot(), byteLength(), ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract(), GENERATE_TIMEOUT_MS (+12 more)

### Community 41 - "project-state.mts"
Cohesion: 0.14
Nodes (29): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+21 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.06
Nodes (36): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+28 more)

### Community 43 - "mcp.test.mts"
Cohesion: 0.05
Nodes (31): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), VENDOR_BY_COMMAND (+23 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "add-skill.test.mts"
Cohesion: 0.07
Nodes (31): afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here, IGNORE_RULES (+23 more)

### Community 46 - "Pattern: a generated-report writer owns only what carries its marker"
Cohesion: 0.06
Nodes (28): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+20 more)

### Community 47 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.04
Nodes (42): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Evidence (+34 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (56): How to improve this flow, Token Consumption, buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor() (+48 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (95): applyInstall(), McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode, applyRemovals() (+87 more)

### Community 50 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.04
Nodes (47): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+39 more)

### Community 51 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.18
Nodes (13): SCHEMA_VERSION, apply(), at(), capture(), credited(), event(), interval(), minutes() (+5 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.09
Nodes (25): CASE_STATUS, CaseSpec, Context, Criterion, Dataset, deps, Evidence, Files (+17 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.05
Nodes (70): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+62 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (76): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+68 more)

### Community 56 - "Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)"
Cohesion: 0.03
Nodes (68): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+60 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (68): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+60 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.13
Nodes (31): REASONS, Format, renderFormats(), applyReport(), Chain, Collected, collectSources(), failure() (+23 more)

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.12
Nodes (26): ADD_SKILL, applyWith(), assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git() (+18 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.10
Nodes (21): Compaction record: orca-vendor-foundation, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 13: deviations.md#d2-portable-fixture-assertions, Section 14: deviations.md#d3-cohesive-policy-module, Section 15: deviations.md#d4-conservative-runtime-proof, Section 16: log.md#s1-test-review, Section 17: log.md#s2-boundary-and-evidence-review (+13 more)

### Community 62 - "orca-start.mts"
Cohesion: 0.11
Nodes (26): Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass() (+18 more)

### Community 63 - "review-bench.test.mts"
Cohesion: 0.09
Nodes (26): Fake, Call, ProbeCall, CANARY, checkGitScenario(), Env, Fake, git() (+18 more)

### Community 64 - "Compaction record: state-quoted-fonts"
Cohesion: 0.10
Nodes (18): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26 (+10 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "index.md"
Cohesion: 0.04
Nodes (76): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: how Orca starts automatically on workflow phases, Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run (+68 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.09
Nodes (22): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+14 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (39): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+31 more)

### Community 71 - "session-ledger.mts"
Cohesion: 0.22
Nodes (21): appendLedgerRow(), exact(), isVendor(), lastContext(), LEDGER_MAX_BYTES, LedgerEvent, LedgerRow, lstatOrNull() (+13 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.07
Nodes (36): Pages (pitch `11-state-multi-page`), Depth, INERT, Limits, REPORT_DIRECTORY, AGENT_PHASES, Answer, buildMap() (+28 more)

### Community 73 - "semver-range.mts"
Cohesion: 0.07
Nodes (41): engineRange, versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit() (+33 more)

### Community 74 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "orca-start.test.mts"
Cohesion: 0.10
Nodes (22): MAX_OUTPUT_BYTES, RunOptions, capabilityMutant(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env (+14 more)

### Community 78 - "test-helpers.mts"
Cohesion: 0.03
Nodes (98): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+90 more)

### Community 79 - "resolvePhaseContext"
Cohesion: 0.12
Nodes (21): isRealPitchDirectory(), leafCount(), leastRecentPitch(), resolveFlow(), resolvePhaseContext(), routedTo(), staysUnderRoot(), From token-attribution (2026-10-19) (+13 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.08
Nodes (23): Facts, STATUSES, api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote() (+15 more)

### Community 81 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (25): LedgerSpan, CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor() (+17 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.05
Nodes (61): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+53 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "_followups.md"
Cohesion: 0.02
Nodes (99): State, Reports, Structure, Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary (+91 more)

### Community 85 - "createFactsGather"
Cohesion: 0.21
Nodes (24): How it is run here, Run it, createFactsGather(), buildPages(), clean(), cli(), explainer(), gather() (+16 more)

### Community 86 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.04
Nodes (56): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+48 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.19
Nodes (17): baseline(), command(), deps, durableHashes(), exists(), flags, git(), legacyText() (+9 more)

### Community 88 - "bundle-sync.mts"
Cohesion: 0.10
Nodes (20): BaseLookup, colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest, NextStep (+12 more)

### Community 89 - "missing"
Cohesion: 0.08
Nodes (21): Manage MCP, Entry fingerprints, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>` (09b track A2b), `sync`: preview of adopt and remove (09b track A2a), Dispatch core (opt-in, library only), missing(), Adopt and remove (sync) (+13 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.14
Nodes (31): bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), CursorReport, defaultLibs (+23 more)

### Community 92 - "spawnSync"
Cohesion: 0.06
Nodes (29): fixture(), run(), flags, repo, script, testDeps, tmpdir(), CLI (+21 more)

### Community 93 - "TokenToolError"
Cohesion: 0.16
Nodes (22): assertCcusageArgv(), buildCcusageArgs(), ccusageEnv(), checkDestination(), cString(), defaultFetchBytes(), fetchAndUnpack(), findBinary() (+14 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.11
Nodes (30): MAX_ACCESS_BYTES, bunProbe, CaptureGroup, captureMiswirings, captureWiring(), Check, checks(), contractCheck() (+22 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "migrate.mts"
Cohesion: 0.32
Nodes (12): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), REFERENCES, regular() (+4 more)

### Community 97 - "skill-defaults.mts"
Cohesion: 0.08
Nodes (29): CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, extractInvocationArg() (+21 more)

### Community 98 - "config.mts"
Cohesion: 0.05
Nodes (66): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, errorCode(), expectBoolean() (+58 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (40): checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount, FileRef (+32 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.17
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 103 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (24): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+16 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "orca-launch-gate.mts"
Cohesion: 0.09
Nodes (29): BriefResult, buildWorkerEnv(), CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json, LaunchDecision (+21 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.08
Nodes (51): Assignment, DispatchOptions, dispatchWithRetries(), RUN_ID_PATTERN, report(), bad(), CliError, collectInput() (+43 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "mcp-json-entry.test.mts"
Cohesion: 0.07
Nodes (48): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+40 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.05
Nodes (83): buildCheck(), runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig (+75 more)

### Community 112 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (47): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult, dropHubTargets() (+39 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "sync"
Cohesion: 0.16
Nodes (16): Beyond the core pipeline, The pipeline, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), find(), sync(), 09b-manage-mcp — shipped 2026-12-09, Summary (+8 more)

### Community 117 - "browser-runtime.test.mts"
Cohesion: 0.11
Nodes (24): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+16 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "recordEvent"
Cohesion: 0.14
Nodes (29): activeContext, applyTranscript(), boundedId(), boundedName(), bundleDefaultMode(), contextLive(), currentCavemanMode(), field() (+21 more)

### Community 121 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "orca-preflight.mts"
Cohesion: 0.08
Nodes (34): Probe child process policy, absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE, defaultDeps() (+26 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (60): settleWithoutEvidence(), authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+52 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.06
Nodes (51): main(), discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs() (+43 more)

### Community 130 - ".claude/agents/architect.md"
Cohesion: 0.05
Nodes (31): Architecture Decision Records (ADRs), Backend Patterns, Common Patterns, Current Architecture, Data Patterns, Frontend Patterns, Functional Requirements, Key Design Decisions (+23 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.13
Nodes (28): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+20 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "orca-eval-grader.test.mts"
Cohesion: 0.07
Nodes (29): DispatchOutcome, dispatchScope(), needsOutcome(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport, GraderLibraries (+21 more)

### Community 136 - "orca-assign.mts"
Cohesion: 0.27
Nodes (13): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+5 more)

### Community 137 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.08
Nodes (25): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Follow-up: make the gate tolerate the next update (2.51.2), Issue: an Orca CLI upgrade silently changed output the launch gate parses, Prevention (+17 more)

### Community 138 - "opencode-plugin.test.mts"
Cohesion: 0.11
Nodes (12): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+4 more)

### Community 139 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 140 - "data-file.mts"
Cohesion: 0.07
Nodes (49): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do, candidates(), checkJsonValue(), dataFileErrorCodes (+41 more)

### Community 141 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 142 - "runDirect"
Cohesion: 0.12
Nodes (23): prompt(), evaluateLaunch(), isWorkerContext(), resolveExecutable(), runDirect(), Decision, Fix / rule, Summary (+15 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.09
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

### Community 149 - "flow-report.test.mts"
Cohesion: 0.07
Nodes (38): adapterDeps(), FakeNet, here, Holder, LOCK_MODULE, runtimeDir, startAdapterHolder(), startHolder() (+30 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.14
Nodes (22): CiFacts, DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit() (+14 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.20
Nodes (12): api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put(), readSqlWith() (+4 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "skill-vendors.mts"
Cohesion: 0.10
Nodes (22): projectVendors(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+14 more)

### Community 155 - "opencode-service.mts"
Cohesion: 0.21
Nodes (14): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+6 more)

### Community 156 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 157 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.10
Nodes (43): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+35 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (49): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+41 more)

### Community 161 - "skill-source.mts"
Cohesion: 0.12
Nodes (24): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+16 more)

### Community 162 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.08
Nodes (38): AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, ensureParents(), entryPaths() (+30 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "writeReport"
Cohesion: 0.09
Nodes (23): ownedDraft(), readPinned(), writeReport(), FactsError, receiptFor(), Hill chart: 11-state-multi-page (Track A), Hill positions reference, Positions (+15 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 169 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 170 - "code"
Cohesion: 0.12
Nodes (17): code(), Contract check, Surviving Orca updates, page(), docs(), P2a-S4 — Outcome-record template + lint, 4.3 Destinations and single ownership (capability 2), Audit triage (+9 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.05
Nodes (50): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+42 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 176 - "connected-memory-consolidation"
Cohesion: 0.11
Nodes (12): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts (+4 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.03
Nodes (59): Decision: shared compaction recovery context and trusted directories, Consequences, Decision, Decision: how the runtime boundary is validated, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause (+51 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.16
Nodes (18): CI_DIR, CI_LIMITS, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow(), fit() (+10 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 183 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 184 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.15
Nodes (12): Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities, Summary (+4 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 187 - "MCP servers: server list and access contract"
Cohesion: 0.07
Nodes (34): ids(), ok(), claude(), Access data: `.project/mcp/access.json`, `check`: probes, `connect` (09b track B2), Fix table, `list --json` (+26 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.13
Nodes (15): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Knowledge and followups, Limits and open items (+7 more)

### Community 191 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 192 - "opencode.json"
Cohesion: 0.14
Nodes (12): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, agent (+4 more)

### Community 193 - "RuntimeDeps"
Cohesion: 0.11
Nodes (28): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+20 more)

### Community 194 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (43): projectNames(), readProjectBytes(), readProjectText(), destinationPath(), destinationRefusal(), apply(), ApplyOptions, approvedSources() (+35 more)

### Community 196 - "makeSync"
Cohesion: 0.15
Nodes (37): argValue(), classify(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep() (+29 more)

### Community 197 - "project-state.test.mts"
Cohesion: 0.15
Nodes (18): MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), bundle, bundleSetup, copyInstalledFiles(), copySourceFolder() (+10 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "State"
Cohesion: 0.33
Nodes (6): State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 5 — Report, What this skill never touches

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "Exit criteria per scope (machine-checkable)"
Cohesion: 0.17
Nodes (11): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: 12-ccusage-token-tracking — Track A (add ccusage beside the old collector), Risks (inherited from pitch rabbit holes and critique), S1 — Pinned install + ignore rule + doctor, S2 — Spike, S3 — Hardened runner + parser (+3 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (14): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+6 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 206 - "workspace-report.test.mts"
Cohesion: 0.16
Nodes (15): base, capture(), git(), gitEnv, gitOk(), localReport(), lstatSync(), marker() (+7 more)

### Community 207 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 208 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 209 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 210 - "State"
Cohesion: 0.33
Nodes (6): State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 5 — Report, What this skill never touches

### Community 211 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 212 - "Build Error Resolver"
Cohesion: 0.15
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 213 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 214 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.18
Nodes (11): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Rollout check, Scope and contract, Shaping origin and part B, Source-review supplement: workflow-usage-capture (+3 more)

### Community 215 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 216 - "changelog.mts"
Cohesion: 0.24
Nodes (16): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+8 more)

### Community 217 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 218 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 221 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.13
Nodes (16): Alternatives Considered, Consequences, Context, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status (+8 more)

### Community 222 - "Testing Rules"
Cohesion: 0.18
Nodes (11): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features, Testing Rules (+3 more)

### Community 223 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 224 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+4 more)

### Community 225 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Source-review supplement: workflow-usage-state"
Cohesion: 0.13
Nodes (16): FsConstants, recordDroppedCapture(), memoryLease(), From workflow-usage-state (2026-10-20), Audit triage, Contract and code, Design decisions, Deviations from plan (+8 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (16): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+8 more)

### Community 229 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 230 - "files"
Cohesion: 0.13
Nodes (14): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+6 more)

### Community 232 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.06
Nodes (33): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Context (+25 more)

### Community 235 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 236 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 237 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 238 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.04
Nodes (65): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences (+57 more)

### Community 239 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 240 - "orca-contract.test.mts"
Cohesion: 0.19
Nodes (12): CONTRACT_MAX_BYTES, SNAPSHOT_PATH, COMMON, deps, Entry, fake(), live(), ok() (+4 more)

### Community 241 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 242 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 243 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 244 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 245 - "Source-review supplement: orca-vendor-foundation"
Cohesion: 0.25
Nodes (8): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Section 12: deviations.md#d1-explicit-orca-opt-in

### Community 246 - "workflow-capture.mts"
Cohesion: 0.07
Nodes (45): LEDGER_FILE, Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+37 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (77): accountFiles(), bodyHashOf(), groupHashOf(), isGroupPath(), AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+69 more)

### Community 248 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 255 - ".claude/skills/shape/SKILL.md"
Cohesion: 0.07
Nodes (23): Shape, Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use (+15 more)

### Community 256 - "toon-data.mts"
Cohesion: 0.10
Nodes (36): DATA_GRAMMAR_VERSION, DATA_HEADER, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+28 more)

### Community 257 - "Ship pitch"
Cohesion: 0.25
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 258 - "pitch-archive.test.mts"
Cohesion: 0.29
Nodes (13): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read() (+5 more)

### Community 259 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 260 - "skill-registry.test.mts"
Cohesion: 0.14
Nodes (6): Operation, RegistryContext, require, shim, testDeps, withKill()

### Community 261 - "Done Work"
Cohesion: 0.07
Nodes (29): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+21 more)

### Community 263 - "Event contract"
Cohesion: 0.22
Nodes (9): Bounds and failures, Event contract, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+1 more)

### Community 264 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.09
Nodes (33): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE() (+25 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 275 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 277 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "createNodeDeps"
Cohesion: 0.04
Nodes (51): defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), __dirname, memoryDeps() (+43 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 285 - "Bundle default skills"
Cohesion: 0.25
Nodes (8): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification

### Community 286 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 287 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.08
Nodes (24): Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: a missing tracked file is not an undeleted deletion, Prevention (+16 more)

### Community 288 - "Pitch: 12-ccusage-token-tracking"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 12-ccusage-token-tracking, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 290 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 292 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 294 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 295 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 296 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (26): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, COLLECTOR, FakeRun (+18 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 308 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 309 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 310 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 311 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 312 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 315 - "transact"
Cohesion: 0.36
Nodes (13): acquire(), cleanup(), codeOf(), json(), messageOf(), mkdirParents(), notWritten(), recover() (+5 more)

### Community 316 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 317 - "Source-review supplement: vendor-model-toon"
Cohesion: 0.18
Nodes (11): Built, unsupportedVersion(), ConfigModel, ModelEntry, Build incidents, Design decisions, Historical contradictions, Historical limits (+3 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 320 - "orca-vendors.md"
Cohesion: 0.03
Nodes (45): Audit, Critique, fix, setup, Ship pitch, test-strategy, ui-design, Approval criteria (+37 more)

### Community 321 - "Architecture Context"
Cohesion: 0.29
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 323 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 325 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 326 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 329 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 330 - "Product Context"
Cohesion: 0.33
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 332 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (40 entries, 40 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (85 entries), Knowledge Index, Patterns (70 entries), Traversal

### Community 333 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.25
Nodes (8): Audit cycle 1, Follow-ups and limits, Historical contradictions, Live harness and matrix, Review rounds, Source-review supplement: state-ai-authoring, Standing constraints, What shipped

### Community 334 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 338 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 341 - "4. Design recommendations"
Cohesion: 0.17
Nodes (11): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4), 4.6 Graph and /state (capability 5) (+3 more)

### Community 343 - "knowledge"
Cohesion: 0.07
Nodes (26): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+18 more)

### Community 344 - "Source-review supplement: orca-role-pools"
Cohesion: 0.18
Nodes (11): Critique findings, Follow-ups and historical limits, Historical contradictions, Incidents, Knowledge and lessons, No-gos and resolved rabbit holes, Problem and owner decisions, Shipped scope (+3 more)

### Community 345 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 346 - ".cursor/agents/ux-reviewer.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 347 - "Pitch: 11-state-multi-page"
Cohesion: 0.20
Nodes (9): Bet decision, Critique findings, Decisions for the owner, No-gos (this pitch), Pitch: 11-state-multi-page, Problem, Rabbit holes, Solution sketch (breadboard) (+1 more)

### Community 348 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 349 - "validateReport"
Cohesion: 0.36
Nodes (8): criteriaOf(), fixture(), problemsAfter(), sha(), validateReport(), vectorSha(), dataset(), Audit and verification history

### Community 352 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 354 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 355 - "skillDirOfPhase"
Cohesion: 0.48
Nodes (7): cursor(), diskFiles(), loadingProblems(), mutate(), orcaBlock(), wrappers(), skillDirOfPhase()

### Community 359 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 360 - "docs-links.mts"
Cohesion: 0.23
Nodes (13): anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf(), main() (+5 more)

### Community 361 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 362 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 364 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 365 - "consolidation"
Cohesion: 0.13
Nodes (15): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), Bundle Sync, Next steps (what a sync cannot do for the project) (+7 more)

### Community 366 - "Hill chart: 12-ccusage-token-tracking (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 12-ccusage-token-tracking (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 369 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 370 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 372 - "Audit cycles 1–2 — 11-state-multi-page (Track A)"
Cohesion: 0.25
Nodes (7): Audit cycles 1–2 — 11-state-multi-page (Track A), code-reviewer, cross-pitch-conflict-checker, Evidence, Findings, security-reviewer, test-coverage-checker

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.2.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.15.1] - 2026-10-08, [2.2.0] - 2026-09-23, [2.31.1] - 2026-10-18, [2.31.7] - 2026-10-19, [2.35.0] - 2026-10-20 (+23 more)

### Community 374 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 377 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 378 - "node.mts"
Cohesion: 0.08
Nodes (14): boundedClose(), cleanupError(), closedChildren, nodeNet, ownedChildren, pendingChildPids(), posixGroupIsRunning(), ProcessGroupInspection (+6 more)

### Community 382 - "Status"
Cohesion: 0.29
Nodes (7): Active pitches, /cooldown due now (25 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Status

### Community 384 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 436 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 437 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 462 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 463 - "metrics-lock.mts"
Cohesion: 0.15
Nodes (15): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+7 more)

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4192 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4187 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4650 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **131 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `Followups`, `orca-dispatch.mts`, `token-consumption.mts`, `pitch-archive.mts`, `main`, `workflow-metrics-report.mts`, `config-migrate.mts`, `mcp-registry.mts`, `token-tool.mts`, `mcp-remove.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `FsDeps`, `workspace-report.mts`, `orca-diff-admit.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `project-state.mts`, `mcp.test.mts`, `add-skill.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `orca-start.mts`, `review-bench.test.mts`, `index.md`, `orca-run.test.mts`, `graphify-relations.mts`, `session-ledger.mts`, `facts-gather.mts`, `orca-start.test.mts`, `test-helpers.mts`, `token-tool.test.mts`, `orca-dispatch.test.mts`, `bundle-sync.mts`, `setup-validator.mts`, `spawnSync`, `workflow-doctor.test.mts`, `migrate.mts`, `skill-defaults.mts`, `config.mts`, `orca-launch-gate.mts`, `orca-run.mts`, `mcp-json-entry.test.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `browser-runtime.test.mts`, `orca-preflight.mts`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `orca-eval-grader.test.mts`, `orca-start-codex-hook.mts`, `data-file.mts`, `orca-policy.mts`, `flow-report.test.mts`, `facts-project.test.mts`, `skill-vendors.mts`, `opencode-service.mts`, `facts-project.mts`, `consolidation-migrate.mts`, `skill-source.mts`, `orca-apply.mts`, `skill-sync.mts`, `Entity: Graphify (knowledge-graph front end)`, `MCP servers: server list and access contract`, `legacy-upgrade.mts`, `project-state.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `workspace-report.test.mts`, `changelog.mts`, `skill-compress-guard.test.mts`, `config-migrate.test.mts`, `transcript-usage.mts`, `orca-contract.test.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `skill-registry.test.mts`, `Event contract`, `createNodeDeps`, `token-consumption.test.mts`, `Compaction record: ts-runtime-injection`, `docs-links.mts`, `Codex handoff — start here`, `node.mts`, `metrics-lock.mts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4192 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Why does `Followups` connect `Followups` to `mcp.mts`, `orca-dispatch.mts`, `flow-render.mts`, `runDirect`, `createNodeDeps`, `skill-vendors.mts`, `FsDeps`, `orca-diff-admit.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `orca-evidence.mts`, `orca-start.mts`, `test-helpers.mts`, `resolvePhaseContext`, `orca-dispatch.test.mts`, `_followups.md`, `bundle-sync.mts`, `config-migrate.test.mts`, `config.mts`, `Source-review supplement: workflow-usage-state`, `orca-launch-gate.mts`, `mcp-json-entry.test.mts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.03717948717948718 - nodes in this community are weakly interconnected._