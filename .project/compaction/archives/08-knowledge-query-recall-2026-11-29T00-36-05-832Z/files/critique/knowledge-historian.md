# Knowledge historian critique

## Checked

I read the pitch's problem, solution, risks and knowledge citations, then searched the knowledge index and matched entries for retrieval, evaluation and bounded-read lessons. I checked the dataset protocol for its scoring population and treatment of unavailable inputs. No archive contents or retrieval results were examined. Scorer behavior, performance and final-group coverage remain unverified.

## Findings

The knowledge entries document prior observations. Their implications for this pitch and suggested changes are inferences.

| ID | Perspective | Severity | Type | Suggestion |
|---|---|---|---|---|
| K1 | Knowledge historian | Medium | Missed pattern | Freeze the baseline implementation, graph and note corpus used by all rankers. Retain baseline and candidate hit vectors for the authorized scoring run so aggregate gains can be traced to gains and regressions. The dataset pins archive hashes but defines needed IDs by what exists at scoring time. See `.project/knowledge/patterns/a-compression-pilot-keeps-failed-candidates-and-defers.md:16` and `.project/evals/datasets/knowledge-query-recall.json:9`. |
| K2 | Knowledge historian | Medium | Missed pattern | Report scored, unavailable and behavior cases separately. Agree before scoring how much missing coverage invalidates the result, since the protocol permits exclusions from both rankers and the headline gain can then describe a reduced population. See `.project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md:15` and `.project/evals/datasets/knowledge-query-recall.json:19`. |
| K3 | Knowledge historian | Medium | Missed pattern | Validate the scoring instrument before its one authorized final run. Use a synthetic case with known rankings and a missing input to verify both baseline comparisons, word accounting and symmetric exclusions. Have a separate reviewer confirm the scorer and input selection before execution. The pitch currently describes the scorer as a record in the pitch folder. See `.project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md:29` and `.project/pitches/08-knowledge-query-recall/pitch.md:77`. |
| K4 | Knowledge historian | High | Missed issue | If summaries enter the built graph, test a near-limit corpus and verify that the query reader accepts the generated graph. If summaries are read on demand, set and measure a total per-query read budget alongside per-file limits. The recurring producer/reader cap mismatch makes the first path especially important. See `.project/knowledge/issues/review-guard-snapshot-can-outgrow-its-reader.md:24` and `.project/knowledge/issues/review-guard-snapshot-can-outgrow-its-reader.md:35`, applied to `.project/pitches/08-knowledge-query-recall/pitch.md:57`. |
| K5 | Knowledge historian | Medium | Missed issue | Use the public default query on a small fixture to verify that an expected knowledge path appears in the actual shortlist. In the same fixture, check native output and the explicit-option route against the existing contract. The graph's structural checks cannot establish what users discover from the CLI. See `.project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md:28` and `.project/pitches/08-knowledge-query-recall/pitch.md:70`. |
