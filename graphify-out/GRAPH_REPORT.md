# Graph Report - pitch-15-build  (2026-12-14)

## Corpus Check
- 912 files · ~1,013,455 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 9097 nodes · 18471 edges · 486 communities (342 shown, 144 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 958 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d6019012`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- mcp.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- index.md
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- Followups
- Source-review supplement: test-execution-performance
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- archify-draft.mts
- config-migrate.mts
- Codex handoff — start here
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- graphify.test.mts
- test-helpers.mts
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- spawnSync
- graphify.mts
- orca-dispatch.mts
- Eval Harness Skill
- .project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md
- Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)
- .project/knowledge/decisions/workspace-report-reads-and-never-acts.md
- workspace-report.mts
- Observability Rules
- Performance Rules
- Pattern: green fixture tests do not prove the real config file loads
- workflow-metrics-state.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- orca-start.test.mts
- facts-sql.mts
- facts-sql.test.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- mcp-remove.mts
- Pattern: local eval data must be gitignored alongside the dataset specs
- mcp-install.mts
- mcp-sync.mts
- state-star-map.mts
- .project/knowledge/issues/a-headless-cli-follows-pwd-not-the-process-cwd.md
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- _followups.md
- orca-eval-grader.mts
- Plan: 14-graph-reference-limit
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- skill-vendors.test.mts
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
- FsDeps
- mcp-json-entry.test.mts
- orca-reconcile.mts
- facts-gather.test.mts
- review-bench.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- createFactsGather
- mcp.test.mts
- semver-range.mts
- toon-data.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- browser-runtime.mts
- stuck-uphill-detector.mts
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
- Compaction record: state-quoted-fonts
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /setup — Project Setup & Context Generation
- mcp-vendors.mts
- sync
- outcome-record.mts
- orca-run.test.mts
- Harness Integration Guide
- Compaction record: fix-workflow-runner-env
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- orca-start-codex-hook.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- validUsage
- mcp-registry.mts
- orca-ledger.mts
- Phase 4: Ship
- types.mts
- Plan
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- connected-memory-consolidation
- Compaction record: orca-vendor-dispatch
- consolidation-migrate.mts
- Architectural Boundaries
- orca-eval-grader.test.mts
- data-file.mts
- installed-upgrade.test.mts
- Plan: 15-prompt-audit-decisions, Track A
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- README.md
- facts-deploy.mts
- Entity: Name
- facts-project.mts
- Compaction record: independent-rereview-catch-up
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- MCP servers: server list and access contract
- RuntimeDeps
- migrate.mts
- Bug: [Short Description]
- createProjectFacts
- bundle-sync.mts
- entry-import.mts
- reconcile
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Steps
- .claude/agents/cross-pitch-conflict-checker.md
- Pitch Compress
- Compaction record: bundle-sync-marker-fix
- plan
- config-migrate.test.mts
- add-skill.mts
- Issue: Title
- Pattern: Title
- Decision: how `/pitch-compress` decides a deletion is safe
- docs-links.mts
- .claude/agents/eval-regression-projector.md
- add-skill.test.mts
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- Build Error Resolver
- .claude/agents/i18n-checker.md
- Compaction record: workflow-usage-metrics
- orca-evidence.test.mts
- Portable skill defaults: retained design and verification
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- writeMcpSection
- Build Error Resolver
- AGENTS.md
- Phase 2: Build
- legacy-upgrade.mts
- makeSync
- .claude/skills/plan/SKILL.md
- Decision Title
- Activities (in order)
- /test-strategy — Smart Testing
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- .claude/agents/test-coverage-checker.md
- validate.test.mts
- orca-apply.test.mts
- ADR-NNNN: [Decision Title]
- workflow-capture.ts
- .claude/skills/changelog/SKILL.md
- Internationalization (i18n) Rules
- workspace-report.test.mts
- workflow-contracts.test.mts
- .cursor/agents/architect.md
- 4. Design recommendations
- .claude/skills/bundle-sync/SKILL.md
- Project Kickoff
- Project Kickoff
- changelog.mts
- Review Checklist
- Pitch Compress
- Ship pitch
- Codex Orca coordinator parity: retained source evidence
- OpenCode + Orca Handoff
- Source-review supplement: state-ai-authoring
- Feature: [Feature Name]
- Bundle Sync
- createTestDeps
- .claude/agents/cross-pitch-projector.md
- orca-reconcile.test.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- pitch-archive.test.mts
- skill-sync.test.mts
- State
- Shipped: consolidation-schemas
- orca-vendors.md
- AGENTS.md
- State
- Shipped: installed-sync
- Shipped: legacy-upgrade
- AI Workflow
- workflow-capture.mts
- Architecture Context
- .claude/agents/planner.md
- Project state report: retained source detail
- Track ship records: connected-memory-consolidation
- Source-review supplement: state-report-redesign
- Compaction record: readme-split
- skill-sync.mts
- pitch-compress.mts
- oexLock
- Activities (in order)
- AI-Assisted Development Workflow
- Optional Orca vendor policy
- Runs
- Pitch: connected-memory-consolidation
- runDirect
- Compaction record: orca-vendor-reconcile-integration
- flow-render.mts
- Instance-managed skills
- Metrics report dimensions: retained source detail
- consolidation
- createNodeDeps
- Done Work
- Status
- [2.58.1] - 2026-11-26
- Status
- project/records/shipped/_template.md
- .cursor/agents/code-reviewer.md
- [2.16.0] - 2026-10-08
- Pitch: 15-prompt-audit-decisions
- flow-report.mts
- Plan: connected-memory-consolidation
- Eval Harness
- SETUP — Portable AI Development Workflow
- node.mts
- /fix — Bug-Fix Entry
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- .claude/agents/eval-runner.md
- Lossless projection in replace-style upserts
- Pitch: 14-graph-reference-limit
- .claude/agents/knowledge-historian.md
- Shape Lite
- files
- Closing criteria requiring an owner decision
- Source-review supplement: workflow-usage-capture
- Source-review supplement: fix-orca-dispatch-resume-gate
- run.py
- Product Context
- Knowledge Index
- Steps
- /impact — Impact Analysis
- .cursor/agents/planner.md
- Shipped: connected-process-graph
- Shipped: 15-prompt-audit-decisions, Track A
- Source-review supplement: shape-lite
- orca-start-hook.test.mts
- Source-review supplement: runner-aware-runtime-boundary-validator
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- Shipped: 14-graph-reference-limit
- Rollout readiness: workflow-v3-rollout
- [2.31.2] - 2026-10-18
- Pitch: {slug}
- Shipped: connected-memory-consolidation
- [2.40.0] - 2026-10-21
- [2.21.0] - 2026-10-09
- Audit: 15-prompt-audit-decisions, Track A
- Shape
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- PitchArchiveApi
- [2.37.0] - 2026-10-20
- Architecture Review Process
- Collector robustness: retained implementation history
- [2.50.3] - 2026-11-23
- /fix — Bug-Fix Entry
- [2.26.0] - 2026-10-16
- .claude/agents/appetite-auditor.md
- [2.55.0] - 2026-11-25
- Deviations: 15-prompt-audit-decisions, Track A
- [2.15.1] - 2026-10-08
- [2.31.0] - 2026-10-17
- [2.22.1] - 2026-10-09
- .claude/agents/skeptic.md
- Phase 1: Plan
- Hill chart: 15-prompt-audit-decisions, Track A
- .project/context/README.md
- .project/knowledge/patterns/warn-text-must-be-self-consistent-with-the-code-it-ships.md
- [2.22.4] - 2026-10-09
- Phase 5: Cooldown
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Source-review supplement: path-safety-hardening
- [2.30.1] - 2026-10-17
- .claude/skills/shape/SKILL.md
- [2.32.0] - 2026-10-19
- [2.8.4] - 2026-09-26
- Plan: {slug}
- [2.36.0] - 2026-10-20
- .claude/skills/critique/SKILL.md
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.72.0] - 2026-12-08
- Audit: 14-graph-reference-limit
- .claude/skills/setup-validator/SKILL.md
- workflow-doctor.mts
- Critique
- workflow-capture.test.mts
- Steps
- code
- [2.47.1] - 2026-10-22
- .cursor/agents/ux-reviewer.md
- [2.59.2] - 2026-11-26
- [2.31.6] - 2026-10-19
- Shape Lite
- orca-diff-admit.test.mts
- [2.13.0] - 2026-10-08
- [2.8.0] - 2026-09-25
- [2.44.0] - 2026-10-22
- [2.43.0] - 2026-10-22
- Ship pitch
- [2.8.5] - 2026-09-26
- Plan
- [2.48.0] - 2026-10-22
- [2.20.0] - 2026-10-08
- Stack Context
- Changelog
- Log: 14-graph-reference-limit
- Source-review supplement: fix-instruction-conflicts
- [2.6.0] - 2026-09-25
- [1.0.0] - 2026-09-23
- Ship knowledge extraction and incident triage
- Source-review supplement: independent-rereview-catch-up
- Portable skill installation: retained source history
- [2.50.2] - 2026-11-23
- [2.59.0] - 2026-11-26
- [2.19.0] - 2026-10-08
- [2.64.1] - 2026-11-29
- ClockDeps
- [2.73.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.78.1] - 2026-12-10
- Hill chart: 14-graph-reference-limit
- [2.9.1] - 2026-10-07
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- Source-review supplement: toon-machine-data
- Evals: 15-prompt-audit-decisions, Track A
- .project/records/shipped/_template.md
- [2.31.1] - 2026-10-18
- Audit cycle 2 — connected-memory-consolidation
- [1.2.1] - 2026-09-23
- [2.11.0] - 2026-10-08
- Hill chart: {slug}
- [2.18.1] - 2026-10-08
- [2.22.5] - 2026-10-09
- [2.31.5] - 2026-10-18
- [2.45.1] - 2026-10-22
- [2.31.4] - 2026-10-18
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.8.6] - 2026-09-28
- [2.42.0] - 2026-10-22
- [2.54.0] - 2026-11-24
- [2.48.1] - 2026-10-22
- [2.56.0] - 2026-11-25
- Log: 15-prompt-audit-decisions, Track A
- [2.77.0] - 2026-12-10
- [2.78.0] - 2026-12-10
- [2.59.1] - 2026-11-26
- [2.70.0] - 2026-12-08
- Compaction record: orca-vendor-reconcile
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.81.0] - 2026-12-11
- [2.9.0] - 2026-10-07
- [2.46.0] - 2026-10-22
- [2.50.0] - 2026-10-23
- [2.58.0] - 2026-11-26
- [2.60.0] - 2026-11-27
- [2.61.0] - 2026-11-28
- [2.16.2] - 2026-10-08
- [2.79.0] - 2026-12-10
- [2.64.0] - 2026-11-28
- [2.68.0] - 2026-12-08
- [2.22.0] - 2026-10-09
- [2.81.1] - 2026-12-11
- [2.38.0] - 2026-10-21
- 14-graph-reference-limit/deviations.md
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.43.1] - 2026-10-22
- [2.17.0] - 2026-10-08
- [2.1.0] - 2026-09-23
- [2.49.0] - 2026-10-23
- [2.53.0] - 2026-11-24
- Bundle Sync
- [2.20.1] - 2026-10-08
- Source-review supplement: workflow-usage-metrics
- [2.67.0] - 2026-12-08
- [2.2.0] - 2026-09-23
- Pitch compaction: retained delivery and safety history
- [2.76.0] - 2026-12-10
- [2.35.1] - 2026-10-20
- [2.69.0] - 2026-12-08
- Rule: workflow-only data that agents load starts as TOON
- Live runs: state-ai-authoring
- [2.8.2] - 2026-09-26
- [2.66.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.59.3] - 2026-11-27
- [2.79.1] - 2026-12-10
- [2.80.0] - 2026-12-10
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- [2.82.0] - 2026-12-14
- [2.22.2] - 2026-10-09
- [1.1.1] - 2026-09-23
- [2.11.1] - 2026-10-08
- [2.19.1] - 2026-10-08
- [2.30.0] - 2026-10-17
- [2.41.0] - 2026-10-22
- [2.8.3] - 2026-09-26
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.51.0] - 2026-11-23
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.62.0] - 2026-11-28
- [2.57.0] - 2026-11-25
- [2.65.1] - 2026-11-30
- [2.71.0] - 2026-12-08
- [2.81.2] - 2026-12-11
- [2.22.3] - 2026-10-09
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 141 edges
3. `createTestDeps()` - 127 edges
4. `createNodeDeps()` - 121 edges
5. `Followups` - 112 edges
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

## Communities (486 total, 144 thin omitted)

### Community 0 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.04
Nodes (43): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+35 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (92): ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite, addVendorFindings() (+84 more)

### Community 2 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.05
Nodes (39): Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+31 more)

### Community 3 - "index.md"
Cohesion: 0.03
Nodes (87): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives (+79 more)

### Community 4 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (39): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Issue: a read-access check only tested that the file existed (+31 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (80): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+72 more)

### Community 6 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 7 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.05
Nodes (34): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson (+26 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.06
Nodes (59): bodyHashOf(), LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions (+51 more)

### Community 10 - "main"
Cohesion: 0.13
Nodes (54): hasRawHook(), hooksDir(), parseUntrusted(), runWorkflow(), context(), main(), absolute(), checkAgent() (+46 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (40): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+32 more)

### Community 12 - "archify-draft.mts"
Cohesion: 0.12
Nodes (23): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+15 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (43): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+35 more)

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
Nodes (66): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+58 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (27): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+19 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (27): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+19 more)

### Community 20 - "graphify.test.mts"
Cohesion: 0.09
Nodes (24): RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree(), decisionTree(), deps, entry(), errorsOf() (+16 more)

### Community 21 - "test-helpers.mts"
Cohesion: 0.04
Nodes (55): captureSettings(), AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, ALLOWED, BUNDLE_DIRS, deps (+47 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (48): CLI, grader and live-smoke status, collect(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above) (+40 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (41): LedgerSpan, archifyCommands(), formatTokens(), inert, usd(), Cost, MESSAGES, RunOptions (+33 more)

### Community 25 - "spawnSync"
Cohesion: 0.03
Nodes (74): stopped(), project(), commit(), failed, Fake, fixture(), git(), here (+66 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (45): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+37 more)

### Community 27 - "orca-dispatch.mts"
Cohesion: 0.05
Nodes (83): OpenCode agent id, request ids and releasing workers, Switch: `AI_WORKFLOW_ORCA_MULTI_AGENT`, readRegistry(), homeLabel(), invalidOverrides, nextMember(), ACCESS_VENDOR, AccessPass (+75 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.05
Nodes (39): eval-harness, 1. Code-Based Grader, 1. Define (Before Coding), 2. Implement, 2. Model-Based Grader, 3. Evaluate, 3. Human Grader, 4. Report (+31 more)

### Community 29 - ".project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md"
Cohesion: 0.03
Nodes (66): Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Decision: every local report the workflow renders is an Archify page built from one owned draft writer, Decision: `/state` is a report map with one page per view, and each page exists only when evidence does, Consequences (+58 more)

### Community 30 - "Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)"
Cohesion: 0.05
Nodes (48): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+40 more)

### Community 31 - ".project/knowledge/decisions/workspace-report-reads-and-never-acts.md"
Cohesion: 0.07
Nodes (24): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+16 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.13
Nodes (28): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+20 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (22): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+14 more)

### Community 35 - "Pattern: green fixture tests do not prove the real config file loads"
Cohesion: 0.04
Nodes (42): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary (+34 more)

### Community 36 - "workflow-metrics-state.test.mts"
Cohesion: 0.13
Nodes (20): usageState(), blankState(), name(), now(), SCHEMA_VERSION, apply(), at(), capture() (+12 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (70): nativeAt(), scenario(), activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent() (+62 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (30): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+22 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.09
Nodes (36): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+28 more)

### Community 41 - "orca-start.test.mts"
Cohesion: 0.06
Nodes (38): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+30 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.11
Nodes (25): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+17 more)

### Community 43 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.22
Nodes (20): appendLedgerRow(), exact(), isVendor(), lastContext(), LEDGER_MAX_BYTES, LedgerEvent, LedgerRow, lstatOrNull() (+12 more)

### Community 46 - "mcp-remove.mts"
Cohesion: 0.10
Nodes (34): RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused(), removeEntry() (+26 more)

### Community 47 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.04
Nodes (49): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Dependencies, Entity: Graphify (knowledge-graph front end) (+41 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.07
Nodes (40): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+32 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (93): applyInstall(), RemoveCode, RemoveStatus, APPLY_FIX_LINES, applyExitCode(), ApplyOptions, ApplyRefusalCode, applyRemovals() (+85 more)

### Community 50 - "state-star-map.mts"
Cohesion: 0.11
Nodes (36): ARCHIFY_BIN, archifyInstalled(), readPinned(), apply(), build(), CONFIG_FILE, excludeConfig(), HEAP (+28 more)

### Community 51 - ".project/knowledge/issues/a-headless-cli-follows-pwd-not-the-process-cwd.md"
Cohesion: 0.05
Nodes (32): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention (+24 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (48): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+40 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (67): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+59 more)

### Community 56 - "_followups.md"
Cohesion: 0.03
Nodes (46): State, Reports, Structure, Consequences, Decision, Decision: how `/state` builds its snapshot and themed HTML report, Independent re-review (`independent-rereview-catch-up`, S3, 2026-09-27), Multipage report (`state-multipage-report`, 2026-10-08) (+38 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.06
Nodes (72): Failure mode this prevents, MailMessage, Placement, ScopeSpec, agentProbe(), allTrue(), argAfter(), Behaviour (+64 more)

### Community 58 - "Plan: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: 14-graph-reference-limit, Risks (inherited from pitch rabbit holes), S1 — Count only kept references, S2 — Show the count and the real reason, S3 — Version entry

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.15
Nodes (25): ADD_SKILL, assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git(), mutatedScript() (+17 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "skill-vendors.test.mts"
Cohesion: 0.05
Nodes (42): projectIgnoreRules(), projectVendors(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults (+34 more)

### Community 63 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (37): Add Skill, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context (+29 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.19
Nodes (17): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+9 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "orca-preflight.mts"
Cohesion: 0.04
Nodes (76): Probe child process policy, refusal(), BriefResult, CONTROL, Env, InstalledAgentsOptions, Json, LaunchDecision (+68 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.20
Nodes (10): Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy, Phase-to-Model Mapping (new pipeline), Portable Provider Defaults, Recommended-tier banners (advisory) (+2 more)

### Community 69 - "flow-report.test.mts"
Cohesion: 0.11
Nodes (22): apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES, ownsAll() (+14 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "metrics-lock.test.mts"
Cohesion: 0.10
Nodes (27): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+19 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (39): Depth, Fact, Facts, INERT, Limits, REPORT_DIRECTORY, Status, STATUSES (+31 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (51): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+43 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "FsDeps"
Cohesion: 0.05
Nodes (24): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+16 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.07
Nodes (48): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+40 more)

### Community 79 - "orca-reconcile.mts"
Cohesion: 0.19
Nodes (19): isApplied(), WorktreeRef, pathAuthorized(), validAuthorizedPaths(), AttemptResult, AttemptState, CHECK_DEFINITIONS, CheckResult (+11 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "review-bench.test.mts"
Cohesion: 0.12
Nodes (19): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+11 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.05
Nodes (64): LEDGER_BUSY_POLL_MS, LEDGER_BUSY_WAIT_MS, ORCA_TIMEOUT_MARGIN_MS, access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal() (+56 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (71): shape-lite, Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: how the runtime boundary is validated, Consequences (+63 more)

### Community 85 - "createFactsGather"
Cohesion: 0.09
Nodes (42): Knowledge Graph, Dependency star map (Track B), Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify (+34 more)

### Community 86 - "mcp.test.mts"
Cohesion: 0.05
Nodes (29): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), VENDOR_BY_COMMAND (+21 more)

### Community 87 - "semver-range.mts"
Cohesion: 0.09
Nodes (31): Model configuration, versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit() (+23 more)

### Community 88 - "toon-data.mts"
Cohesion: 0.11
Nodes (35): DATA_GRAMMAR_VERSION, DATA_HEADER, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+27 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, defaultDeps(), digest(), fromBase64(), Journal (+27 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (32): MAX_LEDGER_BYTES, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), CursorReport (+24 more)

### Community 92 - "browser-runtime.mts"
Cohesion: 0.15
Nodes (16): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+8 more)

### Community 93 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.11
Nodes (30): bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks(), contractCheck() (+22 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (16): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate (+8 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.test.mts"
Cohesion: 0.05
Nodes (41): CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, extractInvocationArg() (+33 more)

### Community 98 - "config.mts"
Cohesion: 0.05
Nodes (67): inspectExisting(), CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, engineValidators, errorCode(), errorCodes, FORBIDDEN_KEYS (+59 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (44): accountFiles(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount (+36 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.08
Nodes (31): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+23 more)

### Community 103 - "project-state.mts"
Cohesion: 0.07
Nodes (47): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+39 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "Compaction record: state-quoted-fonts"
Cohesion: 0.10
Nodes (18): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26 (+10 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.08
Nodes (50): Assignment, DispatchOptions, bad(), checkCatalog(), CliError, collectInput(), Command, COMMANDS (+42 more)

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
Nodes (84): absentWithLegacy(), runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig (+76 more)

### Community 112 - "sync"
Cohesion: 0.08
Nodes (28): Manage MCP, Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install`, Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>`, `sync`: preview of adopt and remove (+20 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (49): scanRecords(), DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult (+41 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.09
Nodes (22): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+14 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, Orca coordinator startup (+3 more)

### Community 116 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.12
Nodes (15): Acknowledged items and verification limits, Audit provenance, Implementation and fixture lessons, Source-review supplement: fix-workflow-runner-env, Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+7 more)

### Community 117 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.04
Nodes (67): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary (+59 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.12
Nodes (17): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Follow-ups and historical limits, Historical contradictions (+9 more)

### Community 121 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "validUsage"
Cohesion: 0.14
Nodes (35): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+27 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (61): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+53 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.05
Nodes (60): authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+52 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.07
Nodes (40): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+32 more)

### Community 130 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.07
Nodes (50): addedLines(), addedSecrets(), asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource (+42 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 136 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 137 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (48): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+40 more)

### Community 138 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 139 - "orca-eval-grader.test.mts"
Cohesion: 0.06
Nodes (38): eligible(), leastLoaded(), memberLoad(), Pick, PickFailure, pickImplementer(), PickInput, pickReviewer() (+30 more)

### Community 140 - "data-file.mts"
Cohesion: 0.09
Nodes (40): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+32 more)

### Community 141 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect`, SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 142 - "Plan: 15-prompt-audit-decisions, Track A"
Cohesion: 0.13
Nodes (14): Exit criteria per scope (machine-checkable), Found by the impact check, not in the pitch, How the eval runs work, Living-spec deviations log, Parallel dispatch plan, Plan: 15-prompt-audit-decisions, Track A, Risks (inherited from pitch rabbit holes), S1 — Contract tests and the eval baseline (+6 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (43): Existing, Prior, Pinned, PinnedDirectory, boundedInteger(), cli(), Coordinator, defaultDeps() (+35 more)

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

### Community 149 - "README.md"
Cohesion: 0.06
Nodes (29): Design notes, Managed-write safety and interrupted compaction, Set up, ccusage report, Token Consumption, Upgrading from the old collector, Checking a project without running its code, MCP servers: which vendor can reach what (+21 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.15
Nodes (21): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+13 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.mts"
Cohesion: 0.11
Nodes (22): credentialShaped(), emptySqlSchema, FRAMEWORKS, ProjectBudgets, ReadSqlFn, scrubLabel(), SKIP, SqlColumn (+14 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.14
Nodes (15): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+7 more)

### Community 155 - "MCP servers: server list and access contract"
Cohesion: 0.15
Nodes (17): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the legacy registry, Names only, Reading rules, `recover` (+9 more)

### Community 156 - "RuntimeDeps"
Cohesion: 0.07
Nodes (29): Bounds and failures, Event contract, Hook-to-event mapping, Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+21 more)

### Community 157 - "migrate.mts"
Cohesion: 0.30
Nodes (14): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+6 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.17
Nodes (30): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+22 more)

### Community 160 - "bundle-sync.mts"
Cohesion: 0.10
Nodes (24): argValue(), BaseLookup, colors, commandFailure(), Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES (+16 more)

### Community 161 - "entry-import.mts"
Cohesion: 0.24
Nodes (9): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), Symptom (+1 more)

