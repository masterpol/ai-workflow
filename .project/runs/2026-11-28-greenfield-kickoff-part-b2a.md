# Run: greenfield-kickoff, part B2a (2026-11-28)

Shipped in bundle v2.63.0. The pitch stays open for part B2b, so its full log stays live and is linked, not copied.

- [Reconciliation](../pitches/04-greenfield-kickoff/SHIPPED-part-b2a.md)
- [Build log](../pitches/04-greenfield-kickoff/log.md) and [deviations](../pitches/04-greenfield-kickoff/deviations.md)
- [Audit](../pitches/04-greenfield-kickoff/audit-b2a.md)
- [Hill rows](2026-11-28-greenfield-kickoff-part-b2a-hill.md)

## Final verification

`node ai-framework/hooks/scripts/pre-ship-verify.mts` exit 0 on the tree with the version entry and ship records: 2577 tests, 2575 pass, 2 skipped, 0 fail. Setup validator, knowledge graph, process relations, workflow doctor and diff sanity passed. No build, typecheck, lint or i18n command exists. The OpenCode service port was freed afterwards.
