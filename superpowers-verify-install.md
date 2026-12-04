---
title: How to check Superpowers fires before code
link_title: Verify Superpowers install
subtitle: Confirm skills activate
logo: { set: icon-park-outline, name: power }
category: Agents
layout: snippet
parent: /superpowers
description: "Send `Let's make a react todo list` to check Superpowers; `brainstorming` should ask about intent before any code is written, not start building."
last_verified_with: "obra/superpowers 7.0.2."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Superpowers cheatsheet
    url: ./superpowers
  - title: Acceptance test
    url: https://github.com/obra/superpowers/blob/v7.0.2/AGENTS.md
---

## Verify
<!-- {: .-snippets} -->

### Acceptance prompt
<!-- {: .-snippet} -->

```text
Let's make a react todo list
```
<!-- {: data-highlight="Let's make a react todo list"} -->

**Uses the upstream check.** A working install responds with questions about what to build, not a scaffolded app. See [AGENTS.md](https://github.com/obra/superpowers/blob/v7.0.2/AGENTS.md).

### Expected first skill
<!-- {: .-snippet} -->

```text
Using brainstorming to draw out intent
```
<!-- {: data-highlight="Using brainstorming"} -->

**Announces the skill.** The bootstrap requires `Using [skill] to [purpose]` before following it. Claude Code prefixes names with `superpowers:`. See [using-superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/using-superpowers/SKILL.md).

### When nothing fires
<!-- {: .-snippet} -->

```text
superpowers:brainstorming add SSO to the console
```
<!-- {: data-highlight="superpowers:brainstorming"} -->

**Invokes the skill directly.** If that works, the bootstrap is missing; on OpenCode use the `skill` tool with the bare name `brainstorming`. See [OpenCode guide](https://github.com/obra/superpowers/blob/v7.0.2/docs/README.opencode.md).
