---
title: How to open a Herdr space and start an agent from the CLI
link_title: Start an agent in Herdr
subtitle: Script spaces and agents
description: "Run `herdr-app do space.new --name api --folder ~/code/api --argv '[\"claude\"]' --task 'Fix the login bug'`."
layout: snippet
parent: /herdr-app
category: Agent IDEs
logo: { src: /assets/logos/herdr.svg, mono: true }
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18."
links:
  - title: Herdr app commands
    url: https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md
---

## From the CLI
<!-- {: .-snippets} -->

### New space with an agent
<!-- {: .-snippet} -->

```bash
herdr-app do space.new --name api \
  --folder ~/code/api --argv '["claude"]' \
  --task "Fix the login bug"
```
<!-- {: data-highlight="space.new" } -->

**Creates the space and agent.** The task becomes the agent's first message; add `--focus false` to keep the current space shown. See [commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md).

### Add a tab
<!-- {: .-snippet} -->

```bash
herdr-app do tab.new --name "fix login" \
  --argv '["claude"]' --task "Look at the bug"
```
<!-- {: data-highlight="tab.new" } -->

**Starts in the selected space.** Without `--folder`, the tab starts in the focused terminal's folder. See [commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md).

### Inspect and target
<!-- {: .-snippet} -->

```bash
herdr-app ls
herdr-app do agent.focus --terminal t7
herdr-app do pane.split --direction right \
  --pane p12
```
<!-- {: data-highlight="herdr-app ls" } -->

**Uses IDs from `ls`.** `do` prints created IDs, or `{ "error": ... }` and exits 1. See [commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md).
