---
id: a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it
type: pattern
created: 2026-12-08
updated: 2026-12-08
tags: [security, supply-chain, mcp, npm, pypi, workflow-tooling]
related: [a-project-config-can-be-the-user-config-when-the-project-is-home, a-gate-must-not-trust-its-own-author]
source: 09b-manage-mcp track B1 audit (2026-12-08)
confidence: medium
---

# Pattern: a pinned package is only pinned if its version grammar and environment cannot redirect it

## Summary

09b's `install` writes `npx -y <package>@<version>` from an untrusted registry record. The audit found two ways the "pinned"
command was not pinned: a loose version grammar let `1.2` (an npm range) or `1.2.3a1` (resolved as a dist-tag) through, and a
required non-secret environment variable from the same record could set `NPM_CONFIG_REGISTRY`, `UV_INDEX_URL`, `NODE_OPTIONS` or
`PATH`, sending the runner to another registry or code.

## Do

- Validate versions with the package manager's own exact grammar (strict semver for npm; PEP 440 only for PyPI).
- Deny, case-insensitively, environment names that configure the runner, the loader or TLS (`NPM_CONFIG_*`, `UV_*`, `PIP_*`,
  `NODE_OPTIONS`, `NODE_PATH`, `PATH`, `LD_*`, `DYLD_*`, `PYTHON*` startup paths, proxies, CA and TLS switches).
- Check that the registry returned the version asked for.

## Don't

- Don't treat "has a version" as "pinned".
- Don't let the same untrusted record supply both the package and the environment it runs in.