### Community 162 - "reconcile"
Cohesion: 0.23
Nodes (5): checkCollisions(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 163 - "orca-apply.mts"
Cohesion: 0.10
Nodes (34): AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyResult, ensureParents(), entryPaths(), ENV_ALLOWLIST, errorCode() (+26 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Steps"
Cohesion: 0.15
Nodes (13): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+5 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "Pitch Compress"
Cohesion: 0.14
Nodes (10): Pitch Compress, Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 6 — Remove (only after approval) (+2 more)

### Community 169 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 170 - "plan"
Cohesion: 0.13
Nodes (19): Codex Orca coordination, Choose the script runtime, Configuration, Orca mode (multi-agent), How to improve this flow, Beyond the core pipeline, The pipeline, OpenCode (+11 more)

### Community 171 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+4 more)

### Community 172 - "add-skill.mts"
Cohesion: 0.11
Nodes (23): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+15 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.04
Nodes (53): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+45 more)

### Community 176 - "docs-links.mts"
Cohesion: 0.24
Nodes (12): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+4 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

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

### Community 183 - "Build Error Resolver"
Cohesion: 0.18
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 184 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "orca-evidence.test.mts"
Cohesion: 0.18
Nodes (10): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+2 more)

### Community 187 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.11
Nodes (18): section(), Audit and owner decisions, Audit chronology, Build deviations, Build log highlights, Critique rulings, Design decisions, Historical contradictions (+10 more)

