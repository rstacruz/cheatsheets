---
title: How to import Claude Code settings into Grok Build CLI
link_title: Import Claude settings into Grok Build
subtitle: Move settings and sessions
logo: { src: /assets/logos/grok-build-v2.svg, mono: true }
category: Agents
layout: snippet
parent: /grok-build-cli
description: 'Run `/import-claude` in the TUI to bring over permissions, MCP servers, and hooks; use `/resume-claude` to continue an old Claude Code session.'
last_verified_with: "Grok Build CLI 2.0.13."
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
links:
  - title: Grok Build CLI cheatsheet
    url: /grok-build-cli
  - title: Modes and commands
    url: https://docs.grok.com/build/modes-and-commands
  - title: Announcement
    url: https://grok.com/news/cursor-is-now-grok-build
---

## Bring over settings
<!-- {: .-snippets} -->

### Import settings
<!-- {: .-snippet} -->

```text
/import-claude
```
<!-- {: data-highlight="/import-claude"} -->

**Opens the import dialog.** Grok brings over permissions, environment variables, MCP servers, and hooks. See [Modes and commands](https://docs.grok.com/build/modes-and-commands#core-tui-commands).

### Continue a session
<!-- {: .-snippet} -->

```text
/resume-claude
/resume-codex
```
<!-- {: data-highlight="/resume-claude; /resume-codex"} -->

**Picks up old work.** With no argument each command uses the newest session for this folder. See [Modes and commands](https://docs.grok.com/build/modes-and-commands#core-tui-commands).

### Check what loaded
<!-- {: .-snippet} -->

```text
/context
```
<!-- {: data-highlight="/context"} -->

**Lists loaded instructions.** `/context` shows usage and the AGENTS.md and project rule files in the session. See [Changelog](https://grok.com/product/build/changelog).
