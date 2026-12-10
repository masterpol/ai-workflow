---
id: a-copied-owner-marker-does-not-prove-a-folder-is-yours
type: issue
created: 2026-12-10
updated: 2026-12-10
confidence: high
tags: [security, symlink, ownership, filesystem, third-party-tool, archify]
related: [a-gate-must-not-trust-its-own-author, a-machine-local-ownership-file-proves-its-writer-by-mode]
source: 11-state-multi-page
severity: high
resolved: true
---

# Issue: a fixed marker file does not prove you made a folder

`state-star-map.mts` accepted its work folder when it held the marker file with the expected text, then passed that folder to
Archify as `--out`. The marker text is public, and a repository can commit files under a Git-ignored path. A project that ships
`.project/reports/.state-star-map/` with a copied marker and `analysis` as a symlink made Archify write outside the folder, and the
page was read back through the link (security review, pitch 11 Track B). `O_NOFOLLOW` guards only the last path component.

Fix: never hand a third-party tool a folder you did not create in this run. Make a fresh `mkdtemp` folder (mode 0700) inside the
marked one, pin its device and inode, re-check before the spawn and before reading output, and refuse a link anywhere on the read
path. Remove old run folders only after `lstat` shows a plain directory; recursive removal does not follow inner links.