### Community 191 - "writeMcpSection"
Cohesion: 0.13
Nodes (21): defaultOrca(), expectBoolean(), expectInteger(), expectString(), expectStringArray(), isRecord(), mcpBlockLines(), runValidator() (+13 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode), Subagents (+4 more)

### Community 194 - "Phase 2: Build"
Cohesion: 0.12
Nodes (17): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Optional Orca coordination, Output (+9 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.09
Nodes (46): projectNames(), readProjectBytes(), readProjectText(), legacyEntries(), destinationPath(), destinationRefusal(), apply(), ApplyOptions (+38 more)

### Community 196 - "makeSync"
Cohesion: 0.16
Nodes (33): classify(), codeOf(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths(), compareDir() (+25 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.13
Nodes (15): 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order), AI-prompt scope (definition) (+7 more)

### Community 200 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 201 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.29
Nodes (7): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists

### Community 202 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (15): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+7 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 206 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 207 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 208 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 209 - "workspace-report.test.mts"
Cohesion: 0.16
Nodes (15): base, capture(), git(), gitEnv, gitOk(), localReport(), lstatSync(), marker() (+7 more)

### Community 210 - "workflow-contracts.test.mts"
Cohesion: 0.22
Nodes (11): auditRequirements(), buildRequirements(), exists(), { fs, path }, INSTRUCTION_DIRS, instructionFiles(), kickoffHeadings(), kickoffSection() (+3 more)

### Community 211 - ".cursor/agents/architect.md"
Cohesion: 0.22
Nodes (8): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Decision Records (ADRs), Architecture Review Process, Sources, Your Role

### Community 212 - "4. Design recommendations"
Cohesion: 0.15
Nodes (12): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4), 4.6 Graph and /state (capability 5) (+4 more)

### Community 213 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.18
Nodes (6): Bundle Sync, agent, instructions, model, plugin, $schema

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 216 - "changelog.mts"
Cohesion: 0.26
Nodes (15): allArgs(), arg(), buildEntry(), bump(), codeOf(), EntryParts, fail(), insertEntry() (+7 more)

### Community 217 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 218 - "Pitch Compress"
Cohesion: 0.18
Nodes (11): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+3 more)

