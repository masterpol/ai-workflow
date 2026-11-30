---
id: an-install-fixture-copies-the-shipped-list-not-the-host-tree
type: pattern
created: 2026-11-30
updated: 2026-11-30
confidence: high
tags: [testing, fixtures, installed-project, security]
related: [fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds, guard-tests-can-fail-for-the-wrong-reason, dot-git-is-a-file-in-a-linked-worktree]
source: fix-installed-project-tests
---

# Pattern: a "bundle only" fixture copies the shipped list, not whatever the host holds

A test that copies whole framework folders also copies a project's own skills, agents and rules, then fails because the rest of that
project is missing. Teaching the fixture to fetch what those files need grew a file copier with link, secret-name and collision cases, and
two review rounds found new problems in it. Copying only the files in `ai-framework/templates/shipped-files.txt` removed the copier.

- First ask what the test is about. If it is not about the host's own files, leave them out.
- When review keeps finding holes in new test code, look for a design that needs less of it before adding rules.
- Limit: such a test says nothing about the project's own files. It is the opposite risk to
  [[fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds]], so keep a real-install check as well.
- Run a fix for installed projects in a real installed project: a source-shaped fixture missed failures there, and local test edits hid others.
