# Graph Report - ai-workflow-portable  (2026-12-09)

## Corpus Check
- 816 files · ~940,395 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8856 nodes · 17846 edges · 476 communities (344 shown, 132 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 926 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a39e4af8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- mcp.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- token-report.mts
- Followups
- orca-dispatch.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- skill-vendors.mts
- config-migrate.mts
- mcp-registry.mts
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- mcp.test.mts
- Context Management
- Coding Standards
- mcp-remove.mts
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- config.test.mts
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- graphify.mts
- orca-eval-grader.test.mts
- Eval Harness Skill
- Eval Harness Skill
- runtime.test.mts
- workflow-metrics-state.mts
- workspace-report.mts
- Observability Rules
- Performance Rules
- mcp-json-entry.test.mts
- runDirect
- CI/CD & Deployment Rules
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- orca-diff-admit.mts
- orca-contract.mts
- project-state.mts
- facts-sql.mts
- Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered
- /setup — Project Setup & Context Generation
- validUsage
- Pattern: git run against a worker's tree executes worker code unless every command is guarded
- _followups.md
- mcp-install.mts
- mcp-sync.mts
- workflow-doctor.mts
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- .project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md
- orca-eval-grader.mts
- flow-report.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- orca-start.mts
- skill-source.mts
- toon-data.mts
- Knowledge Graph
- Knowledge Graph
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- browser-runtime.test.mts
- facts-pages.mts
- orca-reconcile.mts
- Portable skill defaults: retained design and verification
- /sync — Sync Tasks with Notion
- Security Reviewer
- orca-preflight.mts
- test-helpers.mts
- Source-review supplement: token-attribution
- facts-gather.test.mts
- Issue: a leftover OpenCode service stalls the workflow doctor
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- MCP servers: server list and access contract
- createFactsGather
- README.md
- installed-upgrade.test.mts
- bundle-sync.mts
- skill-defaults.mts
- PitchCompressApi
- setup-validator.mts
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- orca-launch-gate.mts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- migrate.mts
- skill-defaults.test.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- /impact — Impact Analysis
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- semver-range.mts
- mcp-vendors.mts
- Source-review supplement: runner-aware-runtime-boundary-validator
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- sync
- Source-review supplement: agent-model-sweep
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- orca-reconcile.test.mts
- Compaction record: readme-split
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- facts-sql.test.mts
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- Phase 4: Ship
- types.mts
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- graphify.test.mts
- config-migrate.test.mts
- Decision: how `/pitch-compress` decides a deletion is safe
- missing
- fail
- data-file.mts
- token-consumption.ts
- Architectural Boundaries
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- orca-start.test.mts
- metrics-lock.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- orca-start-codex-hook.mts
- spawnSync
- Eval Harness
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- facts-project.mts
- consolidation-migrate.mts
- createNodeDeps
- legacy-upgrade.mts
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Plan: 11-state-multi-page (Track A)
- .claude/agents/cross-pitch-conflict-checker.md
- Compaction record: orca-vendor-dispatch
- /test-strategy — Smart Testing
- orca-assign.mts
- Phase 2: Build
- connected-memory-consolidation
- Issue: Title
- Pattern: Title
- Compaction record: bundle-sync-marker-fix
- validateOrca
- .claude/agents/eval-regression-projector.md
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- Decision Title
- AGENTS.md
- Steps
- .claude/skills/cooldown/SKILL.md
- .claude/skills/changelog/SKILL.md
- opencode-plugin.test.mts
- Compaction record: workflow-usage-metrics
- ADR-NNNN: [Decision Title]
- Optional Orca vendor policy
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- token-report.test.mts
- pitch-archive.test.mts
- AGENTS.md
- .cursor/agents/code-reviewer.md
- writeMcpSection
- makeSync
- Review Checklist
- Decision Title
- Activities (in order)
- FsDeps
- Lossless projection in replace-style upserts
- usableShape
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- skill-sync.mts
- Build Error Resolver
- .claude/agents/architect.md
- .claude/agents/knowledge-historian.md
- Source-review supplement: workflow-usage-capture
- /search — Search Project Knowledge
- Build Error Resolver
- Project Kickoff
- toon-convert.test.mts
- .claude/agents/test-coverage-checker.md
- changelog.test.mts
- docs-links.mts
- Feature: [Feature Name]
- Steps
- Source-review supplement: fix-orca-dispatch-resume-gate
- .claude/agents/skeptic.md
- Internationalization (i18n) Rules
- Codex Orca coordinator parity: retained source evidence
- .claude/skills/switch/SKILL.md
- Compaction record: orca-vendor-reconcile
- .claude/agents/cross-pitch-projector.md
- RuntimeDeps
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- OpenCode + Orca Handoff
- .claude/skills/critique/SKILL.md
- .claude/skills/eval-harness/SKILL.md
- Phase 1: Plan
- transcript-usage.mts
- post-edit-check.mts
- StatLike
- Pitch Compress
- Source-review supplement: instruction-compression
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- Phase 5: Cooldown
- Source-review supplement: state-fragment-sanitizer
- index.md
- Source-review supplement: test-execution-performance
- Source-review supplement: orca-role-pools
- .claude/skills/checkpoint/SKILL.md
- Source-review supplement: token-time-report
- workflow-capture.mts
- pitch-compress.mts
- Instance-managed skills
- Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text
- AI-Assisted Development Workflow
- workflow-contracts.test.mts
- Runs
- Pitch: connected-memory-consolidation
- Pitch: {slug}
- Compaction record: state-quoted-fonts
- State report
- Ship pitch
- Source-review supplement: toon-machine-data
- Metrics report dimensions: retained source detail
- Compaction record: orca-vendor-reconcile-integration
- Done Work
- [2.22.1] - 2026-10-09
- Workflow usage metrics
- Pitch Compress
- project/records/shipped/_template.md
- Eval Workflow
- Status
- Eval Workflow
- flow-render.mts
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- isSupportedVersion
- SETUP — Portable AI Development Workflow
- [2.26.0] - 2026-10-16
- Shipped: connected-process-graph
- standalone
- consolidation
- Compaction record: fix-workflow-runner-env
- Shape
- Grader Types
- Integration Patterns
- skill-vendors.test.mts
- Grader Types
- Integration Patterns
- knowledge
- Bundle default skills
- Source-review supplement: path-safety-hardening
- PitchArchiveApi
- Ledger
- Shape
- Project state report: retained source detail
- Compaction record: ts-runtime-injection
- Ship pitch
- .claude/agents/i18n-checker.md
- [2.35.0] - 2026-10-20
- Bundle Sync
- Live runs: state-ai-authoring
- Codex handoff — start here
- Pitch: workflow-v3-rollout
- Critique
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Rollout readiness: workflow-v3-rollout
- [2.31.5] - 2026-10-18
- Setup Validator
- Hill chart: 11-state-multi-page (Track A)
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- Shape Lite
- Architecture Context
- bundle-sync-marker-fix
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- Source-review supplement: ts-runtime-injection
- Pitch compaction: retained delivery and safety history
- Project Kickoff
- Collector robustness: retained implementation history
- Portable skill installation: retained source history
- legacy-upgrades/instruction-compression.md
- .claude/skills/setup-validator/SKILL.md
- [2.8.6] - 2026-09-28
- .now
- [2.8.1] - 2026-09-25
- report
- Workflow variants
- Architectural Principles
- [2.8.3] - 2026-09-26
- Critique
- Shape Lite
- .project/context/README.md
- Architectural Principles
- Source-review supplement: state-ai-authoring
- /fix — Bug-Fix Entry
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Product Context
- Knowledge Index
- [2.32.0] - 2026-10-19
- Issue: Orca collect refuses a path that dispatch authorized
- [2.8.4] - 2026-09-26
- Source-review supplement: workflow-usage-metrics
- Architecture Review Process
- Bundle Sync
- System Design Checklist
- /fix — Bug-Fix Entry
- Architecture Review Process
- System Design Checklist
- .cursor/agents/ux-reviewer.md
- [2.31.6] - 2026-10-19
- .claude/agents/appetite-auditor.md
- [2.18.0] - 2026-10-08
- Source-review supplement: fix-instruction-conflicts
- Stack Context
- [2.0.0] - 2026-09-23
- [2.11.1] - 2026-10-08
- files
- Source-review supplement: independent-rereview-catch-up
- Source-review supplement: orca-vendor-orchestration
- Source-review supplement: state-quoted-fonts
- [2.13.0] - 2026-10-08
- Common Patterns
- Project-Specific Architecture (Example)
- Source-review supplement: native-safety-feasibility
- [2.19.0] - 2026-10-08
- [2.8.5] - 2026-09-26
- main
- Pitch: 11-state-multi-page
- [2.20.0] - 2026-10-08
- [1.1.0] - 2026-09-23
- Changelog
- .claude/skills/pitch-compress/SKILL.md
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [2.16.0] - 2026-10-08
- node.mts
- [2.43.0] - 2026-10-22
- [2.31.0] - 2026-10-17
- [2.42.0] - 2026-10-22
- [2.16.2] - 2026-10-08
- [2.1.0] - 2026-09-23
- [2.24.0] - 2026-10-16
- [2.28.0] - 2026-10-16
- [2.40.0] - 2026-10-21
- [2.31.3] - 2026-10-18
- [2.41.0] - 2026-10-22
- [2.29.0] - 2026-10-17
- [2.30.1] - 2026-10-17
- [2.37.0] - 2026-10-20
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- [2.47.0] - 2026-10-22
- .project/records/shipped/_template.md
- [2.54.0] - 2026-11-24
- [2.50.1] - 2026-10-23
- [2.15.1] - 2026-10-08
- [2.62.0] - 2026-11-28
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- [2.48.0] - 2026-10-22
- [2.31.1] - 2026-10-18
- [2.11.0] - 2026-10-08
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.38.0] - 2026-10-21
- [2.50.3] - 2026-11-23
- [2.50.2] - 2026-11-23
- [2.63.0] - 2026-11-28
- [1.2.0] - 2026-09-23
- [2.52.1] - 2026-11-24
- [2.64.0] - 2026-11-28
- Status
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
- [2.64.1] - 2026-11-29
- [2.46.0] - 2026-10-22
- [2.21.0] - 2026-10-09
- [2.22.0] - 2026-10-09
- [2.51.0] - 2026-11-23
- [2.31.7] - 2026-10-19
- [2.57.0] - 2026-11-25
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
- [2.59.0] - 2026-11-26
- usage-log.md
- [2.68.0] - 2026-12-08
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- [2.71.0] - 2026-12-08
- [2.72.0] - 2026-12-08
- [2.73.0] - 2026-12-08
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- [2.34.0] - 2026-10-19
- Source-review supplement: shape-lite
- [2.65.0] - 2026-11-30
- [2.50.0] - 2026-10-23
- Rule: workflow-only data that agents load starts as TOON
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
1. `RuntimeDeps` - 189 edges
2. `Changelog` - 128 edges
3. `createNodeDeps()` - 126 edges
4. `createTestDeps()` - 119 edges
5. `Followups` - 104 edges
6. `tempFixture()` - 95 edges
7. `main()` - 77 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 62 edges
10. `FsDeps` - 57 edges

