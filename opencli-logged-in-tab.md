---
title: How to drive a logged-in tab with OpenCLI
link_title: Drive a logged-in Chrome tab
subtitle: Control an existing Chrome tab
description: 'Run `opencli browser bind --session work` to control a Chrome tab that is already logged in, then reuse the session.'
category: Terminal
layout: snippet
parent: /opencli
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "OpenCLI 2.0.3."
links:
  - title: OpenCLI cheatsheet
    url: /opencli
  - title: Browser Bridge setup
    url: https://opencli.info/docs/guide/browser-bridge.html
---

## Browser sessions
<!-- {: .-snippets} -->

### Bind a tab
<!-- {: .-snippet} -->

```bash
opencli browser bind --session work
```
<!-- {: data-highlight="browser bind"} -->

**Binds the current tab.** Use the same session name in later commands; bound tabs are not idle-closed. See [Browser Bridge setup](https://opencli.info/docs/guide/browser-bridge.html).

### Read and interact
<!-- {: .-snippet} -->

```bash
opencli browser tab list --session work
opencli browser eval --tab <targetId> \
  'document.title' --session work
opencli browser screenshot shot.png \
  --session work
```
<!-- {: data-highlight="--tab"} -->

**Targets one tab.** `--tab` uses a target ID from `tab list`; omit it to use the session default. See [Tab targeting](https://opencli.info/docs/guide/browser-bridge.html#tab-targeting).

### Detach the tab
<!-- {: .-snippet} -->

```bash
opencli browser unbind --session work
```
<!-- {: data-highlight="browser unbind"} -->

**Detaches without closing.** `unbind` keeps the user tab; `browser close --session work` releases an owned session instead. See [Session lifecycle](https://opencli.info/docs/guide/browser-bridge.html#session-lifecycle).
