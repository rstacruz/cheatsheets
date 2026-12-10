---
title: How to check Context Mode setup with doctor
link_title: Check Context Mode setup
subtitle: Verify hooks and index
description: 'Run `context-mode doctor` to check Context Mode from D1 to D11; each row shows PASS or the exact command that fixes it.'
layout: snippet
parent: /context-mode
category: Agent add-ons
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Context Mode Engine 2.2.12."
fragments:
  - "context-mode"
  - "doctor"
  - "mode doctor"
  - "/ctx-doctor"
  - "ctx-doctor"
  - "setup"
  - "setup --agents"
  - "--agents"
  - "--agents codex"
  - "codex"
  - "PASS"
  - "D1 to D11"
links:
  - title: Doctor checks and repair
    url: https://contextmode.ai/docs/engine/doctor
---

## Check the install
<!-- {: .-snippets} -->

### Run from a terminal
<!-- {: .-snippet} -->

```bash
context-mode doctor
```
<!-- {: data-highlight="context-mode doctor"} -->

**Checks every installed agent.** The terminal command ships with npm, so plugin users need `npm i -g context-mode` once. Each check from D1 to D11 shows PASS or the fix command. See [Doctor](https://contextmode.ai/docs/engine/doctor).

### Run inside the agent
<!-- {: .-snippet} -->

```bash
/ctx-doctor
```
<!-- {: data-highlight="/ctx-doctor"} -->

**Calls the same check in-chat.** Agents with slash commands expose it directly. See [Doctor](https://contextmode.ai/docs/engine/doctor).

### Repair a failed check
<!-- {: .-snippet} -->

```bash
context-mode setup --agents codex
```
<!-- {: data-highlight="--agents codex"} -->

**Rewrites the agent's entries.** Setup backs up every file it touches under `~/.context-mode/backups`. See [Doctor](https://contextmode.ai/docs/engine/doctor).
