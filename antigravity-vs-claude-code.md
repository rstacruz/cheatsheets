---
title: How to choose between Antigravity and Claude Code
link_title: Antigravity vs Claude Code
subtitle: Pick the right agent tool
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
layout: snippet
parent: /antigravity
description: 'Choose Antigravity for the App, `agy` CLI, and in-app artifacts; choose Claude Code for terminal-first work and live claude.ai pages.'
last_verified_with: "Antigravity App 2.43.1, CLI 1.6.4, Claude Code 2.1.358."
created_at: 2026-12-05
updated: 2026-12-28
last_verified_at: 2026-12-28
fragments:
  - "Antigravity"
  - "Claude Code"
  - "no editor"
  - "terminal"
  - "Ctrl+R"
  - "/artifacts"
  - "claude --chrome"
  - "Gemini 4 Neon"
  - "/model opus"
  - "claude.ai"
  - "Bring over"
  - "shareable pages"
links:
  - title: Antigravity cheatsheet
    url: /antigravity
  - title: Antigravity overview
    url: https://antigravity.google/docs/overview/
  - title: Claude Code overview
    url: https://code.claude.com/docs/en/overview
---

## Choose a tool
<!-- {: .-snippets} -->

### Compare surfaces
<!-- {: .-snippet} -->

```bash
agy
claude
```
<!-- {: data-highlight="agy; claude"} -->

**Different primary surfaces.** Antigravity's App has no editor; Claude Code starts in the terminal. See [Antigravity overview](https://antigravity.google/docs/overview/).

### Compare artifacts
<!-- {: .-snippet} -->

```text
Ctrl+R          # Antigravity Review
/artifacts      # Claude Code list
```
<!-- {: data-highlight="Ctrl+R; /artifacts"} -->

**The word means different things.** Antigravity artifacts are review units; Claude Code publishes shareable pages. See [Claude Code artifacts](https://code.claude.com/docs/en/artifacts).

### Compare browser control
<!-- {: .-snippet} -->

```bash
agy -i "/browser check the layout"
claude --chrome
```
<!-- {: data-highlight="/browser; --chrome"} -->

**Both can drive a browser.** Antigravity uses a built-in browser or Chrome DevTools MCP; Claude Code uses its extension. See [Antigravity browser](https://antigravity.google/docs/browser/).

### Compare models
<!-- {: .-snippet} -->

```text
/model Gemini 4 Neon
/model opus
```
<!-- {: data-highlight="/model"} -->

**Model catalogs differ.** Antigravity mixes Gemini and Claude on paid plans; Claude Code runs Claude models across several providers. See [Models](https://antigravity.google/docs/models/).

### Bring over your setup
<!-- {: .-snippet} -->

```text
App → Bring over my setup
```
<!-- {: data-highlight="Bring over"} -->

**Imports from other agents.** The App's migration imports MCP servers, skills, slash commands, subagents, rules, and instructions into a plugin. See [Migration](https://antigravity.google/docs/migration/claude-code).
