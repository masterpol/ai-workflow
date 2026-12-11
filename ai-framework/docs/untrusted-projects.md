# Checking a project without running its code

← [Back to README](../../README.md)


The setup validator and workflow doctor read a project's files. This is what they and workflow-started Bun do not run:

- **Bun settings.** Workflow-started Bun script, eval and build commands use the bundle's empty Bun and TypeScript
  configs, skip automatic `.env` loading and disable automatic package installation. They skip the project's preloads
  and TypeScript path settings, and Bun scripts no longer receive variables from the project's `.env` files.
- **Bun macros.** Bun runs macros while it parses. Under Bun, the setup validator and workflow doctor parse project
  source with macros disabled, and first confirm with a fixed sample that this Bun refuses a macro. A file that calls
  a macro, is a link or is larger than 1 MiB is reported as not parse-checked. So is every file when the sample is not
  refused, or on a Node version without type stripping. This is a warning: it does not block, and those files are not
  counted as parsed. To check them without Bun's parser, set `AI_WORKFLOW_RUNNER=node` and use a Node version that
  supports type stripping.
- **The project's Graphify script.** The doctor runs the Graphify script that ships beside it.
- **OpenCode plugins.** The doctor checks OpenCode adapters from their files. The live check,
  `--live-opencode`, can run the project's plugins and leave an OpenCode service running: use it only in a project you
  trust.

To check a tree you do not trust, start a trusted copy of the workflow script with Node. Set
`AI_WORKFLOW_RUNNER=bun` for the isolated Bun launch or `AI_WORKFLOW_RUNNER=node` to stay on Node. Use
`--fix` and `--live-opencode` only in a trusted project. Repair refuses linked or non-regular templates.

**Not covered.** A project whose own workflow scripts, hooks or harness settings are hostile, because those are the
code being run. A direct `bun <script>` command still loads the working folder's `bunfig.toml` preload and `.env`
before workflow code runs, and its path mappings can replace the script. Your own process environment still applies:
Node honors `NODE_OPTIONS`, and Bun honors `BUN_OPTIONS`, including a preload named there. Tools the workflow calls by
bare name are found through `PATH`. This protection does not make a tree safe to build or test.

Checked with Bun 1.4.5 and OpenCode 2.4.2 on macOS only. See [Workflow Doctor](workflow-doctor.md)
and [Setup Validator](setup-validator.md).

Sync, including the preview, runs the project's own skill-sync script. Use it only on trusted projects.
It does not make an untrusted project safe. To get these link fixes, run
`node "/path/to/new-release/ai-framework/scripts/bundle-sync.mts" --source "/path/to/new-release"`
from the project root. The project's own 2.64.0 tool lacks these fixes.
Sync stops if `.project` or `.project/.bundle-sync.json` is linked or has the wrong file type, or if a
source folder below the source root or a directly read source file is linked. A linked source root
still works, and linked leaf files in synced folders are still skipped.