### Community 219 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 220 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 222 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.15
Nodes (13): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+5 more)

### Community 223 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 224 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 225 - "createTestDeps"
Cohesion: 0.04
Nodes (83): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+75 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.14
Nodes (14): partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+6 more)

### Community 229 - "pitch-archive.test.mts"
Cohesion: 0.29
Nodes (13): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read() (+5 more)

### Community 230 - "skill-sync.test.mts"
Cohesion: 0.23
Nodes (10): execFileSync(), captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier(), sourceRepo() (+2 more)

### Community 231 - "State"
Cohesion: 0.29
Nodes (7): State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 3a — Dependency star map (only when the user asks for it), Step 5 — Report, What this skill never touches

### Community 232 - "Shipped: consolidation-schemas"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: consolidation-schemas, Verification and its limits

### Community 233 - "orca-vendors.md"
Cohesion: 0.02
Nodes (61): Audit, checkpoint, fix, knowledge-health, resume, setup, Ship pitch, switch (+53 more)

### Community 234 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 235 - "State"
Cohesion: 0.29
Nodes (7): State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 3a — Dependency star map (only when the user asks for it), Step 5 — Report, What this skill never touches

### Community 236 - "Shipped: installed-sync"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: installed-sync, Verification and its limits

### Community 237 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 238 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

