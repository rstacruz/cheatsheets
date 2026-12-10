---
title: How to install Context Mode for Claude Code
link_title: Install Context Mode
subtitle: Plugin install in two commands
description: 'Run `claude plugin marketplace add mksglu/context-mode`, then `claude plugin install context-mode@context-mode` to add the free local Engine.'
layout: snippet
parent: /context-mode
category: Agent add-ons
logo: { set: icon-park-outline, name: download }
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Context Mode Engine 2.2.12."
fragments:
  - "claude"
  - "claude plugin"
  - "plugin"
  - "marketplace"
  - "marketplace add"
  - "add"
  - "mksglu/"
  - "context-mode"
  - "context-mode@"
  - "context-mode@c"
  - "plugin install"
  - "install"
links:
  - title: Install Context Mode Engine
    url: https://contextmode.ai/docs/engine/install
---

## Install in Claude Code
<!-- {: .-snippets} -->

### Add the marketplace
<!-- {: .-snippet} -->

```bash
claude plugin marketplace add mksglu/context-mode
```
<!-- {: data-highlight="claude plugin marketplace add"} -->

**Registers the plugin source.** Claude Code then finds `context-mode@context-mode`. See [Install](https://contextmode.ai/docs/engine/install).

### Install the plugin
<!-- {: .-snippet} -->

```bash
claude plugin install context-mode@context-mode
```
<!-- {: data-highlight="claude plugin install"} -->

**Installs the local Engine.** Restart Claude Code to load the hooks. See [Install](https://contextmode.ai/docs/engine/install).

