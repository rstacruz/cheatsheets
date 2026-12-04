---
title: Herdr app
subtitle: Desktop app for coding agents
logo: { set: icon-park-outline, name: monitor }
category: Agent IDEs
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18, herdr-core 0.1.19."
tier: t1
fragments:
  - "herdr-app"
  - "hc run --bg"
  - "hc attach"
  - "hc wait"
  - "space.new"
  - "tab.new"
  - "pane.split"
  - "alt-h/j/k/l"
  - "ctrl-shift-p"
  - "ctrl-shift-n"
  - "keys.json"
  - "layouts/"
  - "mods/"
  - "AGENTS.md"
  - "hc ls"
  - "hc send"
  - "layout.clone"
  - "herdr-app shot"
  - "hc exec"
keywords:
  - Herdr desktop app
  - coding agents
  - herdr-core
  - layouts
  - mods
intro: |
  [Herdr](https://herdr.dev) runs coding agents in terminals that survive closing the window. This reference covers spaces, layouts, mods, and the `hc` CLI.
links:
  - title: Download Herdr
    url: https://herdr.dev/download/
  - title: The Herdr guide
    url: https://herdr.dev/guide/
  - title: herdr-core
    url: https://herdr.dev/core/
  - title: GitHub repository
    url: https://github.com/herdrdev/herdr-app
---

## Getting started

### Install

#### Linux and macOS

```bash
curl -fsSL https://releases.herdr.dev/app/install.sh | sh
```

#### Windows

```powershell
irm https://releases.herdr.dev/app/install.ps1 | iex
```

Both installers add herdr-core. On Linux and macOS, `herdr-app` lands in `~/.local/bin`; add that to `PATH` if needed. The macOS build is Apple silicon, and Linux needs a desktop session with a Vulkan driver.

See: [Download](https://herdr.dev/download/)

### First run

```bash
herdr-app
```

#### Parts

| Part | Meaning |
| --- | --- |
| **Space** | One repo or task, on one machine |
| **Tab** | A piece of work in a space |
| **Pane** | A terminal or a mod panel |
| **Agent** | A terminal that reports its status |

Start an agent from the `+` in the tab bar. An unnamed space follows its first terminal's folder.

See: [Guide](https://herdr.dev/guide/)

### Architecture

```mermaid
flowchart LR
  accTitle: Herdr app on herdr-core
  accDescr: The app sits on herdr-core, which runs the terminals.
  App["`**Herdr app**<br>window, layouts, mods`"]
  Core["`**herdr-core**<br>persistent terminals`"]
  App -->|hc| Core
  Core --> Local["`**This computer**<br>local terminals`"]
  Core --> SSH["`**SSH machines**<br>remote cores`"]
```

Closing or updating the app leaves every terminal running in herdr-core. Closing a pane, tab, or space ends its terminals.

See: [herdr-core](https://herdr.dev/core/)

### The window

![Herdr window with spaces and agents in the sidebar, tabs above split panes](/assets/illustrations/herdr-app-window.svg "Spaces and agents on the left; tabs above the panes.")
<!-- {: .-figure } -->

- **Sidebar** Spaces by machine, then every agent
- **Tab bar** One tab per task; `+` starts an agent
- **Panes** Terminals and mod panels
<!-- {: .-term-tiles} -->

Click an agent to open it; `ctrl-shift-b` folds the sidebar (`cmd-b` on macOS).

See: [Guide](https://herdr.dev/guide/)

### Agent states

| State | Meaning |
| --- | --- |
| `working` | Busy on a turn |
| `blocked` | Waiting for you |
| `done` | Finished while you looked away |
| `idle` | Ready, or already seen |

A space or tab rolls up its most urgent agent: `blocked`, then `done`, `working`, `idle`.

See: [Herdr agents](./herdr-agents)

### Quit and restart

| Action | Effect |
| --- | --- |
| Quit or update the app | Terminals keep running |
| Close a pane, tab, or space | Ends its terminals |
| Reboot or core crash | Programs stop |
| `hc server stop` | Parks kept terminals |

After a reboot, kept panes return with a shell in their last folder. Herdr does not resume an agent's work.

See: [herdr-core](https://herdr.dev/core/)

## Keyboard

### Global keys

#### Linux and Windows

| Shortcut | Action |
| --- | --- |
| `ctrl-shift-n` | New space |
| `ctrl-shift-t` | New tab |
| `ctrl-shift-w` | Close tab |
| `ctrl-shift-x` | Close pane |
| `ctrl-shift-o` | Split right |
| --- | --- |
| `ctrl-shift-e` | Split down |
| `ctrl-shift-z` | Zoom pane |
| `ctrl-shift-l` | Next layout |
| `ctrl-shift-p` | Command palette |
| `ctrl-,` | Settings |
| `ctrl-shift-/` | Keybind help |

<!-- {: .-shortcuts} -->

On macOS: `cmd-n` new space, `cmd-t` new tab, `cmd-w` close tab, `cmd-shift-w` close pane, `cmd-d` / `cmd-shift-d` split right/down, `cmd-shift-enter` zoom, `cmd-shift-l` next layout, `cmd-shift-p` palette, `cmd-,` settings, `cmd-/` help; `cmd-1..9` picks tabs and `ctrl-1..9` picks spaces.

See: [Linux and Windows keys](https://github.com/herdrdev/herdr-app/blob/master/defaults/keys.json), [macOS keys](https://github.com/herdrdev/herdr-app/blob/master/defaults/keys.macos.json)

### Navigation

#### Linux and Windows

| Shortcut | Action |
| --- | --- |
| `alt-h/j/k/l` | Focus pane left/down/up/right |
| `alt-shift-h/j/k/l` | Swap pane |
| `alt-up` / `alt-down` | Previous / next agent |
| `alt-1..9` | Select space 1–9 |
| `ctrl-1..9` | Select tab 1–9 |
| `ctrl-tab` | Next tab |
| `f2` / `shift-f2` | Rename tab / space |

<!-- {: .-shortcuts} -->

On macOS, `cmd-alt` plus an arrow focuses panes, `cmd-alt-shift` plus an arrow swaps them, and `cmd-[` / `cmd-]` moves between agents. The mouse covers the same actions: click to focus, drag borders to resize, and right-click for menus.

See: [Linux and Windows keys](https://github.com/herdrdev/herdr-app/blob/master/defaults/keys.json), [macOS keys](https://github.com/herdrdev/herdr-app/blob/master/defaults/keys.macos.json)

### Mouse and selection

| Action | Effect |
| --- | --- |
| Drag pane border | Resize the split |
| Drag pane grip | Move the pane |
| Drag terminal text | Select; copies on release |
| `Shift` + drag | Select when the program owns the mouse |
| `ctrl-shift-f` | Search screen and history |
| `ctrl-shift-c` / `ctrl-shift-v` | Copy / paste (`cmd-c` / `cmd-v` on macOS) |

The find bar (`cmd-f` on macOS) searches scrollback without changing the selection; click the terminal to put Escape back in the program.

See: [Keyboard](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#keys-keysjson)

### Edit keys

```json
{
  "global": {
    "ctrl-alt-t": "tab.new",
    "ctrl-alt-r": {
      "command": "pane.split",
      "args": { "direction": "right" }
    }
  },
  "terminal": {
    "ctrl-alt-c": "terminal"
  }
}
```
<!-- {: data-highlight="ctrl-alt-t"} -->

#### Actions

| Action | Meaning |
| --- | --- |
| `tab.new` | Run an app command |
| `space.select:3` | Fill the first argument |
| `send:ls -la` | Type text into the terminal |
| `terminal` | Pass the key to the program |
| `hello.open` | Deliver to a mod's `nextCommand()` |

Sections are `global`, `layout:<name>`, `terminal`, and `mod:<name>`; the specific section wins. Edits apply live, a bad file keeps the last good version and writes `keys.error`, and new shipped bindings are not merged once you edit the file.

See: [Keys guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#keys-keysjson)

## Layouts

### Files

#### Folder

```text
~/.config/herdr-app/
├── AGENTS.md
├── settings.json
├── keys.json
├── layouts/
├── mods/
└── themes/
```

#### Paths

| Path | Purpose |
| --- | --- |
| `layouts/<name>.json` | The whole window |
| `keys.json` | Keys and actions |
| `settings.json` | Fonts, theme, sounds |
| `mods/<name>/main.js` | A panel |
| `themes/<name>.json` | Terminal colors |
| `AGENTS.md` | Guide written for agents |

`HERDR_APP_HOME` selects another folder. The app rewrites `AGENTS.md` and the `.d.ts` files on every start.

See: [Layouts guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#layouts-layoutsnamejson)

### Layout tree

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
    { "id": "work", "type": "column",
      "children": [
        { "id": "tabs", "type": "block",
          "content": { "mod": "tabs" } },
        { "id": "main", "type": "block",
          "content": { "tab": "active" } }
      ] }
  ]
}
```

#### Nodes

| Type | Shows |
| --- | --- |
| `row` / `column` | Children side by side / stacked |
| `stack` | One child at a time |
| `block` | A mod, terminal, tab, or agent |

`size` takes `{ "px": 240 }` or `{ "weight": 2 }`; `min`, `max`, and `hidden` tune a node.

See: [Layouts guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#layouts-layoutsnamejson)

### Clone and switch

```bash
herdr-app do layout.clone --name main --as mine
herdr-app do layout.switch --name mine
herdr-app do layout.reset --name main
```
<!-- {: data-highlight="layout.clone; layout.switch"} -->

Clones keep their mod references; clone a mod too before editing its code. Herdr restores its shipped layouts on start, and an edited shipped file is moved aside as `<name>-edited`.

See: [Commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md)

### Pane frames

```json
{
  "id": "main",
  "type": "block",
  "content": {
    "tab": "active",
    "pane": {
      "gap": 8,
      "radius": 10,
      "background": "surface",
      "border": { "width": 1, "color": "border" },
      "focus": { "width": 1, "color": "accent" }
    }
  }
}
```

`header` adds a mod to every pane; set `header.reveal: "hover"` to overlay it, and `lone: true` frames a tab's only pane.

See: [Pane frames](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#pane-frames)

### Theme and look

```json
{
  "theme": { "light": "paper", "dark": "graphite" },
  "font": "JetBrains Mono",
  "font_size": 14
}
```

Built-in themes are `graphite`, `ink`, `moss`, and `paper`; a file in `themes/` adds another. The `light` and `dark` pair follows the system appearance. A layout's look wins over `settings.json`, and the theme picker wins over both.

See: [The look](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#the-look-on-the-layout-cascading)

## Customize

### Settings

```json
{
  "zoom": 1,
  "font": "JetBrains Mono",
  "font_size": 16,
  "appearance": "dark",
  "sounds": { "enabled": true },
  "worktrees": { "directory": "~/Developer/worktrees" }
}
```

`settings.json` holds the person, not the layout: zoom, fonts, sounds, theme, and the New worktree folder. Changes apply live.

See: [Settings guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#the-person-settingsjson)

### Mod folder

#### Folder

```text
~/.config/herdr-app/mods/hello/
├── main.js
└── mod.json
```

#### Manifest

```json
{ "place": "right", "size": 320,
  "title": "Hello" }
```

`place` is `left`, `right`, `top`, `bottom`, or `none`; `none` waits for a layout to show it. The first copy docks once, then layouts decide.

See: [Mods guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#mods-modsname)

### Mod code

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

### Mod API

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
herdr-app check ~/.config/herdr-app/mods/hello
herdr-app status
herdr-app shot /tmp/window.png
```
<!-- {: data-highlight="herdr-app check"} -->

Saving reloads every copy in place. `check` renders the mod once; `status` lists file and mod errors; `shot` captures the real frame, even when covered.

See: [Mods guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#changing-things-safely)

## herdr-core

### Run and attach

```bash
hc run cargo test
hc run --bg --name web bun dev
hc attach web
hc ls
```
<!-- {: data-highlight="hc run; hc attach"} -->

`hc run` waits and returns the exit code; `--bg` returns at once. After 180 seconds `hc run` leaves the program running and prints its address. Detach with `ctrl+\`.

See: [herdr-core](https://herdr.dev/core/)

### Read and send

```bash
hc read --lines 100 web
hc send web "npm test"
hc keys web esc
hc wait web --output ready
hc interrupt web
```
<!-- {: data-highlight="hc read; hc send"} -->

`read --lines 0` shows only the visible screen. `send` pastes and presses Enter; `wait --output` matches text printed after the wait starts.

See: [hc manual](https://herdr.dev/core/)

### Agents

```bash
hc run --bg --name review claude \
  "Review src/x.rs; no other files"
hc wait review
hc read --lines 60 review
```
<!-- {: data-highlight="hc wait"} -->

A child reports with `hc send <parent-id> "done"`; `wait` returns status, not output, so read afterward. `hc run` without a command starts a shell.

See: [herdr-core](https://herdr.dev/core/)

### Remote files

```bash
hc run --on vps --cwd /srv/app cargo test
hc exec --on vps --cwd /srv/app git status
hc file read --on vps /srv/app/main.rs
hc file edit --on vps /srv/app/main.rs \
  --old 'let x = 1;' --new 'let x = 2;'
```
<!-- {: data-highlight="hc file"} -->

Remote paths start at that machine's home; `--cwd` sets the folder. `file edit` needs the old text exactly once, and all `--old`/`--new` pairs succeed or none do.

See: [hc manual](https://herdr.dev/core/)

### Status protocol

```bash
printf '\e]7501;state=blocked:app=my-agent\e\\'
```
<!-- {: data-highlight="state=blocked"} -->

Any program in a pane can report with OSC 7501. States are `idle`, `working`, `blocked`, and `done`; the protocol also accepts `error`, and a program that never reports stays a plain terminal.

See: [herdr-core](https://herdr.dev/core/)

### Server and update

```bash
hc server status
hc server stop
hc update
```
<!-- {: data-highlight="hc server; hc update"} -->

`server stop` parks kept terminals; the next core start gives them shells. `hc update` keeps running terminals and restarts an older core.

See: [hc manual](https://herdr.dev/core/)

## App CLI

### Inspect

```bash
herdr-app ls
herdr-app status
herdr-app commands
```
<!-- {: data-highlight="herdr-app ls"} -->

`ls` prints spaces, their tabs, and their terminals with pane IDs. `status` shows the layout, focus, overlays, and file errors; `commands` works without a window.

See: [Commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md)

### Run a command

```bash
herdr-app do space.new --name api \
  --folder /path/to/api
herdr-app do tab.new --name "fix login" \
  --argv '["claude"]' --task "Look at the login bug"
herdr-app do pane.split --direction right \
  --pane p12
herdr-app do agent.focus --terminal t7
```
<!-- {: data-highlight="herdr-app do"} -->

`do` prints the created IDs, or `{ "error": "..." }` and exits 1. Pass `--focus false` to make a space or tab without showing it; `--machine` places it on another computer.

See: [Commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md)

### Screenshot and feedback

```bash
herdr-app shot /tmp/window.png
herdr-app check ~/.config/herdr-app/mods/hello
herdr-app feedback "The sidebar froze"
```
<!-- {: data-highlight="herdr-app shot; herdr-app feedback"} -->

`shot` saves the window's own frame at full pixel size. `feedback` drafts a report for you to review; it never sends by itself.

See: [herdr-app skill](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md)

## Also see

- [Herdr TUI cheatsheet](./herdr-tui)
- [Herdr keys cheatsheet](./herdr-keys)
- [Herdr agents cheatsheet](./herdr-agents)
- [tmux cheatsheet](./tmux)
- [Claude Code cheatsheet](./claude-code)
<!-- {: .-also-see} -->
