---
title: How to install Superpowers
link_title: Install Superpowers
subtitle: Add the skills pack
logo: { set: icon-park-outline, name: power }
category: Agents
layout: snippet
parent: /superpowers
description: "Run `/plugin install superpowers@claude-plugins-official` in Claude Code; Gemini CLI, OpenCode, Pi, and Cursor each have their own install command."
last_verified_with: "obra/superpowers 7.0.2."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Superpowers cheatsheet
    url: ./superpowers
  - title: Installation
    url: https://github.com/obra/superpowers#installation
---

## Install
<!-- {: .-snippets} -->

### Claude Code
<!-- {: .-snippet} -->

```text
superpowers@claude-plugins-official
```
<!-- {: data-highlight="superpowers@claude-plugins-official"} -->

**Installs from the official marketplace.** Run `/plugin install` with this plugin id. The alternate marketplace needs `/plugin marketplace add obra/superpowers-marketplace` first. See [Claude Code install](https://github.com/obra/superpowers#claude-code).

### Other harnesses
<!-- {: .-snippet} -->

```bash
gemini extensions install \
  https://github.com/obra/superpowers
pi install git:github.com/obra/superpowers
```
<!-- {: data-highlight="gemini extensions install; pi install"} -->

**Installs per harness.** OpenCode V2 uses `"plugins": ["superpowers@git+https://github.com/obra/superpowers.git"]` in `opencode.json`. See [OpenCode guide](https://github.com/obra/superpowers/blob/v7.0.2/docs/README.opencode.md).

### Check the install
<!-- {: .-snippet} -->

```text
Let's make a react todo list
```
<!-- {: data-highlight="Let's make a react todo list"} -->

**Checks the skill fires.** `brainstorming` should ask about intent before any code is written. See [Basic workflow](https://github.com/obra/superpowers#the-basic-workflow).
