---
title: How to install Weave Router for Claude Code
link_title: Weave Router for Claude Code
subtitle: Route Claude Code through Weave
logo: { src: /assets/logos/weave-router.svg }
category: Agents
layout: snippet
parent: /weave-router
description: 'Run `npx @weave-os/router --claude` to route Claude Code through Weave Router; use `off --claude` to go direct to Anthropic.'
last_verified_with: "Weave Router 0.2.44, @weave-os/router 0.2.44."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Claude Code guide
    url: https://weaveos.com/router/claude-code
  - title: Weave Router cheatsheet
    url: ./weave-router
---

## Claude Code
<!-- {: .-snippets} -->

### Install for Claude Code
<!-- {: .-snippet} -->

```bash
# user scope, every project
npx @weave-os/router --claude
```

```bash
# per-repo install; key stays out of git
npx @weave-os/router --claude --scope project
```
<!-- {: data-highlight="--claude; --scope project"} -->

**Routes Claude Code through Weave.** The installer patches `~/.claude/settings.json` (or `<repo>/.claude/` with `--scope project`); Anthropic plan credentials still pass through to `api.anthropic.com`. See the [Claude Code guide](https://weaveos.com/router/claude-code).

### Switch off, on, and status
<!-- {: .-snippet} -->

```bash
# back to direct Anthropic (config kept)
npx @weave-os/router off --claude
```
<!-- {: data-highlight="router off"} -->

```bash
# route through Weave again
npx @weave-os/router on --claude
```
<!-- {: data-highlight="router on"} -->

```bash
# is Claude Code routed or direct?
npx @weave-os/router status --claude
```
<!-- {: data-highlight="router status"} -->

**Off, on, and status.** Claude Code reads its router setting at launch, so quit and reopen it after toggling; `--uninstall --claude` removes the config entirely. See the [installation guide](https://github.com/weave-os/router/blob/main/install/README.md).

### Force a model in a session
<!-- {: .-snippet} -->

```text
/force-model <model-id>
/unforce-model
```
<!-- {: data-highlight="/force-model"} -->

**Pins one model per session.** `/force-model` (aliases `/model`, `/fm`) beats automatic routing for the session; `/unforce-model` clears the pin. See [forcing a model](https://github.com/weave-os/router/blob/main/docs/CONFIGURATION.md#forcing-a-model-or-a-routing-cluster).
