---
title: Rex
subtitle: Terminal multiplexer for agents
logo: { src: /assets/logos/rex.png }
category: Terminal
keywords:
  - Rex
  - Superlogical Rex
  - terminal multiplexer
  - rex run
  - rex capture
  - rex do
created_at: 2026-12-14
updated: 2026-12-14
tier: t1
last_verified_at: 2026-12-14
last_verified_with: "rex 1.0.2-preview.3."
fragments:
  - "rex ls"
  - "rex new work"
  - "rex run --wait"
  - "--split=below"
  - "--label tests"
  - "rex wait tests"
  - "rex capture -b"
  - "--trim"
  - "send --submit"
  - "rex do -e"
  - "rex events -s"
  - "cmd+d"
  - "pane.split"
  - "rex kill work"
intro: |
  Rex is a server-backed terminal multiplexer: sessions hold windows split into blocks (panes), survive disconnects, and agents drive them by CLI and Lua.
links:
  - title: Rex documentation
    url: https://www.superlogical.com/rex/docs/
  - title: CLI commands
    url: https://www.superlogical.com/rex/docs/reference/cli
  - title: Shell scripting
    url: https://www.superlogical.com/rex/docs/automate/shell-scripting
  - title: Download Rex
    url: https://www.superlogical.com/rex/download
---

## Installing

### Install Rex

```bash
curl -fsSL https://pkgs.superlogical.com/rex/install.sh \
  | sh -s -- --user
```

`--user` installs only the `rex` binary into `~/.local/bin`; Linux gets the server only, the apps are for Mac and iOS, and for Windows (alpha).

