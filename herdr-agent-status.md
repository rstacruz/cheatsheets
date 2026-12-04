---
title: How to show a program as an agent in Herdr
link_title: Report agent status
subtitle: OSC 7501 status reports
description: "Write an OSC 7501 report such as `state=working:app=my-agent` from a program to show it as an agent."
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
---

## Reporting status
<!-- {: .-snippets} -->

### One-line report
<!-- {: .-snippet} -->

```bash
printf '\e]7501;state=working:app=my-agent\e\\'
```
<!-- {: data-highlight="state=working" } -->

**Makes the program an agent.** Herdr puts it in the sidebar with the reported state. See [herdr-core](https://herdr.dev/core/).

### Report a block
<!-- {: .-snippet} -->

```bash
printf '\e]7501;state=blocked:app=my-agent\e\\'
printf '\e]7501;state=idle:app=my-agent\e\\'
```
<!-- {: data-highlight="state=blocked" } -->

**Shows a blocked program.** States are `idle`, `working`, `blocked`, `done`, and `error`; `done` means it finished unseen. See [herdr-core](https://herdr.dev/core/).

### Check the sidebar
<!-- {: .-snippet} -->

```bash
hc ls
hc get t7
```
<!-- {: data-highlight="hc get t7" } -->

**Reads the core's view.** A program that never reports stays a plain terminal, not an agent. See [herdr-core](https://herdr.dev/core/).