### Community 239 - "workflow-capture.mts"
Cohesion: 0.15
Nodes (26): Activity, AgentKind, boundedText(), claudeActivity(), claudeTurn(), emit(), exact(), Firing (+18 more)

### Community 240 - "Architecture Context"
Cohesion: 0.29
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 241 - ".claude/agents/planner.md"
Cohesion: 0.14
Nodes (11): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+3 more)

### Community 242 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 243 - "Track ship records: connected-memory-consolidation"
Cohesion: 0.29
Nodes (7): Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2d.approved.toon), P1 connected-process-graph, P2a consolidation-schemas, P2d installed-sync, Track ship records: connected-memory-consolidation

### Community 244 - "Source-review supplement: state-report-redesign"
Cohesion: 0.29
Nodes (7): Contract and docs, Historical contradictions, Limits and open items, Source-review supplement: state-report-redesign, Standing constraints, Verification history, What shipped

### Community 245 - "Compaction record: readme-split"
Cohesion: 0.06
Nodes (30): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks, Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options (+22 more)

### Community 246 - "skill-sync.mts"
Cohesion: 0.12
Nodes (19): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+11 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (71): AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf(), commitLedger() (+63 more)

### Community 248 - "oexLock"
Cohesion: 0.07
Nodes (33): ConfigMigration, fs(), oexLock(), registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), tempPath(), wxRename() (+25 more)

