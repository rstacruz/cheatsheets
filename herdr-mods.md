---
title: Herdr mods
subtitle: JavaScript panels for Herdr
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18."
tier: t1
fragments:
  - "mods/hello/"
  - "main.js"
  - "mod.json"
  - "place"
  - "gpui-kit"
  - "View"
  - "div()"
  - "agents()"
  - "run()"
  - "herdr-app check"
  - "herdr-app shot"
  - "openOverlay"
  - "watchFolder"
  - "pane.split"
  - "readTextFile"
  - "setShared"
keywords:
  - Herdr mods
  - GPUI
  - JavaScript panels
  - layouts
  - desktop app
intro: |
  [Herdr](https://herdr.dev) mods draw panels, menus, and dialogs in JavaScript with GPUI. This reference covers the folder, manifest, API, and live reload.
links:
  - title: Mods guide
    url: https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#mods-modsname
  - title: gpui-kit
    url: https://gpui-kit.com
  - title: herdr.d.ts
    url: https://github.com/herdrdev/herdr-app/blob/master/defaults/herdr.d.ts
  - title: Herdr app cheatsheet
    url: ./herdr-app
---

## Mods

### Folder

```text
~/.config/herdr-app/mods/hello/
├── main.js
└── mod.json
```

A mod is a folder with a `main.js` view and a `mod.json` manifest. More `.js` and `.svg` files sit beside them; fonts go in a `fonts/` folder.

See: [Mods guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#mods-modsname)

### Manifest

```json
{ "place": "right", "size": 320,
  "title": "Hello" }
```

`place` is `left`, `right`, `top`, `bottom`, or `none`; `none` waits for a layout to show it. The first copy docks once, then layouts decide.

See: [Mods guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#mods-modsname)

### Code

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

Mods describe native GPUI elements, not HTML: there is no DOM, CSS, or `setTimeout`. `gpui-kit.d.ts` and `herdr.d.ts` are the API for this version.

See: [gpui-kit](https://gpui-kit.com)

### API

| Import | Use |
| --- | --- |
| `spaces()`, `agents()` | The live window model |
| `run("pane.split", …)` | Run an app command |
| `hc([...])`, `exec(...)` | Run programs |
| `readTextFile`, `writeTextFile` | Read and write files |
| `theme()`, `shared()` | Look and saved state |
| `openOverlay`, `notify` | Dialogs and notices |
| `watchFolder` | Live folder updates |

Mods are trusted JavaScript with command and network access; read a mod before installing it.

See: [herdr.d.ts](https://github.com/herdrdev/herdr-app/blob/master/defaults/herdr.d.ts)

### Check and reload

```bash
# check the mod
herdr-app check ~/.config/herdr-app/mods/hello
```
<!-- {: data-highlight="herdr-app check"} -->

```bash
# show file and mod errors
herdr-app status
```

```bash
# capture the real frame
herdr-app shot /tmp/window.png
```

Saving reloads every copy in place. `check` renders the mod once; `status` lists file and mod errors; `shot` captures the real frame, even when covered.

See: [Mods guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#changing-things-safely)

## Layouts

### Place in a layout

```json
{ "id": "hello", "type": "block",
  "content": { "mod": "hello" } }
```

A layout block points at the mod folder by name. Give each node a unique `id`; layouts can place the same mod beside terminals or in a floating block.

See: [Layouts guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#layouts-layoutsnamejson)

### Split beside a terminal

```bash
herdr-app do pane.split --direction right \
  --mod hello
```

`pane.split` takes `--mod` instead of `--argv` to open a panel beside the focused pane. Pass `--props` when the mod needs a file or folder.

See: [Commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md)

### Float over a pane

```json
{
  "id": "root",
  "type": "column",
  "children": [
    { "id": "main", "type": "block",
      "content": { "tab": "active" } }
  ],
  "floating": [
    { "id": "hello", "content": { "mod": "hello" },
      "edge": "left", "align": "center" }
  ]
}
```

A floating block sits over its node, snaps to an edge, and moves with a drag. Add `peek` to turn a side edge into a drawer.

See: [Floating blocks](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#floating-blocks)
