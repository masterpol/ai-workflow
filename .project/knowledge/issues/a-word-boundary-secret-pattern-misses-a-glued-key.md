---
id: a-word-boundary-secret-pattern-misses-a-glued-key
type: issue
created: 2026-12-10
updated: 2026-12-10
confidence: high
tags: [security, redaction, secrets, regex, reports]
related: [allow-list-untrusted-labels-at-ingest-and-at-render]
source: 13-archify-local-reports
severity: medium
resolved: true
---

# Issue: a secret pattern that starts with `\b` lets a key glued to other text through

flow-join redacted labels with patterns such as `/\bAKIA[0-9A-Z]{16}/`. `_` is a word character, so `tok_ghp_…`, `x_sk-…` and
`xAKIA…` have no word boundary before the key and reached the report as plain text (security review, pitch 13 Track B).

Dropping the boundary everywhere is wrong too: short prefixes such as `sk-` appear inside ordinary slugs (`risk-assessment-…`).

**Fix.** Distinctive prefixes (`AKIA`, `ghp_`, `github_pat_`, `xox?-`, `npm_`, `eyJ…`) match anywhere. Short ones (`sk`, `pk`, `rk`)
use `(?<![A-Za-z0-9])`, so `_` and `-` count as separators but letters do not. Test both sides: glued keys redacted, slugs kept.
