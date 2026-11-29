# Cross-pitch projection for sync and doctor link safety

## Checked

I compared the target breadboard and file estimate with the status index, 06 and 07's breadboards, 03's last plan, and the graph-query fix log and release record. The target projects four script and test edits under `ai-framework/scripts/` (`bundle-sync.mts`, `bundle-sync.test.mts`, `workflow-doctor.mts`, and `workflow-doctor.test.mts`), plus `README.md`, `ai-framework/docs/versioning-and-sync.md`, and `ai-framework/docs/workflow-doctor.md`. The `consolidation-migrate.mts` script and test are conditional. The target also calls for a release-note update at publication. Source: `.project/pitches/fix-doctor-fix-follows-template-links/pitch.md:34,67–75,84–90`.

The status index lists 06 and 07 as active and records 03 as parked in its original folder (`.project/status.md:8–10,16,23–24`). The graph-query log is unfinished, but the backlog records its main fix as shipped in 2.59.2 (`.project/pitches/_followups.md:808`, `CHANGELOG.md:68–74`). I checked both inactive records at the dispatcher's request.

## Projected findings and ordering

| ID | Perspective | Severity | Type | Suggestion |
| --- | --- | --- | --- | --- |
| X1 | cross-pitch-projector | High | Projected pure overlap | Land link safety before 07's doctor changes. Both pitches touch `ai-framework/scripts/workflow-doctor.mts`, and the proposed skill-package check reads the same `.gitignore` input that the existing eval check currently opens directly. Have 07 use the guarded read and add its check to the existing refusal coverage. A shared test-file edit is plausible from the existing fixture, but 07 does not identify a test file. Evidence: target `pitch.md:34,44,51–54,86`, `.project/pitches/07-archify-local-library/pitch.md:20–25,61`, `ai-framework/scripts/workflow-doctor.mts:953–959`, `ai-framework/scripts/workflow-doctor.test.mts:54`. |
| X2 | cross-pitch-projector | Medium | Projected adjacent dependency | Pin 06's rollout to the intended release that includes link safety. The rollout consumes sync and doctor in downstream repositories, so there is no shared source edit in this checkout. Re-run each downstream preview and doctor check on the pinned release since the new refusals can stop a rollout. Keep 06's existing 3.0.0 and consolidation prerequisites. Evidence: `.project/pitches/06-workflow-v3-rollout/pitch.md:5,21–30,51–57`, `.project/status.md:19`, target `pitch.md:41–44,56–59`. |
| X3 | cross-pitch-projector | Acknowledged | Projected disjoint files | No ordering requirement for parked 03. Its last plan lists `knowledge-load.mts`, its test, and `selective-knowledge.md`. If revived and link safety changes the optional shared reader, verify which reader the loader selects and check its refusal and fallback contract against that version. Evidence: `.project/status.md:23–24`, `.project/pitches/03-knowledge-distill/plan.md:7–11,23–27`, target `pitch.md:86–87`. |
| X4 | cross-pitch-projector | Acknowledged | Projected disjoint files | No ordering requirement for the graph-query fix. Its log names the Graphify wrapper, its test, and an eval case. Treat the shipped fix as the baseline and the residual log as housekeeping. Evidence: `.project/pitches/fix-graph-query-hides-knowledge/log.md:25–30`, `.project/pitches/_followups.md:808`, `CHANGELOG.md:68–74`, target `pitch.md:73–75,86–90`. |

## Unverified

07 has no plan fixing its test or documentation files. The optional consolidation reader changes and any edits prompted by the skill-sync probe remain unverified. I did not execute probes, inspect downstream repositories, or verify release contents or actual merge conflicts.