### Community 249 - "Activities (in order)"
Cohesion: 0.25
Nodes (8): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Blast-radius analysis, 7. Initialize hill chart, Activities (in order)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "Optional Orca vendor policy"
Cohesion: 0.14
Nodes (15): claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+7 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "runDirect"
Cohesion: 0.06
Nodes (50): prompt(), evaluateLaunch(), isWorkerContext(), Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget (+42 more)

### Community 255 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 256 - "flow-render.mts"
Cohesion: 0.10
Nodes (34): emptyCallout(), inertProse(), TokenCell, Cellish, checked(), count(), explainer(), flatten() (+26 more)

### Community 257 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "consolidation"
Cohesion: 0.25
Nodes (8): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), P2d-S2 — `bundle-sync` next steps and doctor, P2d-S3 — Installed-project upgrade fixture (end to end)

### Community 260 - "createNodeDeps"
Cohesion: 0.06
Nodes (40): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+32 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (34): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+26 more)

### Community 262 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (35 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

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
Cohesion: 0.07
Nodes (53): captureFixture(), state(), REASONS, Format, ownsFormat(), renderFormats(), applyReport(), Chain (+45 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 271 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (18): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+10 more)

### Community 273 - "node.mts"
Cohesion: 0.05
Nodes (25): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, V1Plugin (+17 more)

