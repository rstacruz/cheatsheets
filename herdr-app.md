---
title: Herdr app
subtitle: Desktop app for coding agents
logo: { set: icon-park-outline, name: monitor }
category: Agent IDEs
created_at: 2026-12-04
updated: 2026-12-15
last_verified_at: 2026-12-15
last_verified_with: "Herdr app 0.1.21, herdr-core 0.1.23."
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

Both installers add herdr-core. On Linux and macOS, `herdr-app` lands in `~/.local/bin`; add that to `PATH` if needed. The macOS build is Apple silicon, and Linux needs a desktop session with a Vulkan driver. Launch it with `herdr-app`.

See: [Download](https://herdr.dev/download/)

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

#### Parts

| Part | Meaning |
| --- | --- |
| **Space** | One repo or task, on one machine |
| **Tab** | A piece of work in a space |
| **Pane** | A terminal or a mod panel |
| **Agent** | A terminal that reports its status |

Closing the app leaves terminals running; closing a pane, tab, or space ends them. After a reboot, kept panes return in their folders; OSC 7577 programs resume.

See: [herdr-core](https://herdr.dev/core/)

### The window

![Herdr window with the sidebar, tab bar, and split panes outlined](/assets/illustrations/herdr-app-window.svg "Sidebar, tabs, and panes, outlined.")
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
├── programs.json
├── layouts/
├── mods/
└── themes/
```

#### Paths

| Path | Purpose |
| --- | --- |
| `layouts/<name>.json` | The whole window |
| `keys.json` | Keys and actions |
| `programs.json` | How programs show (name, icon, tile) |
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
# copy the shipped layout
herdr-app do layout.clone --name main --as mine
```
<!-- {: data-highlight="layout.clone"} -->

```bash
# switch to the copy
herdr-app do layout.switch --name mine
```
<!-- {: data-highlight="layout.switch"} -->

```bash
# restore the shipped main
herdr-app do layout.reset --name main
```
<!-- {: data-highlight="layout.reset"} -->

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
<!-- {: data-highlight="pane"} -->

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
<!-- {: data-highlight="theme"} -->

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

### Mods

```text
~/.config/herdr-app/mods/
```

Panels, menus, and dialogs are JavaScript programs in `mods/<name>/`. Each has a `main.js` and `mod.json`.

[Herdr mods cheatsheet](./herdr-mods)
<!-- {: .-crosslink} -->

## herdr-core

### Run and attach

```bash
# run it and wait
hc run cargo test
```
<!-- {: data-highlight="hc run"} -->

```bash
# start a server in the background
hc run --bg --name web bun dev
```
<!-- {: data-highlight="--bg"} -->

```bash
# take over its terminal
hc attach web
```
<!-- {: data-highlight="hc attach"} -->

```bash
# list live terminals
hc ls
```

`hc run` waits and returns the exit code; `--bg` returns immediately. After 180 seconds `hc run` leaves the program running and prints its address. Detach with `ctrl+\`.

See: [herdr-core](https://herdr.dev/core/)

### Read and send

```bash
# read the last 100 lines
hc read --lines 100 web
```
<!-- {: data-highlight="hc read"} -->

```bash
# send a command
hc send web "npm test"
```
<!-- {: data-highlight="hc send"} -->

```bash
# press a key
hc keys web esc
```

```bash
# wait for output
hc wait web --output ready
```

```bash
# stop the current turn
hc interrupt web
```

`read --lines 0` shows only the visible screen. `send` pastes and presses Enter; `wait --output` matches text printed after the wait starts.

See: [hc manual](https://herdr.dev/core/)

### Agents

```bash
# start an agent with a task
hc run --bg --name review claude \
  "Review src/x.rs; no other files"
```

```bash
# wait for it to stop
hc wait review
```
<!-- {: data-highlight="hc wait"} -->

```bash
# read its screen
hc read --lines 60 review
```

A child reports with `hc send <parent-id> "done"`; `wait` returns status, not output, so read afterward. `hc run` without a command starts a shell.

See: [herdr-core](https://herdr.dev/core/)

### Remote files

```bash
# run on another machine
hc run --on vps --cwd /srv/app cargo test
```
<!-- {: data-highlight="--on"} -->

```bash
# run without a terminal; ends after 60 s
# (--timeout raises it, at most 600)
hc exec --on vps --cwd /srv/app git status
```

```bash
# read a file there
hc file read --on vps /srv/app/main.rs
```

```bash
# edit a file there
hc file edit --on vps /srv/app/main.rs \
  --old 'let x = 1;' --new 'let x = 2;'
```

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
# show the core
hc server status
```
<!-- {: data-highlight="hc server"} -->

```bash
# stop the core
hc server stop
```

```bash
# update and restart
hc update
```
<!-- {: data-highlight="hc update"} -->

`server stop` parks kept terminals; the next start resumes OSC 7577 programs or opens shells. `hc update` keeps running terminals and restarts an older core.

See: [hc manual](https://herdr.dev/core/)

## App CLI

### Inspect

```bash
# list spaces, tabs, and terminals
herdr-app ls
```
<!-- {: data-highlight="herdr-app ls"} -->

```bash
# show the window state
herdr-app status
```

```bash
# list every command
herdr-app commands
```

`ls` prints spaces, their tabs, and their terminals with pane IDs. `status` shows the layout, focus, overlays, and file errors; `commands` works without a window.

See: [Commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md)

### Run a command

```bash
# create a space rooted at a repo
herdr-app do space.new --name api \
  --folder /path/to/api
```

```bash
# start a task tab with its agent
herdr-app do tab.new --name "fix login" \
  --argv '["claude"]' --task "Look at the login bug"
```

```bash
# split a pane beside p12
herdr-app do pane.split --direction right \
  --pane p12
```

```bash
# jump the window to an agent
herdr-app do agent.focus --terminal t7
```

`do` prints the created IDs, or `{ "error": "..." }` and exits 1. Pass `--focus false` to make a space or tab without showing it; `--machine` places it on another computer.

See: [Commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md)

### Screenshot and feedback

```bash
# save the window frame
herdr-app shot /tmp/window.png
```
<!-- {: data-highlight="herdr-app shot"} -->

```bash
# check a mod
herdr-app check ~/.config/herdr-app/mods/hello
```

```bash
# draft feedback
herdr-app feedback "The sidebar froze"
```
<!-- {: data-highlight="herdr-app feedback"} -->

`shot` saves the window's own frame at full pixel size. `feedback` drafts a report for you to review; it never sends by itself.

See: [herdr-app skill](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md)

## Also see

- [Herdr TUI cheatsheet](./herdr-tui)
- [Herdr keys cheatsheet](./herdr-keys)
- [Herdr agents cheatsheet](./herdr-agents)
- [tmux cheatsheet](./tmux)
- [Claude Code cheatsheet](./claude-code)
<!-- {: .-also-see} -->