See: [Download Rex](https://www.superlogical.com/rex/download), [Installing on Linux](https://www.superlogical.com/rex/docs/linux/installation)

### Start the server

```bash
rex server install   # start at boot, keep running logged out
rex server status    # version, sessions, listeners
```
<!-- {: data-highlight="server install"} -->

The first `rex` command autostarts a missing local server, so `rex server install` is only for boot persistence.

See: [Installing on Linux](https://www.superlogical.com/rex/docs/linux/installation)

## Sessions and blocks

### Create and list sessions

![The work session stays on the Rex server while a Mac and an iPhone attach to it and a closed laptop disconnects](/assets/illustrations/rex-server-sessions.svg "Sessions live on the server; clients attach and leave.")
<!-- {: .-figure } -->

```bash
rex new work                       # shell session, prints its ID
rex new build --cwd ~/src/app -- make
rex ls                             # list sessions
rex kill work                      # end a session and its programs
```
<!-- {: data-highlight="rex new; rex ls; rex kill"} -->

Sessions keep running on the server after you disconnect; any client that connects picks them up.

See: [CLI commands](https://www.superlogical.com/rex/docs/reference/cli)

### Split and place blocks

![A Rex window with sessions in the sidebar and an editor pane split above a tests pane](/assets/illustrations/rex-split-panes.svg "A session holds windows; each window splits into blocks (panes).")
<!-- {: .-figure } -->

```bash
rex split --split=below --ratio 30 -- tail -f app.log
rex run -s work --label logs --focus=false -- make
```
<!-- {: data-highlight="rex split"} -->

`rex split` puts the new block beside an existing one; without `--split`, plain `rex run` opens a new window instead.

See: [Building a layout](https://www.superlogical.com/rex/docs/automate/shell-scripting#building-a-layout)

### Target a session, window or block

```bash
block=$(rex split --json -- make test | jq -r '.block_ids[0]')
rex capture -b "$block" --trim
```
<!-- {: data-highlight=".block_ids[0]"} -->

#### Target flags

| Flag | Chooses |
| --- | --- |
| `-s, --session` | A session |
| `-w, --window` | A window; positions count from 1 |
| `-b, --block` | A block by label or ID |
| `-C, --client` | A client app (`REX_CLIENT` defaults it) |
| `-S, --server` | A server or host label (`REX_SERVER` defaults it) |

<!-- {: .-headers} -->

Labels are handy interactively but can change or collide; an ambiguous target exits 3 and changes nothing.

See: [Command targets](https://www.superlogical.com/rex/docs/automate/cli#command-targets)

### Focus and zoom

```bash
rex focus left
rex focus -s work logs   # focus block "logs" in session "work"
rex zoom -b logs --on
```
<!-- {: data-highlight="rex focus; rex zoom"} -->

`rex focus` moves by direction or target; `rex zoom` changes only the display, not the underlying layout.

See: [CLI commands](https://www.superlogical.com/rex/docs/reference/cli)

## Keyboard shortcuts

### Everyday chords on Mac

| Shortcut | Action |
| --- | --- |
| `cmd+n` | New session |
| `cmd+k` | Change session… |
| `cmd+t` | New tab |
| `cmd+1` to `cmd+9` | Go to tab |
| --- | --- |
| `cmd+d` | Split pane right |
| `shift+cmd+d` | Split pane down |
| `cmd+]` / `cmd+[` | Next / previous pane |
| `alt+cmd+arrow` | Focus pane by direction |
| `shift+cmd+enter` | Zoom pane |
| --- | --- |
| `cmd+p` | Go to anything… |
| `shift+cmd+p` | Command palette |
| `cmd+f` | Find in scrollback |
| `shift+cmd+c` | Copy mode |
| `cmd+w` | Close pane, tab or window |

<!-- {: .-shortcuts} -->

Defaults shown are the Mac client's; other clients differ. `rex keymap` lists what your server loaded.

See: [Mac actions](https://www.superlogical.com/rex/docs/reference/mac-actions)

### Copy mode

| Keys | Action |
| --- | --- |
| `shift+cmd+c` | Enter copy mode |
| `v` | Start character selection |
| `shift+v` / `ctrl+v` | Select line / rectangular selection |
| `y` or `enter` | Yank selection and exit |
| `/` | Search scrollback |
| `n` / `shift+n` | Next / previous match |
| `esc` or `q` | Exit copy mode |

<!-- {: .-shortcuts} -->

Copy mode moves by character, word, line, page and paragraph, with an optional count prefix typed first.

See: [Mac actions](https://www.superlogical.com/rex/docs/reference/mac-actions)

## Everyday automation
<!-- {: .-three-column} -->

### Run a labelled split
<!-- {: .-prime} -->

```bash
rex run --label tests --split=below \
  -- make test
```
<!-- {: data-highlight="rex run"} -->

```bash
# keep it open to capture afterwards
rex run --label tests --keep-open \
  -- make test
```

A `COMMAND` runs with your login shell's environment, but not its interactive rc files; use `sh -c '…'` for pipes.

See: [Shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting)

### Wait for it to finish

```bash
rex wait tests; echo $?
```
<!-- {: data-highlight="rex wait"} -->

```bash
# or wait in the same command
rex run --wait -- make test
```
<!-- {: data-highlight="rex run --wait"} -->

`rex wait tests` (the label, given positionally) exits with the command's status, even if the block was kept open; `--for 10m` times out with status 1.

See: [Shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting)

### Capture its output

```bash
rex capture -b tests --trim \
  | grep -- '--- FAIL'
```
<!-- {: data-highlight="rex capture"} -->

```bash
# keep styling, or unwrap lines
rex capture -b tests --format=html \
  > screen.html
rex capture -b tests --unwrap
```

`-b tests` targets the block labelled `tests`. Capture reads the screen plus scrollback (about 64 MiB); full-screen programs expose only their current screen.

See: [Reading a terminal](https://www.superlogical.com/rex/docs/automate/shell-scripting#reading-a-terminal)

### Send input to a block

```bash
rex send --submit -b agent \
  "Fix the spacing in tabs.png"
```
<!-- {: data-highlight="rex send"} -->

```bash
# press keys by name
rex send-key -b logs ctrl+c
```
<!-- {: data-highlight="rex send-key"} -->

`rex send` types text exactly as given, with no newline; `--submit` pastes and then presses Enter as one input.

See: [Typing into a terminal](https://www.superlogical.com/rex/docs/automate/shell-scripting#typing-into-a-terminal)

## Scripting with Lua

### Run a script with rex do

```bash
rex do ./layout.lua branch=main
rex do -e 'return rex.args.name' name=rex
```
<!-- {: data-highlight="rex do"} -->

```bash
# pass nested arguments as JSON instead of key=value
rex do notify.lua --args '{"title":"done"}'
```
<!-- {: data-highlight="--args"} -->

An argument's type follows how it's written (`n=2` is a number); `--args` keeps every value exactly as given.

See: [Lua scripts](https://www.superlogical.com/rex/docs/automate/lua-scripts)

### Open a layout in Lua

![Numbered callouts over rex.layout.horizontal, 0.5, and shell with htop, above a window split into shell and htop panes](/assets/illustrations/rex-lua-layout-anatomy.svg "horizontal splits side by side; 0.5 gives the first block half.")
<!-- {: .-figure } -->

```lua
local shell = "com.superlogical.terminal.shell"

rex.session.new_window{
  layout = rex.layout.horizontal(0.5,
    rex.layout.block{ flavor = shell },
    rex.layout.block{
      flavor  = shell,
      options = { command = { "htop" } },
    }),
}
```
<!-- {: data-highlight="rex.session.new_window"} -->

`horizontal(0.5, …)` gives the first block half the window; nest `vertical` for grids. Use `rex.block(label)` to refer to a block later.

See: [Lua scripts](https://www.superlogical.com/rex/docs/automate/lua-scripts#layouts)

### Watch events

```bash
rex events -s work
```
<!-- {: data-highlight="rex events"} -->

```bash
# one JSON object per line, ready for jq
rex events -s work --json | jq -c .
```
<!-- {: data-highlight="--json"} -->

Events stream until interrupted; `-s` scopes to one session, while `--all` follows the whole server.

See: [Events reference](https://www.superlogical.com/rex/docs/reference/events)

## Configuration

### Bind a key in init.lua

```lua
rex.bind("cmd+d", "pane.split", { direction = "right" })
rex.unbind("cmd+t", "client.tab.new")
```
<!-- {: data-highlight="rex.bind; rex.unbind"} -->

```bash
# apply edits without restarting
rex config reload
rex config check
```
<!-- {: data-highlight="rex config reload"} -->

Config lives at `~/.config/rex/init.lua` on the server (`%AppData%\rex` when the server is on Windows); a client app's own shortcuts take precedence over it.

See: [Configuration file](https://www.superlogical.com/rex/docs/customize/config), [Keyboard shortcuts](https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts)

### List actions and bindings

```bash
rex actions            # actions this server offers
rex -C studio actions  # actions one client app offers
rex keymap             # merged bindings, with their source file
```
<!-- {: data-highlight="rex actions; rex keymap"} -->

A misspelled action name passes `rex config check`; the client warns about it when it loads the keymap.

See: [Finding actions](https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts#finding-actions)

## Remote hosts, themes and files
<!-- {: .-three-column} -->

### Connect to other hosts

```bash
rex hosts add build \
  ssh://alice@build.example.com
rex -S build ls
rex client ls
```
<!-- {: data-highlight="rex hosts add; rex client ls"} -->

Clients are apps (Mac, iOS, Windows alpha); Linux runs the server only. `REX_CLIENT` sets the default `-C` client.

See: [Command targets](https://www.superlogical.com/rex/docs/automate/cli#command-targets), [Remote access](https://www.superlogical.com/rex/docs/linux/remote-access)

### Change the theme

```bash
rex do client.theme.change name=dark
rex do client.theme.import \
  path=/path/to/theme.toml
```
<!-- {: data-highlight="client.theme.change"} -->

Themes are per client and separate for light and dark; the `client.*` actions need a connected app client.

See: [Mac actions](https://www.superlogical.com/rex/docs/reference/mac-actions)

### Copy files and forward ports

```bash
# copy up to the server's home directory
rex cp report.pdf :docs/
```
<!-- {: data-highlight="rex cp"} -->

```bash
# open a block's dev server here
rex forward open web --url-only
```
<!-- {: data-highlight="rex forward open"} -->

A leading `:` marks a server-side path; `rex forward ls` lists forwards, and `rex forward close` ends them.

See: [CLI commands](https://www.superlogical.com/rex/docs/reference/cli)

## Also see

- [tmux cheatsheet](./tmux)
- [Zellij cheatsheet](./zellij)
- [Orca CLI cheatsheet](./orca-cli)
<!-- {: .-also-see} -->
