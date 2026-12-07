---
title: How to run a coding agent in the background with herdr-core
link_title: Run a background agent
subtitle: Agents that outlive the app
description: "Run `hc run --bg --name review claude \"review src/x.rs\"` to start an agent in a terminal that outlives the app."
layout: snippet
parent: /herdr-app
category: Agent IDEs
logo: { src: /assets/logos/herdr.svg, mono: true }
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "herdr-core 0.1.19."
links:
  - title: herdr-core
    url: https://herdr.dev/core/
  - title: hc manual
    url: https://raw.githubusercontent.com/herdrdev/herdr-core/master/skills/herdr-core/SKILL.md
---

## Launch and collect
<!-- {: .-snippets} -->

### Start an agent
<!-- {: .-snippet} -->

```bash
hc run --bg --name review claude \
  "Review src/x.rs only"
hc wait review
hc read --lines 60 review
```
<!-- {: data-highlight="hc run --bg" } -->

**Returns and keeps it running.** `wait` returns when the agent stops working, and `read` shows its screen. Started from a shell, add `--outlive-parent` to survive that shell. See [herdr-core](https://herdr.dev/core/).

### Send another turn
<!-- {: .-snippet} -->

```bash
hc send review "Now check the tests"
hc wait review --timeout 300
```
<!-- {: data-highlight="hc wait" } -->

**Waits for the new turn.** `wait` checks in every 180 seconds by default; on an agent it returns status, not output. See [hc manual](https://raw.githubusercontent.com/herdrdev/herdr-core/master/skills/herdr-core/SKILL.md).

### Clean up
<!-- {: .-snippet} -->

```bash
hc kill review
hc rm review
```
<!-- {: data-highlight="hc kill" } -->

**Ends and removes the terminal.** `kill` ends the program and its children; `rm` removes the finished record. See [hc manual](https://raw.githubusercontent.com/herdrdev/herdr-core/master/skills/herdr-core/SKILL.md).