### Community 274 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 277 - "Parked: 11c-state-request-chain (Track C of 11-state-multi-page)"
Cohesion: 0.29
Nodes (6): Parked: 11c-state-request-chain (Track C of 11-state-multi-page), Problem (still open), Re-shape idea (start here), Reusable from the parked build, Revive when, Why it was parked

### Community 278 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 279 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 280 - "Pitch: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 14-graph-reference-limit, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 281 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 282 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 283 - "files"
Cohesion: 0.12
Nodes (16): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+8 more)

### Community 284 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 285 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.12
Nodes (17): resolvePhaseContext(), What shipped, A1 prerequisite, Audit triage, Delivered behavior, Historical contradictions, Limits and open items, Measurements (+9 more)

### Community 286 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 288 - "Product Context"
Cohesion: 0.33
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 289 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (43 entries, 43 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (91 entries), Knowledge Index, Patterns (75 entries), Traversal

### Community 290 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+5 more)

### Community 291 - "/impact — Impact Analysis"
Cohesion: 0.17
Nodes (8): impact, Confirmation Gate, Context Budget, /impact — Impact Analysis, Output, Record, When to Run, Your Goal

### Community 292 - ".cursor/agents/planner.md"
Cohesion: 0.17
Nodes (11): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+3 more)

### Community 293 - "Shipped: connected-process-graph"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: connected-process-graph, Verification and its limits

### Community 294 - "Shipped: 15-prompt-audit-decisions, Track A"
Cohesion: 0.18
Nodes (10): Docs, Followups generated, Knowledge, No-gos honored, Note for merge, Rabbit holes, Scopes, Shipped: 15-prompt-audit-decisions, Track A (+2 more)

### Community 295 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 296 - "orca-start-hook.test.mts"
Cohesion: 0.10
Nodes (16): fixture(), run(), flags, repo, script, testDeps, tmpdir(), fixture() (+8 more)

### Community 297 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "Shipped: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Docs, Followups generated, Knowledge, No-gos honored, Rabbit holes, Scopes, Shipped: 14-graph-reference-limit, Verification

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "Pitch: {slug}"
Cohesion: 0.25
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 308 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 311 - "Audit: 15-prompt-audit-decisions, Track A"
Cohesion: 0.22
Nodes (8): Audit: 15-prompt-audit-decisions, Track A, code-reviewer (cycles 1 and 2), cross-pitch-conflict-checker (cycle 1), eval-runner (cycles 1 and 2), Evidence, Findings, security-reviewer (cycle 1), test-coverage-checker (cycle 1)

### Community 312 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 317 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 320 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 322 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 324 - "Deviations: 15-prompt-audit-decisions, Track A"
Cohesion: 0.22
Nodes (8): D1: part of S2 to S4 shipped early, in 2.81.2, D2: the baseline runs against the 2.81.1 text, D3: how the eval runs are launched, D4: diff base, D5: the eval reruns fixed fixtures, not rule text, D6: a third and fourth eval round, at /audit, D7: two should-fix findings deferred at /audit, Deviations: 15-prompt-audit-decisions, Track A

### Community 328 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 329 - "Phase 1: Plan"
Cohesion: 0.25
Nodes (8): Adaptive plan size, Confirmation gate, Output, Phase 1: Plan, Purpose, Transition, Trigger, Verification at /plan exit

### Community 332 - ".project/knowledge/patterns/warn-text-must-be-self-consistent-with-the-code-it-ships.md"
Cohesion: 0.07
Nodes (29): extractAgentProfile(), [2.28.0] - 2026-10-16, Changed, Examples in Codebase, Pattern: Warn text must be self-consistent with the code it ships, Related Patterns, Summary, The fix (+21 more)

### Community 334 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 338 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 340 - ".claude/skills/shape/SKILL.md"
Cohesion: 0.15
Nodes (8): Shape, Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 343 - "Plan: {slug}"
Cohesion: 0.25
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 345 - ".claude/skills/critique/SKILL.md"
Cohesion: 0.18
Nodes (7): Critique, Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 349 - "Audit: 14-graph-reference-limit"
Cohesion: 0.29
Nodes (6): Audit: 14-graph-reference-limit, code-reviewer (cycle 1), cross-pitch-conflict-checker (cycle 1), Findings, security-reviewer (cycles 1 and 2), test-coverage-checker (cycle 1)

