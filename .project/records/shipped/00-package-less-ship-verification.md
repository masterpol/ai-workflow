---
slug: 00-package-less-ship-verification
shipped: 2026-11-25
schemaVersion: 1
---
# 00-package-less-ship-verification

`pre-ship-verify.mts` can pass without a `package.json`, and with only `verify:base`.
A `checks.toon` manifest, when present, is the whole check list and fails closed.
Audit: one cycle; its own fixes were not independently re-reviewed.

- outcome: projects without a package.json can ship through the real verifier.
- docs: [ship playbook](ai-framework/workflow/phases/4-ship.md)
- decisions: [one route](.project/knowledge/decisions/pre-ship-verify-takes-its-checks-from-one-route.md)
- knowledge: [resolved route issue](.project/knowledge/issues/package-less-bundle-ship-wrapper-cannot-select-checks.md)
- code: [verifier](ai-framework/hooks/scripts/pre-ship-verify.mts)
- verification: [ship log](.project/runs/2026-11-25-package-less-ship-verification.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-25-package-less-ship-verification.md)