## Surprising Connections (you probably didn't know these)
- `Deviations` --references--> `transcriptTokens()`  [INFERRED]
  .project/records/legacy-upgrades/token-attribution.md → ai-framework/hooks/scripts/token-consumption.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Positions` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/hill.md → ai-framework/scripts/facts-gather.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (476 total, 132 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (34): acquire(), cleanup(), codeOf(), Created, fromBase64(), Journal, json(), LINK_UNSUPPORTED (+26 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (98): ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite, addVendorFindings() (+90 more)

### Community 2 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (77): State, Reports, Structure, Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary (+69 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.03
Nodes (57): Add Skill, Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References (+49 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (60): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+52 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (73): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+65 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (59): ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished(), defaultDeps() (+51 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.05
Nodes (84): activeContext, addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), applyTranscript() (+76 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (57): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+49 more)

### Community 10 - "main"
Cohesion: 0.14
Nodes (51): isBundleSetup(), hasRawHook(), hooksDir(), loadConfig(), inspectWorkflowEnv(), main(), absolute(), checkAgent() (+43 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.07
Nodes (52): FsConstants, main(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell (+44 more)

### Community 12 - "skill-vendors.mts"
Cohesion: 0.10
Nodes (25): projectVendors(), context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults (+17 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (46): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+38 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (58): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, Doc, ENV_NAME (+50 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "mcp.test.mts"
Cohesion: 0.05
Nodes (36): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), setup() (+28 more)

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
Cohesion: 0.25
Nodes (7): Architecture Decision Records (ADRs), Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns, Red Flags, Your Role

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (44): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups (+36 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (73): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+65 more)

### Community 24 - "config.test.mts"
Cohesion: 0.07
Nodes (30): REGISTRY_NAME, errorCodes, inspectConfig(), isHeldConfigLock(), MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE (+22 more)

### Community 25 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.08
Nodes (27): Consequences, Decision, Decision: how the runtime boundary is validated, Issue: guard tests can fail for the wrong reason, Issue: rounding a remaining budget to zero disables subprocess cancellation, Pattern: the tool that verifies independence must itself be independently verified, Related Patterns, Summary (+19 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (39): DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), FrontmatterValue, GITIGNORE_BLOCK, Graph, GRAPH_FILE, GraphEdge (+31 more)

### Community 27 - "orca-eval-grader.test.mts"
Cohesion: 0.08
Nodes (27): DispatchOutcome, dispatchScope(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport, GraderLibraries, HOSTILE_SUMMARY_CASE (+19 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "runtime.test.mts"
Cohesion: 0.04
Nodes (54): Call, Entry, fakeHost(), project(), testDeps, tmpdir(), toon(), captureSettings() (+46 more)

### Community 31 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (68): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+60 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (42): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+34 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "mcp-json-entry.test.mts"
Cohesion: 0.07
Nodes (47): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+39 more)

### Community 36 - "runDirect"
Cohesion: 0.09
Nodes (26): prompt(), defaultDeps(), evaluateLaunch(), isWorkerContext(), readInstalledAgents(), runDirect(), ProcDeps, Decision (+18 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.06
Nodes (34): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+26 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (29): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+21 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (33): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+25 more)

### Community 41 - "project-state.mts"
Cohesion: 0.07
Nodes (49): manifest(), toon(), BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES (+41 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered"
Cohesion: 0.04
Nodes (62): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Consequences, Decision, Decision: how token metrics record and report vendor, model, agent, effort and skill, References (+54 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "validUsage"
Cohesion: 0.23
Nodes (25): count(), date(), installedVersion(), keysAre(), leavesWithin(), normalizeEvent(), object(), scopeKey() (+17 more)

### Community 46 - "Pattern: git run against a worker's tree executes worker code unless every command is guarded"
Cohesion: 0.07
Nodes (24): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Fix and rule, How it was missed (+16 more)

### Community 47 - "_followups.md"
Cohesion: 0.03
Nodes (49): shape-lite, Ship pitch, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Consequences, Decision: how Orca starts automatically on workflow phases, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca` (+41 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (59): How to improve this flow, Token Consumption, applyInstall(), buildInstall(), clean(), codexArgs(), compare(), deriveId() (+51 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (91): McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode, applyRemovals(), applySync() (+83 more)

### Community 50 - "workflow-doctor.mts"
Cohesion: 0.12
Nodes (18): Workflow Doctor, buildList(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow() (+10 more)

### Community 51 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.06
Nodes (28): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+20 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.08
Nodes (32): usageState(), blankState(), name(), SCHEMA_VERSION, apply(), at(), capture(), credited() (+24 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (78): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+70 more)

### Community 56 - ".project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md"
Cohesion: 0.17
Nodes (11): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Fix and rule, Issue: a host added a built-in `/ship`, and the workflow's command of the same name stopped loading, Symptom, Pattern: remove a renamed bundle file automatically only when its bytes are ones you shipped (+3 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.08
Nodes (64): agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare(), complete() (+56 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.15
Nodes (27): captureFixture(), state(), Format, ownsFormat(), renderFormats(), applyReport(), Collected, collectSources() (+19 more)

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.13
Nodes (26): ADD_SKILL, assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git(), installSkill() (+18 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "orca-start.mts"
Cohesion: 0.09
Nodes (33): buildWorkerEnv(), Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env (+25 more)

### Community 63 - "skill-source.mts"
Cohesion: 0.13
Nodes (22): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+14 more)

### Community 64 - "toon-data.mts"
Cohesion: 0.19
Nodes (17): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeObject(), EncodeOutcome, hasLoneSurrogate(), Header (+9 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.09
Nodes (19): Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary, Issue: a `node --test` child started from inside a test inherits `NODE_TEST_CONTEXT` (+11 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.05
Nodes (43): apply(), bytes(), FsOverrides, full(), generations(), historyText, leaf, NAMES (+35 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.09
Nodes (37): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+29 more)

### Community 71 - "browser-runtime.test.mts"
Cohesion: 0.12
Nodes (23): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+15 more)

### Community 72 - "facts-pages.mts"
Cohesion: 0.12
Nodes (19): AGENT_PHASES, Answer, buildMap(), createWorkflowPages(), agents(), incident(), runbookDocs(), DirFs (+11 more)

### Community 73 - "orca-reconcile.mts"
Cohesion: 0.15
Nodes (22): AdmittedWorker, GIT_HARDENING, WorktreeRef, ATTEMPT_PREFIX, AttemptResult, AttemptState, CHECK_DEFINITIONS, CheckResult (+14 more)

### Community 74 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "orca-preflight.mts"
Cohesion: 0.06
Nodes (41): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE (+33 more)

### Community 78 - "test-helpers.mts"
Cohesion: 0.03
Nodes (98): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+90 more)

### Community 79 - "Source-review supplement: token-attribution"
Cohesion: 0.18
Nodes (15): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Deviations (+7 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.07
Nodes (31): Depth, Fact, Facts, INERT, Limits, PAGE_DRAFTS, REPORT_DIRECTORY, Status (+23 more)

### Community 81 - "Issue: a leftover OpenCode service stalls the workflow doctor"
Cohesion: 0.10
Nodes (19): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention (+11 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (55): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+47 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "MCP servers: server list and access contract"
Cohesion: 0.15
Nodes (17): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only, Reading rules, `recover` (+9 more)

### Community 85 - "createFactsGather"
Cohesion: 0.21
Nodes (24): createFactsGather(), buildPages(), clean(), cli(), explainer(), gather(), label(), ownedDraft() (+16 more)

### Community 86 - "README.md"
Cohesion: 0.04
Nodes (53): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing (+45 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.16
Nodes (20): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+12 more)

### Community 88 - "bundle-sync.mts"
Cohesion: 0.10
Nodes (21): BaseLookup, colors, commandFailure(), Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, main() (+13 more)

### Community 89 - "skill-defaults.mts"
Cohesion: 0.12
Nodes (19): CATALOG, CatalogEntry, catalogJson, CliOptions, defaultDeps(), defaultRegistry, DefaultReport, isRecord() (+11 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (32): MAX_LEDGER_BYTES, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), CursorReport (+24 more)

### Community 92 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.22
Nodes (9): Exemptions, Failure mode this prevents, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists (+1 more)

### Community 93 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (23): BriefResult, CONTROL, Env, InstalledAgentsOptions, Json, LaunchDecision, launcherAcceptable(), LaunchOptions (+15 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (29): bunProbe, CaptureGroup, captureMiswirings, captureWiring(), Check, checks(), contractCheck(), discoverMcpVendors() (+21 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "migrate.mts"
Cohesion: 0.25
Nodes (15): ConfigMigration, addMissingHooks(), Change, EntryMigration, FILES, groupScripts(), isRecord(), migrateHooks() (+7 more)

### Community 97 - "skill-defaults.test.mts"
Cohesion: 0.11
Nodes (11): BUNDLE, Canonical, Check, Checks, doctorFixtureSkip, { externalSkillReport }, Fake, here (+3 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (43): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, engineValidators, errorCode(), FORBIDDEN_KEYS, heldLocks, indentOf() (+35 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (46): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS (+38 more)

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

### Community 106 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.09
Nodes (50): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+42 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "semver-range.mts"
Cohesion: 0.07
Nodes (43): engineRange, versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit() (+35 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.05
Nodes (83): absentWithLegacy(), runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig (+75 more)

### Community 112 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (46): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult, dropHubTargets() (+38 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "sync"
Cohesion: 0.21
Nodes (13): Beyond the core pipeline, The pipeline, Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), Ownership ledger: `.project/mcp/managed.json`, `sync`: preview of adopt and remove (09b track A2a), find() (+5 more)

### Community 117 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "orca-reconcile.test.mts"
Cohesion: 0.13
Nodes (11): CATALOG, complete(), deps, ENV, Fixture, git(), read(), stateOf() (+3 more)

### Community 121 - "Compaction record: readme-split"
Cohesion: 0.22
Nodes (9): Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#followups, Section 5: pitch.md#no-gos, Section 6: pitch.md#rabbit-holes, Section 7: log.md#2026-10-07 (+1 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.18
Nodes (11): Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit, Section 3: SHIPPED.md#no-gos-and-documentation, Section 4: SHIPPED.md#knowledge-and-remaining-work, Section 5: SHIPPED.md#delivery, Section 6: pitch.md#no-gos (+3 more)

### Community 125 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (63): settleWithoutEvidence(), authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+55 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.07
Nodes (37): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+29 more)

### Community 130 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.05
Nodes (44): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+36 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.14
Nodes (26): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+18 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "graphify.test.mts"
Cohesion: 0.11
Nodes (19): buildGraph(), extractTitle(), extractWikiLinks(), parseFrontmatter(), RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree() (+11 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.08
Nodes (17): BACKUP_DIR, main(), STATE_FILE, after(), capture(), deps, LEGACY, MCP_TOON (+9 more)

### Community 137 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.03
Nodes (64): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+56 more)

### Community 138 - "missing"
Cohesion: 0.09
Nodes (19): Manage MCP, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>` (09b track A2b), Dispatch core (opt-in, library only), missing(), Adopt and remove (sync), Connect, Guardrails (+11 more)

### Community 139 - "fail"
Cohesion: 0.21
Nodes (14): encodeData(), fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey() (+6 more)

### Community 140 - "data-file.mts"
Cohesion: 0.13
Nodes (28): candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult, errno() (+20 more)

### Community 141 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 142 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.05
Nodes (50): OpenCode agent id, request ids and releasing workers, boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath() (+42 more)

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

### Community 149 - "orca-start.test.mts"
Cohesion: 0.11
Nodes (18): MAX_OUTPUT_BYTES, RunOptions, base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+10 more)

### Community 150 - "metrics-lock.mts"
Cohesion: 0.15
Nodes (15): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+7 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 155 - "spawnSync"
Cohesion: 0.05
Nodes (47): adapterDeps(), FakeNet, here, Holder, LOCK_MODULE, runtimeDir, startAdapterHolder(), startHolder() (+39 more)

### Community 156 - "Eval Harness"
Cohesion: 0.12
Nodes (15): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+7 more)

### Community 157 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (41): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+33 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (48): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+40 more)

### Community 161 - "createNodeDeps"
Cohesion: 0.05
Nodes (47): defaultDeps(), BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry() (+39 more)

### Community 162 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (44): projectNames(), readProjectBytes(), readProjectText(), legacyEntries(), destinationPath(), destinationRefusal(), apply(), ApplyOptions (+36 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.10
Nodes (34): AdmittedEntry, applyAdmitted(), ApplyResult, ensureParents(), entryPaths(), ENV_ALLOWLIST, errorCode(), Fail (+26 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Plan: 11-state-multi-page (Track A)"
Cohesion: 0.13
Nodes (14): Exit criteria per scope (machine-checkable, ≥1 per scope), Facts found at /plan that shape the scopes, Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan, Plan: 11-state-multi-page (Track A), S0 — Spike: Archify multi-page navigation (+6 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 169 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 170 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 172 - "connected-memory-consolidation"
Cohesion: 0.05
Nodes (34): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes, 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Incident dispositions (+26 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.17
Nodes (12): Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 176 - "validateOrca"
Cohesion: 0.20
Nodes (15): unsupportedVersion(), defaultOrca(), expectBoolean(), expectInteger(), expectString(), expectStringArray(), isRecord(), ModelEntry (+7 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (41): _comment, $schema, Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms (+33 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 183 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 184 - "opencode-plugin.test.mts"
Cohesion: 0.07
Nodes (24): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+16 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 187 - "Optional Orca vendor policy"
Cohesion: 0.10
Nodes (22): claude(), Fix table, Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution (+14 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 191 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 192 - "pitch-archive.test.mts"
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.13
Nodes (13): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 194 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 195 - "writeMcpSection"
Cohesion: 0.32
Nodes (7): mcpBlockLines(), validateMcp(), writeMcpSection(), Build notes worth knowing before changing this code, How it is safe, Summary, MCP ids that read as TOON literals are refused late

### Community 196 - "makeSync"
Cohesion: 0.18
Nodes (31): argValue(), classify(), codeOf(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths() (+23 more)

### Community 197 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "FsDeps"
Cohesion: 0.05
Nodes (24): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+16 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (14): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+6 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 206 - "skill-sync.mts"
Cohesion: 0.04
Nodes (70): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+62 more)

### Community 207 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 208 - ".claude/agents/architect.md"
Cohesion: 0.20
Nodes (7): Architecture Decision Records (ADRs), Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Red Flags, Scalability Plan, Your Role

### Community 209 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 210 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.17
Nodes (12): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Plan and event mapping, Rollout check, Scope and contract, Shaping origin and part B (+4 more)

### Community 211 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 212 - "Build Error Resolver"
Cohesion: 0.15
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 213 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 214 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (15): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+7 more)

### Community 215 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 216 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 217 - "docs-links.mts"
Cohesion: 0.31
Nodes (10): anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf(), main() (+2 more)

### Community 218 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 221 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 222 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 223 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 224 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 225 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "RuntimeDeps"
Cohesion: 0.17
Nodes (20): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+12 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (16): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+8 more)

### Community 229 - "OpenCode + Orca Handoff"
Cohesion: 0.18
Nodes (11): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+3 more)

### Community 232 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "post-edit-check.mts"
Cohesion: 0.20
Nodes (11): check(), fileUrl(), loadTypescript(), main(), Plain, resolveMain(), Fake, projectWithTypescript() (+3 more)

### Community 235 - "StatLike"
Cohesion: 0.20
Nodes (8): Existing, Chain, Prior, Pinned, PinnedDirectory, Location, Location, StatLike

### Community 236 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 237 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 238 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.04
Nodes (52): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention (+44 more)

### Community 239 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 240 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 241 - "index.md"
Cohesion: 0.02
Nodes (133): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives (+125 more)

### Community 242 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 243 - "Source-review supplement: orca-role-pools"
Cohesion: 0.09
Nodes (23): Built, convertV2(), ConfigModel, Why, Critique findings, Follow-ups and historical limits, Historical contradictions, Incidents (+15 more)

### Community 244 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 245 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.07
Nodes (44): resolvePhaseContext(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+36 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (71): AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf(), commitLedger() (+63 more)

### Community 248 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 249 - "Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text"
Cohesion: 0.28
Nodes (9): extractInvocationArg(), resolveMode(), Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text, Prevention, Related, Root Cause, Solution, Summary (+1 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.18
Nodes (11): Adaptive confirmation gate, AI-Assisted Development Workflow, Confirmation gate philosophy, Hill chart, Multi-pitch parallel work (first-class), Phase details, Pipeline, Pitch folder layout (+3 more)

### Community 251 - "workflow-contracts.test.mts"
Cohesion: 0.11
Nodes (15): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, auditRequirements() (+7 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 255 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 256 - "State report"
Cohesion: 0.20
Nodes (10): Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report (+2 more)

### Community 257 - "Ship pitch"
Cohesion: 0.25
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 258 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 259 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 260 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 261 - "Done Work"
Cohesion: 0.07
Nodes (29): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+21 more)

### Community 263 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 264 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 267 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.09
Nodes (33): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE() (+25 more)

### Community 270 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.05
Nodes (35): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass (+27 more)

### Community 271 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Shipped: connected-process-graph"
Cohesion: 0.05
Nodes (41): Approval and closure, Approval and closure, Approval and closure, Approval and closure, Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2c.approved.toon), Approval receipt (p2d.approved.toon) (+33 more)

### Community 275 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 276 - "consolidation"
Cohesion: 0.25
Nodes (8): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), P2d-S2 — `bundle-sync` next steps and doctor, P2d-S3 — Installed-project upgrade fixture (end to end)

### Community 277 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.12
Nodes (14): Acknowledged items and verification limits, Audit provenance, Implementation and fixture lessons, Source-review supplement: fix-workflow-runner-env, Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 278 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (28): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+20 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "knowledge"
Cohesion: 0.10
Nodes (20): Knowledge Graph, knowledge(), outcome(), docs(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, P2a-S4 — Outcome-record template + lint (+12 more)

### Community 285 - "Bundle default skills"
Cohesion: 0.25
Nodes (8): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification

### Community 286 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 289 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 290 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 291 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 292 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 293 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 295 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 296 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 297 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (29): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, CLI, COLLECTOR (+21 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 308 - "Hill chart: 11-state-multi-page (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 11-state-multi-page (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 309 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.05
Nodes (37): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary (+29 more)

### Community 310 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 311 - "Architecture Context"
Cohesion: 0.29
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 312 - "bundle-sync-marker-fix"
Cohesion: 0.33
Nodes (4): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, bundle-sync-marker-fix

### Community 315 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 316 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 317 - "Project Kickoff"
Cohesion: 0.17
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 320 - "legacy-upgrades/instruction-compression.md"
Cohesion: 0.03
Nodes (45): Audit, fix, setup, test-strategy, ui-design, Approval criteria, Confidence-Based Filtering, Hard rules (always apply, no exceptions) (+37 more)

### Community 321 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 325 - "report"
Cohesion: 0.47
Nodes (3): RegistryApi, report, runtimeStatus()

### Community 326 - "Workflow variants"
Cohesion: 0.33
Nodes (6): Big-batch feature (full pipeline), Bug fix, Hotfix, Lite shape (small task or user rejection), Small-batch feature (light pipeline, fewer gates), Workflow variants

### Community 327 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 329 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 330 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 332 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 333 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.20
Nodes (9): Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Review rounds, Source-review supplement: state-ai-authoring, Standing constraints (+1 more)

### Community 334 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 338 - "Product Context"
Cohesion: 0.33
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 339 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (40 entries, 40 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (85 entries), Knowledge Index, Patterns (70 entries), Traversal

### Community 341 - "Issue: Orca collect refuses a path that dispatch authorized"
Cohesion: 0.33
Nodes (6): Issue: Orca collect refuses a path that dispatch authorized, Prevention, Root Cause, Solution, Summary, Symptoms

### Community 343 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 344 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 345 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 346 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 347 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 348 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 349 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 350 - ".cursor/agents/ux-reviewer.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 352 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 354 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 355 - "Stack Context"
Cohesion: 0.40
Nodes (5): Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 359 - "files"
Cohesion: 0.13
Nodes (14): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+6 more)

### Community 360 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 361 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 362 - "Source-review supplement: state-quoted-fonts"
Cohesion: 0.40
Nodes (5): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts

### Community 364 - "Common Patterns"
Cohesion: 0.50
Nodes (4): Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns

### Community 365 - "Project-Specific Architecture (Example)"
Cohesion: 0.50
Nodes (4): Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Scalability Plan

### Community 366 - "Source-review supplement: native-safety-feasibility"
Cohesion: 0.50
Nodes (4): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility

### Community 369 - "main"
Cohesion: 0.67
Nodes (3): cli(), main(), messageOf()

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.08
Nodes (25): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the draft, Step 4 — Validate and render with Archify, Step 5 — Report, What this skill never touches (+17 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.1.1] - 2026-09-23, [1.2.1] - 2026-09-23, [2.17.0] - 2026-10-08, [2.22.4] - 2026-10-09, [2.23.0] - 2026-10-16, [2.2.0] - 2026-09-23, [2.30.0] - 2026-10-17 (+23 more)

### Community 378 - "node.mts"
Cohesion: 0.05
Nodes (31): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+23 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 415 - "Status"
Cohesion: 0.29
Nodes (7): Active pitches, /cooldown due now (25 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Status

### Community 462 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 473 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.40
Nodes (5): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4118 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4113 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4563 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **132 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `Followups`, `orca-dispatch.mts`, `token-consumption.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `skill-vendors.mts`, `config-migrate.mts`, `mcp-registry.mts`, `mcp.test.mts`, `mcp-remove.mts`, `review-bench.mts`, `config.test.mts`, `graphify.mts`, `orca-eval-grader.test.mts`, `runtime.test.mts`, `workflow-metrics-state.mts`, `workspace-report.mts`, `mcp-json-entry.test.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `project-state.mts`, `mcp-install.mts`, `mcp-sync.mts`, `workflow-doctor.mts`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `orca-start.mts`, `skill-source.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `browser-runtime.test.mts`, `orca-reconcile.mts`, `orca-preflight.mts`, `test-helpers.mts`, `facts-gather.test.mts`, `orca-dispatch.test.mts`, `MCP servers: server list and access contract`, `bundle-sync.mts`, `skill-defaults.mts`, `setup-validator.mts`, `orca-launch-gate.mts`, `workflow-doctor.test.mts`, `migrate.mts`, `skill-defaults.test.mts`, `config.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `graphify.test.mts`, `config-migrate.test.mts`, `data-file.mts`, `orca-policy.mts`, `orca-start.test.mts`, `metrics-lock.mts`, `facts-project.test.mts`, `orca-start-codex-hook.mts`, `spawnSync`, `facts-project.mts`, `consolidation-migrate.mts`, `createNodeDeps`, `legacy-upgrade.mts`, `orca-apply.mts`, `opencode-plugin.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `skill-sync.mts`, `toon-convert.test.mts`, `changelog.test.mts`, `docs-links.mts`, `transcript-usage.mts`, `post-edit-check.mts`, `StatLike`, `index.md`, `workflow-capture.mts`, `pitch-compress.mts`, `workflow-contracts.test.mts`, `skill-vendors.test.mts`, `Compaction record: ts-runtime-injection`, `Codex handoff — start here`, `token-consumption.test.mts`, `report`, `Source-review supplement: state-ai-authoring`, `node.mts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4118 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.0898989898989899 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.44.0] - 2026-10-22`, `[2.19.1] - 2026-10-08`, `_followups.md`, `[2.22.1] - 2026-10-09`, `[2.26.0] - 2026-10-16`, `[2.35.0] - 2026-10-20`, `[2.31.5] - 2026-10-18`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.8.1] - 2026-09-25`, `[2.8.3] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.31.6] - 2026-10-19`, `[2.18.0] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.11.1] - 2026-10-08`, `[2.13.0] - 2026-10-08`, `[2.19.0] - 2026-10-08`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[1.1.0] - 2026-09-23`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.16.0] - 2026-10-08`, `[2.43.0] - 2026-10-22`, `[2.31.0] - 2026-10-17`, `[2.42.0] - 2026-10-22`, `[2.16.2] - 2026-10-08`, `[2.1.0] - 2026-09-23`, `[2.24.0] - 2026-10-16`, `[2.28.0] - 2026-10-16`, `[2.40.0] - 2026-10-21`, `[2.31.3] - 2026-10-18`, `[2.41.0] - 2026-10-22`, `[2.29.0] - 2026-10-17`, `[2.30.1] - 2026-10-17`, `[2.37.0] - 2026-10-20`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.47.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.50.1] - 2026-10-23`, `[2.15.1] - 2026-10-08`, `[2.62.0] - 2026-11-28`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.48.0] - 2026-10-22`, `[2.31.1] - 2026-10-18`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[2.50.3] - 2026-11-23`, `[2.50.2] - 2026-11-23`, `[2.63.0] - 2026-11-28`, `[1.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.64.0] - 2026-11-28`, `[2.47.1] - 2026-10-22`, `[2.0.1] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.14.0] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.56.0] - 2026-11-25`, `[2.10.0] - 2026-10-07`, `[2.22.2] - 2026-10-09`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.64.1] - 2026-11-29`, `[2.46.0] - 2026-10-22`, `[2.21.0] - 2026-10-09`, `[2.22.0] - 2026-10-09`, `[2.51.0] - 2026-11-23`, `[2.31.7] - 2026-10-19`, `[2.57.0] - 2026-11-25`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.35.1] - 2026-10-20`, `[2.43.1] - 2026-10-22`, `[2.49.0] - 2026-10-23`, `[2.59.1] - 2026-11-26`, `[2.66.0] - 2026-12-08`, `[2.55.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.67.0] - 2026-12-08`, `[2.59.0] - 2026-11-26`, `[2.68.0] - 2026-12-08`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.71.0] - 2026-12-08`, `[2.72.0] - 2026-12-08`, `[2.73.0] - 2026-12-08`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.34.0] - 2026-10-19`, `[2.65.0] - 2026-11-30`, `[2.50.0] - 2026-10-23`, `[2.8.0] - 2026-09-25`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.59.2] - 2026-11-26`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.03898989898989899 - nodes in this community are weakly interconnected._