### Community 350 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 351 - "workflow-doctor.mts"
Cohesion: 0.13
Nodes (17): Workflow Doctor, isBundleSetup(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow() (+9 more)

### Community 352 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 353 - "workflow-capture.test.mts"
Cohesion: 0.10
Nodes (18): LEDGER_FILE, argumentsOf(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver, captureWorkflowEvent(), diagnostic() (+10 more)

### Community 354 - "Steps"
Cohesion: 0.29
Nodes (7): 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Steps

### Community 355 - "code"
Cohesion: 0.15
Nodes (14): code(), docs(), P2a-S4 — Outcome-record template + lint, 4.3 Destinations and single ownership (capability 2), Audit triage, Build history, Design decisions, Historical contradictions (+6 more)

### Community 358 - ".cursor/agents/ux-reviewer.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 361 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 362 - "orca-diff-admit.test.mts"
Cohesion: 0.07
Nodes (20): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+12 more)

### Community 367 - "Ship pitch"
Cohesion: 0.25
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 369 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 372 - "Stack Context"
Cohesion: 0.40
Nodes (5): Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (33): [1.1.0] - 2026-09-23, [1.2.0] - 2026-09-23, [2.0.0] - 2026-09-23, [2.10.0] - 2026-10-07, [2.12.0] - 2026-10-08, [2.14.0] - 2026-10-08, [2.16.1] - 2026-10-08, [2.18.0] - 2026-10-08 (+25 more)

### Community 375 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 378 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 379 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 380 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 393 - "Source-review supplement: toon-machine-data"
Cohesion: 0.25
Nodes (8): Build decisions and deviations, Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 394 - "Evals: 15-prompt-audit-decisions, Track A"
Cohesion: 0.40
Nodes (4): After the change: final text, Claude and OpenCode, 2026-12-12, Baseline: 2.81.1 text (`63f5465`), Claude, 2026-12-12, Evals: 15-prompt-audit-decisions, Track A, Finding for /audit

### Community 397 - "Audit cycle 2 — connected-memory-consolidation"
Cohesion: 0.50
Nodes (4): audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, Must-fix, Should-fix (all fixed, each with a test)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 413 - "Log: 15-prompt-audit-decisions, Track A"
Cohesion: 0.50
Nodes (3): Log: 15-prompt-audit-decisions, Track A, S1: contract tests (2026-12-12), S2 and S3: rule text (2026-12-12)

### Community 418 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 445 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 447 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 450 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 454 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 455 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 463 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.08
Nodes (22): Evidence, Pattern: a grader reports executed and unexecuted cases separately, Summary, The Pattern, Evidence, Pattern: a thin CLI keeps every guard in the library, Summary, The Pattern (+14 more)

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4185 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4180 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4649 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **144 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `index.md`, `Followups`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `archify-draft.mts`, `config-migrate.mts`, `Codex handoff — start here`, `token-tool.mts`, `graphify.test.mts`, `test-helpers.mts`, `review-bench.mts`, `token-usage-report.mts`, `spawnSync`, `graphify.mts`, `orca-dispatch.mts`, `workspace-report.mts`, `workflow-metrics-state.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `orca-start.test.mts`, `session-ledger.mts`, `mcp-remove.mts`, `Pattern: local eval data must be gitignored alongside the dataset specs`, `mcp-install.mts`, `mcp-sync.mts`, `state-star-map.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `skill-vendors.test.mts`, `skill-source.mts`, `orca-preflight.mts`, `flow-report.test.mts`, `graphify-relations.mts`, `metrics-lock.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `orca-reconcile.mts`, `review-bench.test.mts`, `orca-dispatch.test.mts`, `mcp.test.mts`, `skill-registry.mts`, `setup-validator.mts`, `browser-runtime.mts`, `stuck-uphill-detector.mts`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `project-state.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-run.test.mts`, `orca-start-codex-hook.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `consolidation-migrate.mts`, `orca-eval-grader.test.mts`, `data-file.mts`, `orca-policy.mts`, `facts-project.mts`, `MCP servers: server list and access contract`, `migrate.mts`, `bundle-sync.mts`, `entry-import.mts`, `orca-apply.mts`, `config-migrate.test.mts`, `add-skill.mts`, `docs-links.mts`, `add-skill.test.mts`, `orca-evidence.test.mts`, `legacy-upgrade.mts`, `validate.test.mts`, `orca-apply.test.mts`, `workspace-report.test.mts`, `changelog.mts`, `Source-review supplement: state-ai-authoring`, `createTestDeps`, `skill-sync.test.mts`, `workflow-capture.mts`, `skill-sync.mts`, `pitch-compress.mts`, `runDirect`, `createNodeDeps`, `flow-report.mts`, `node.mts`, `workflow-doctor.mts`, `workflow-capture.test.mts`, `orca-diff-admit.test.mts`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4185 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md` be split into smaller, more focused modules?**
  _Cohesion score 0.044326241134751775 - nodes in this community are weakly interconnected._
- **Why does `connected-memory-consolidation` connect `connected-memory-consolidation` to `ledger-schema.mts`, `legacy-upgrade.mts`, `graphify-relations.mts`, `Decision: how `/pitch-compress` decides a deletion is safe`, `Pattern: local eval data must be gitignored alongside the dataset specs`, `.project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md`, `README.md`, `_followups.md`, `Closing criteria requiring an owner decision`, `Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.03980782429649966 - nodes in this community are weakly interconnected._