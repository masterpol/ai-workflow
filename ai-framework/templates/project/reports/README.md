# Reports

Derived output of `/state`. Nothing here is a source of truth and nothing here is committed
(generated files here are git-ignored): `.project/status.md` and `.project/runs/` remain the
lifecycle authorities, and every fact in a report cites the file it came from.

## Structure

```
reports/
├── README.md
├── state.html                       # /state entry page: the report map (draft state.architecture.json)
├── state-overview.html              # Overview (draft state-overview.explainer.json)
├── state-deploy.html                # Deployment ownership, when deploy files exist
├── state-delivery.html              # Delivery workflow, when CI workflows exist
├── state-agents.html                # Agent tool-call loop
├── state-incident.html              # Incident runbook
└── <page>.delivery.json             # Archify's receipt for each delivered page
```

Regenerate any time (see `ai-framework/integrations/state-report.md`):
`node ai-framework/scripts/facts-gather.mts --pages`, then Archify `validate` on every draft and `deliver` (pages first,
map last). `/state` refuses to overwrite a draft it did not write or deliver (`report-not-owned`; it records what it wrote in
`<draft>.written-sha256`), and `bundle-sync --apply`
removes each page's last delivery only when its hashes match that page's `<page>.delivery.json`, so `/state` can be re-run against the new
bundle. Everything here is safe to delete. Files left by the previous `/state` (`state.json`, `index.html`,
`theme.json`, `settings.json`, `fragments/`) are not read any more and are never deleted for you.
