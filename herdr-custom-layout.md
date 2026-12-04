---
title: How to make a custom Herdr layout
link_title: Make a Herdr layout
subtitle: Arrange the desktop window
description: "Run `herdr-app do layout.clone --name main --as mine` to copy the shipped Herdr layout, then edit `layouts/mine.json`."
layout: snippet
parent: /herdr-app
category: Agent IDEs
logo: { src: /assets/logos/herdr.svg, mono: true }
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18."
links:
  - title: Layouts guide
    url: https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#layouts-layoutsnamejson
  - title: Herdr app commands
    url: https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md
---

## Copy and edit
<!-- {: .-snippets} -->

### Duplicate a layout
<!-- {: .-snippet} -->

```bash
herdr-app do layout.clone --name main --as mine
herdr-app do layout.switch --name mine
```
<!-- {: data-highlight="layout.clone" } -->

**Copies the shipped layout.** Clones are yours; Herdr's `main`, `terminals`, and `win98` reset on start. See [layouts guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#layouts-layoutsnamejson).

### Arrange blocks
<!-- {: .-snippet} -->

```json
{
  "id": "root",
  "type": "row",
  "children": [
    { "id": "sidebar", "type": "column",
      "size": { "px": 240 },
      "children": [
        { "id": "agents", "type": "block",
          "content": { "mod": "agents" } }
      ] },
    { "id": "main", "type": "block",
      "content": { "tab": "active" } }
  ]
}
```
<!-- {: data-highlight="row; column; block" } -->

**Uses rows, columns, and blocks.** A block holds a `mod`, `terminal`, `tab`, or `agent`; `size` takes `px` or `weight`. See [layouts guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#layouts-layoutsnamejson).

### Switch and reset
<!-- {: .-snippet} -->

```bash
herdr-app do layout.switch --name mine
herdr-app do layout.reset --name main
```
<!-- {: data-highlight="layout.reset" } -->

**Switches to the layout.** `layout.reset` resets a shipped layout and its saved sizes and toggles. See [commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md).
