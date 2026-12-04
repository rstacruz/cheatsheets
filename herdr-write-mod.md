---
title: How to write a Herdr app mod
link_title: Write a Herdr mod
subtitle: Panels in plain JavaScript
description: "Create `mods/hello/main.js` with a `View` class, add `mod.json`, then run `herdr-app check` on the folder."
layout: snippet
parent: /herdr-mods
category: Agent IDEs
logo: { src: /assets/logos/herdr.svg, mono: true }
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18."
links:
  - title: Herdr mods cheatsheet
    url: ./herdr-mods
  - title: Layouts and mods
    url: https://github.com/herdrdev/herdr-app/blob/master/docs/mods.md
---

## A minimal mod
<!-- {: .-snippets} -->

### Create the folder
<!-- {: .-snippet} -->

#### Folder

```text
~/.config/herdr-app/mods/hello/
├── main.js
└── mod.json
```
<!-- {: data-highlight="mods/hello" } -->

#### Manifest

```json
{ "place": "right", "size": 320,
  "title": "Hello" }
```
<!-- {: data-highlight="place" } -->

**Docks on first load.** `place` is `left`, `right`, `top`, `bottom`, or `none`; `none` waits for a layout. See [mods](https://github.com/herdrdev/herdr-app/blob/master/docs/mods.md).

### Draw a view
<!-- {: .-snippet} -->

```js
import { View, div } from "gpui-kit";
import { agents } from "herdr";

export default class Hello extends View {
  render() {
    return div()
      .p(12)
      .child(`${agents().length} agents`);
  }
}
```
<!-- {: data-highlight="agents()" } -->

**Describes GPUI elements, not HTML.** There is no DOM, CSS, or `setTimeout`; `gpui-kit.d.ts` and `herdr.d.ts` list the API. See [gpui-kit](https://gpui-kit.com).

### Check it
<!-- {: .-snippet} -->

```bash
herdr-app check ~/.config/herdr-app/mods/hello
herdr-app status
herdr-app shot /tmp/hello.png
```
<!-- {: data-highlight="herdr-app check" } -->

**Renders the mod once.** A broken save keeps the last working copy and shows the error in `herdr-app status`; `shot` shows the real frame. See [mods](https://github.com/herdrdev/herdr-app/blob/master/docs/mods.md).
