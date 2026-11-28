---
slug: fix-install-inherits-bundle-identity
shipped: 2026-11-27
schemaVersion: 1
---
# fix-install-inherits-bundle-identity

A new install that keeps this bundle's project description now fails setup validation.
Linked entry files fail too; an `@AGENTS.md` import still passes.
The check matches one sentence; later README edits were not reviewed.

- outcome: an install cannot pass while describing itself as this bundle with the copied sentence.
- docs: [setup validator](ai-framework/docs/setup-validator.md)
- decisions: none
- knowledge: [copied identity](.project/knowledge/issues/a-copied-entry-file-carries-the-bundles-own-identity.md)
- code: [validator](ai-framework/scripts/setup-validator.mts)
- verification: [ship log](.project/runs/2026-11-27-fix-install-inherits-bundle-identity.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-27-fix-install-inherits-bundle-identity.md)
