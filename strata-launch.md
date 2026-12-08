---
title: How to launch a local model with Strata
link_title: Launch a Strata model
subtitle: Start the local server
logo: { set: icon-park-outline, name: chip }
category: Apps
layout: snippet
parent: /strata
description: 'Run `strata launch` to pick a model and start the local server; add `strata launch --plan` to preview the download first.'
last_verified_with: "Strata 0.2.29."
last_verified_at: 2026-12-09
created_at: 2026-12-09
updated: 2026-12-09
links:
  - title: Terminal launch guide
    url: https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md
  - title: Install guide
    url: https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#the-terminal
---

## Launch
<!-- {: .-snippets} -->

### Launch the terminal app
<!-- {: .-snippet} -->

```bash
strata launch
```
<!-- {: data-highlight="strata launch"} -->

**Starts guided setup.** Choose a model, context, and access; Strata then serves it and opens the monitor. See [Terminal launch](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md).

### Preview a launch
<!-- {: .-snippet} -->

```bash
strata launch --family qwen --model q2_0 --plan
```
<!-- {: data-highlight="--plan"} -->

**Shows the plan without changes.** It lists the model, context, and missing downloads. See [Terminal launch](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md).

### Serve without screens
<!-- {: .-snippet} -->

```bash
strata launch --family qwen --model q2_0 \
  --yes --no-tui
```
<!-- {: data-highlight="--no-tui"} -->

**Prints the address and returns.** The server keeps running in the background until stopped. See [Install guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#the-terminal).

### Stop the server
<!-- {: .-snippet} -->

```bash
strata launch --stop
```
<!-- {: data-highlight="--stop"} -->

**Stops the running model.** It unloads the model and frees graphics memory. See [Terminal launch](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md).
