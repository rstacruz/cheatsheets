---
title: How to generate a new CLI with /cli-anything
link_title: Generate a new CLI
subtitle: Build a generated CLI
description: 'Add the marketplace and install the plugin in Claude Code, then run `/cli-anything ./gimp` to build a CLI harness in seven phases.'
logo: { set: icon-park-outline, name: application }
category: Agent skills
layout: snippet
parent: /cli-anything
last_verified_with: "CLI-Anything plugin (HKUDS/CLI-Anything 34f5195)."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: CLI-Anything on GitHub
    url: https://github.com/HKUDS/CLI-Anything#-claude-code
---

## Generating a CLI
<!-- {: .-snippets} -->

### Install the plugin
<!-- {: .-snippet} -->

```text
/plugin marketplace add HKUDS/CLI-Anything
/plugin install cli-anything
```

**Adds the CLI-Anything marketplace.** Both lines are typed inside Claude Code, not a shell; `/help cli-anything` confirms the plugin loaded. See [CLI-Anything](https://github.com/HKUDS/CLI-Anything#-claude-code).

### Build the harness
<!-- {: .-snippet} -->

```text
/cli-anything ./gimp
```
<!-- {: data-highlight="/cli-anything"} -->

**Runs all seven phases.** Analyze, design, implement, plan tests, write tests, document, publish — input can be a local path or a repo URL. Older Claude Code builds: `/cli-anything:cli-anything ./gimp`. See [CLI-Anything](https://github.com/HKUDS/CLI-Anything#-claude-code).

### Refine the coverage
<!-- {: .-snippet} -->

```text
/cli-anything:refine ./gimp \
  "batch processing and filters"
```
<!-- {: data-highlight="/cli-anything:refine"} -->

**Adds only missing commands.** Refining diffs the app's capabilities against CLI coverage and extends it incrementally; repeat as needed. See [CLI-Anything](https://github.com/HKUDS/CLI-Anything#-claude-code).
