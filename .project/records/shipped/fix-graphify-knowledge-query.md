---
slug: fix-graphify-knowledge-query
shipped: 2026-11-26
schemaVersion: 1
---
# fix-graphify-knowledge-query

Plain Graphify queries first show up to five ranked knowledge paths.
Native output follows unchanged, and explicit options use native output only.
Open: a shared-reader race on ancestor folders.

- outcome: a default query no longer hides the knowledge entries in the pilot questions.
- docs: [knowledge graph](ai-framework/docs/knowledge-graph.md)
- decisions: none
- knowledge: [hidden entries](.project/knowledge/issues/default-graphify-query-can-hide-knowledge-entries.md)
- code: [wrapper](ai-framework/scripts/graphify.mts)
- verification: [ship log](.project/runs/2026-11-26-fix-graphify-knowledge-query.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-26-fix-graphify-knowledge-query.md)
