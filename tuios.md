---
title: TUIOS
subtitle: Terminal window manager
logo: { src: /assets/logos/tuios.svg }
category: Terminal
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "tuios 0.13.3."
tier: t1
fragments:
  - "tuios"
  - "tuios new work"
  - "tuios ls"
  - "tuios attach"
  - "Ctrl+B d"
  - "Ctrl+B i"
  - "Ctrl+B ?"
  - "Ctrl+B Space"
  - "Ctrl+B L s"
  - "Ctrl+B -"
  - "Alt+Esc"
  - "Alt+1"
  - "tuios send-text"
  - "capture-pane"
  - "tuios wait-for"
  - "tuios hosts add"
  - "tuios tape play"
  - "list-attention"
keywords:
  - tuios
  - terminal window manager
  - terminal multiplexer
  - tiling
  - sessions
  - coding agents
  - inbox
intro: |
  [TUIOS](https://tuios.dev/) is a terminal window manager with tiled and floating windows, persistent sessions, and one Inbox for coding agents.
links:
  - title: Documentation
    url: https://tuios.dev/docs/
  - title: Getting started
    url: https://tuios.dev/docs/getting-started
  - title: Keybindings
    url: https://tuios.dev/docs/keybindings
  - title: GitHub repository
    url: https://github.com/Gaurav-Gosain/tuios
---

## Getting started

### Install

#### Homebrew

```bash
brew install tuios
```

#### Go

```bash
go install github.com/Gaurav-Gosain/tuios/cmd/tuios@latest
```

Also on AUR (`tuios-bin`), Nix, Docker and the release archives; `tuios --version` prints the version and emulator backend.

See: [Install](https://tuios.dev/docs/getting-started#install)

### Start and attach
<!-- {: .-prime} -->

```bash
# start, or attach to the session used last
tuios
```
<!-- {: data-highlight="tuios"} -->

```bash
# create a session named work and attach
tuios new work
```
<!-- {: data-highlight="tuios new work"} -->

```bash
# return to work from any terminal
tuios attach work
```
<!-- {: data-highlight="tuios attach work"} -->

`tuios` resumes the last session or creates one; `tuios ls` lists sessions and `tuios kill-session work` ends one.

See: [Sessions](https://tuios.dev/docs/sessions)

### Two modes

| Key | Mode |
| --- | --- |
| `Alt+Esc` or `Ctrl+B Esc` | Window management: arrange windows |
| `i` or `Enter` | Terminal: send keys to the shell |

<!-- {: .-shortcuts} -->

Window mode arranges windows; terminal mode forwards keys to the focused pane. A bare `Esc` goes to the program.

See: [The two modes](https://tuios.dev/docs/getting-started#the-two-modes)

### Windows and workspaces

| Key | Action |
| --- | --- |
| `n` | New window |
| `w` or `x` | Close window |
| `r` | Rename window |
| `Tab` / `Shift+Tab` | Next / previous window |
| `Alt+N` / `Alt+P` | Next / previous window in any mode |
| --- | --- |
| `Alt+←↑↓→` | Focus the window in that direction |
| `Alt+1`–`Alt+9` | Switch workspace |
| `Alt+Shift+1`–`Alt+Shift+9` | Move window to workspace and follow |

<!-- {: .-shortcuts} -->

`Alt` keys here work in terminal mode too; the others are window-mode only. `Ctrl+B` then a digit focuses a window, not a workspace.

See: [Default keys](https://tuios.dev/docs/default-keys#window-mode)

### Tiling and splits

| Key | Action |
| --- | --- |
| `t` or `Ctrl+B Space` | Toggle tiling |
| `-` or `Ctrl+B -` | Split below |
| `\|` or `Ctrl+B \|` | Split right |
| `H J K L` | Swap with neighbour |
| `=` or `Ctrl+B =` | Equalize splits |
| `z` | Zoom the focused window |

<!-- {: .-shortcuts} -->

New windows split the focused pane; `Ctrl+B` variants work in both window and terminal modes. `Ctrl+B L s` saves the layout and `Ctrl+B L l` loads one.

See: [BSP tiling](https://tuios.dev/docs/bsp-tiling)

### Detach and review

| Key | Action |
| --- | --- |
| `Ctrl+B d` | Detach; sessions keep running |
| `Ctrl+B S` | Go to a session |
| `Ctrl+B (` / `Ctrl+B )` | Previous / next session |
| `Ctrl+B i` | Agents view; Needs you Inbox |
| `Ctrl+P` | Command palette |
| `Ctrl+B ?` | Help overlay |
| `Ctrl+B ,` | Settings |

<!-- {: .-shortcuts} -->

Detaching leaves every shell and agent running in the daemon; `tuios attach work` draws the session again. `Ctrl+B w` opens workspace actions.

See: [Sessions](https://tuios.dev/docs/sessions)

## Sessions
<!-- {: .-three-column} -->

### Manage sessions

| Command | Action |
| --- | --- |
| `tuios ls` | List sessions |
| `tuios new work` | Create and attach to `work` |
| `tuios attach work` | Attach to `work` |
| `tuios attach -c work` | Attach, or create it |
| `tuios attach -d work` | Attach and detach other clients |
| `tuios kill-session work` | End the session |

`new` creates and attaches; `attach -d` takes over from other clients; `kill-session` stops every window and process.

See: [CLI session commands](https://tuios.dev/docs/cli-reference/session-commands)

### Headless and standalone

```bash
# create ci without attaching
tuios new ci --detach
```
<!-- {: data-highlight="--detach"} -->

```bash
# run without a daemon; no saved state
tuios --standalone
```
<!-- {: data-highlight="--standalone"} -->

`--detach` starts an 80x24 headless session for scripts. `--standalone` keeps everything in this process and saves nothing.

See: [Sessions](https://tuios.dev/docs/sessions)

### Survive a restart

```bash
# list sessions saved on disk
tuios resurrect
```
<!-- {: data-highlight="tuios resurrect"} -->

```bash
# restore work and attach
tuios resurrect work
```

```bash
# restart daemon; clients reconnect
tuios restart-server
```
<!-- {: data-highlight="tuios restart-server"} -->

Layout, folders, pane history and supported agent conversations return. Running processes do not; restored shells get `TUIOS_RESTORED=1`.

See: [Session resurrection](https://tuios.dev/docs/sessions#session-resurrection)

## Layouts and panes
<!-- {: .-three-column} -->

### BSP tiling keys

| Key | Action |
| --- | --- |
| `Alt+h/j/k/l` | Preselect next window's direction |
| `R` | Rotate the split |
| `H J K L` | Swap with neighbour |
| `h` `j` `k` `l` | Focus left / down / up / right |
| --- | --- |
| `>` / `<` | Grow / shrink width |
| `]` / `[` | Grow / shrink height (top edge) |
| `}` / `{` | Grow / shrink height (bottom edge) |
| `Ctrl+B L 5–9` | Width 50%–90% |
| `Ctrl+B L Shift+5–9` | Height 50%–90% |
| `Ctrl+B L s` | Save layout |
| `Ctrl+B L l` | Load layout |

<!-- {: .-shortcuts} -->

Keys are window mode unless prefixed with `Ctrl+B`. Splits work in both modes; `Alt` preselection picks where the next new window goes.

See: [BSP tiling](https://tuios.dev/docs/bsp-tiling)

### Layout modes

![Three TUIOS tiling layouts: BSP splits, master-stack panes, and scrolling columns](/assets/illustrations/tuios-layout-modes.svg "BSP splits the focused pane; master-stack keeps a master beside a stack; scrolling puts columns on a strip.")
<!-- {: .-figure } -->

| Layout | Arrangement |
| --- | --- |
| **BSP** | Binary space partitioning; a split tree |
| **Master-stack** | Master pane on one side, stack beside it |
| **Scrolling** | Vertical columns on a scrolling strip |
| **Floating** | Tiling off; drag and snap windows |

Switch layouts with `Ctrl+P` (`Layout: ...`) or set `startup.layout` to `bsp`, `master-stack` or `scrolling`; `t` toggles tiling.

See: [Layout modes](https://tuios.dev/docs/layout-modes)

### Floating and zoom

| Key | Action |
| --- | --- |
| `t` | Toggle tiling / floating |
| `h` / `l` | Snap floating window left / right |
| `f` | Snap floating window fullscreen |
| `u` | Unsnap |
| `z` | Zoom a tiled window over the layout |
| `m` / `M` | Minimize / restore all |
| `Ctrl+B g` | Scratch terminal |

<!-- {: .-shortcuts} -->

Drag windows by title bar or resize from borders; dropping on an edge or corner snaps them. `Ctrl+B g` toggles a tiled scratch box.

See: [Layout modes](https://tuios.dev/docs/layout-modes#floating), [Scratch terminal](https://tuios.dev/docs/sessions#scratch-terminal)

### Scrollback and copy

| Key | Action |
| --- | --- |
| Mouse wheel | Scroll the pane's history |
| `Shift+↑` / `Shift+↓` | Scroll history on main screen without mouse mode |
| `Ctrl+B [` | Enter copy mode |
| `v` / `V` / `Ctrl+V` | Character / line / block selection |
| --- | --- |
| `/` / `?` | Search forward / backward |
| `y` / `Enter` | Copy selection |
| `q` / `Esc` | Leave copy mode |
| `Ctrl+B ]` | Paste the newest buffer |

<!-- {: .-shortcuts} -->

Drag with the mouse to select and copy on release; `Ctrl+click` opens a link. Copy mode uses vi motions, counts, and `n`/`N` for matches.

See: [Copy mode](https://tuios.dev/docs/keybindings/copy-mode)

## Keybindings
<!-- {: .-three-column} -->

### Keybind presets

| Preset | Keys |
| --- | --- |
| `tuios` | `Ctrl+B`; default keys |
| `tmux` | `Ctrl+B`; tmux 3.8 keys |
| `screen` | `Ctrl+A`; GNU screen keys |
| `zellij` | `Ctrl+G`; unlock-first keys |

Run `tuios keybinds preset tmux`, press `U` in window mode, or set `keybindings.preset` in `config.toml`; `tuios keybinds cheatsheet tmux` maps the differences.

See: [Keybind presets](https://tuios.dev/docs/keybindings#keybind-presets)

### Find and diagnose keys

```bash
# every action and its keys
tuios keybinds list
```
<!-- {: data-highlight="tuios keybinds list"} -->

```bash
# what one key does in each mode
tuios keybinds explain ctrl+b
```
<!-- {: data-highlight="tuios keybinds explain ctrl+b"} -->

```bash
# conflicts and preset keys you override
tuios keybinds doctor
```
<!-- {: data-highlight="tuios keybinds doctor"} -->

`tuios keybinds list --json` feeds scripts; `tuios keybinds unbind <action> [key]` removes a key. The `Ctrl+B k` manager edits bindings live.

See: [Keybindings](https://tuios.dev/docs/keybindings)

### Remap keys

```toml
[keybindings]
leader_key = "ctrl+a"

[keybindings.window_management]
new_window = ["ctrl+t"]
```
<!-- {: data-highlight='leader_key = "ctrl+a"; new_window = ["ctrl+t"]'} -->

Saved changes apply on the next key press. An empty list unbinds an action; an action you omit keeps its default. `Ctrl+B ,` opens settings.

See: [Customizing](https://tuios.dev/docs/keybindings#customizing)

## Agents and Inbox
<!-- {: .-three-column} -->

### Wire agent hooks

```bash
# wire Claude Code's hooks
tuios integration install claude-code
```
<!-- {: data-highlight="tuios integration install claude-code"} -->

```bash
# install every detected harness
tuios integration install --all
```
<!-- {: data-highlight="tuios integration install --all"} -->

```bash
# check installs and stale hooks
tuios doctor agents
```
<!-- {: data-highlight="tuios doctor agents"} -->

Hooks report exact `working`, `needs_input` or `done`; without one TUIOS reads the process, screen and title. Claude Code, Codex, Gemini CLI, opencode and others are supported.

See: [Agents](https://tuios.dev/docs/agents#how-tuios-learns-the-state)

### Start an agent

```bash
# one agent in this folder
tuios start-agent claude \
  --prompt "Fix the flaky test"
```
<!-- {: data-highlight="tuios start-agent claude"} -->

```bash
# race three attempts in worktrees
tuios fan 3 --agent \
  claude,claude,codex \
  "Fix the flaky test"
```
<!-- {: data-highlight="tuios fan 3"} -->

Inside the agents view, `n` opens the New agent sheet; it creates a worktree and branch by default. Pick **This folder** to use the current tree.

See: [Starting an Agent](https://tuios.dev/docs/new-agent)

### Open the Inbox

| Key | Action |
| --- | --- |
| `Ctrl+B i` | Agents view; Inbox is Needs you |
| `Ctrl+B o` | Jump to the oldest item needing you |
| `Ctrl+B O` | Jump to the newest unseen finished turn |
| `Ctrl+B M` | Agents view on your mail |
| `Ctrl+B J` / `K` | Next / previous agent pane |
| --- | --- |
| `f` | Cycle Needs you, each kind, all |
| `j` / `k` | Move between rows |
| `Space` | Read and answer the prompt |
| `Enter` | Go to the agent's pane |
| `q` | Close the view |

<!-- {: .-shortcuts} -->

`tuios list-attention` prints the same Inbox from a shell; filter with `--kind` or use `--json`. Only a person at an attached client can answer or dismiss.

See: [Inbox and Review](https://tuios.dev/docs/agent-inbox#the-agents-view)

### Approve or answer

#### Held approval

| Key | Action |
| --- | --- |
| `a` or `1` | Allow once |
| `A` or `2` | Always allow, when offered |
| `X` or `3` | Reject |
| `R` | Reject with a reason you type |

<!-- {: .-shortcuts} -->

#### Prompt peek

| Key | Action |
| --- | --- |
| `Space` | Open the prompt from the list |
| `1`–`9` | Choose a numbered option |
| `a` `A` `d` | Approve / always allow / reject |
| `Tab` | Type an answer |
| `r` | Read the prompt again |
| `Esc` | Back to the list |

<!-- {: .-shortcuts} -->

Held approvals are opt-in via `[agents.approvals]`. Risky calls need a second press within 3 seconds; plans use `1` approve, `2` accept edits, `3` keep planning.

See: [Approvals the Inbox holds](https://tuios.dev/docs/agent-inbox#approvals-the-inbox-holds), [Answering a prompt](https://tuios.dev/docs/agent-inbox#answering-a-prompt-from-the-inbox)

### Reply and review

| Key | Action |
| --- | --- |
| `r` or `i` | Reply; Enter queues it until the agent rests |
| `v` | Review the agent's changes |
| `[` / `]` | Switch focus tabs |
| `Ctrl+]` | Open the agent's live pane |
| --- | --- |
| `x` / `*` | Mark row / every row shown |
| `1` / `3` | Bulk allow / reject marked approvals |
| `D` | Settle the agent out of view |
| `z` / `S` | Snooze / show snoozed items |
| `d` / `u` | Dismiss / undo |
| `c` | Compare attempts of a fan |

<!-- {: .-shortcuts} -->

A reply to a busy agent waits in the queue until it comes to rest; **Settle** only hides it from view. `Enter` jumps to the pane.

See: [Agents view](https://tuios.dev/docs/agent-inbox#the-agents-view)

## CLI and scripting
<!-- {: .-three-column} -->

### Send text and keys

```bash
# run one line in window tests
tuios send-text -s ci -w tests \
  'make all
'
```
<!-- {: data-highlight="tuios send-text"} -->

```bash
# send control keys by name
tuios send-keys -s ci -w tests \
  'ctrl+c'
```
<!-- {: data-highlight="tuios send-keys"} -->

`send-text` writes verbatim and a trailing newline submits; `send-keys` parses key names and chords such as `ctrl+c` and `ctrl+b,c`. Focused window and current session are the defaults.

See: [send-text](https://tuios.dev/docs/cli-reference/remote-control-commands#tuios-send-text), [send-keys](https://tuios.dev/docs/cli-reference/remote-control-commands#tuios-send-keys)

### Capture output

```bash
# last 40 visible lines of a build
tuios capture-pane -w build --lines 40
```
<!-- {: data-highlight="tuios capture-pane"} -->

```bash
# the last 3 commands of the scrollback
tuios capture-pane -w build --scrollback \
  > build.log
```
<!-- {: data-highlight="--scrollback"} -->

`capture-pane` prints to stdout, so redirect or pipe it; `--scrollback` defaults to the last 3 commands, and `--ansi` keeps colours.

See: [capture-pane](https://tuios.dev/docs/cli-reference/inspection-commands#tuios-capture-pane)

### Wait for output

```bash
# block until the marker prints
tuios wait-for window-output -w build \
  --pattern 'BUILD OK' --timeout 600000
```
<!-- {: data-highlight="tuios wait-for"} -->

```bash
# wait until a pane is quiet for 2s
tuios wait-for window-idle -w build \
  --idle 2000
```
<!-- {: data-highlight="window-idle"} -->

`wait-for` exits non-zero on timeout and matches scrollback; `--new` ignores output already on screen. `window-exit`, `window-idle` and `agent-state` are other conditions.

See: [wait-for](https://tuios.dev/docs/cli-reference/remote-control-commands#tuios-wait-for)

### Run a line and exit

```bash
# run in the pane and return its status
tuios run -w build -- 'go test ./...'
```
<!-- {: data-highlight="tuios run"} -->

```bash
# JSON result with exit_code and output
tuios run -w build --json -- make lint
```
<!-- {: data-highlight="--json"} -->

`tuios run` reads OSC 133 prompt marks, so it needs shell integration; when the pane sends none, use `send-text` and `wait-for` instead. It joins words after `--`.

See: [run](https://tuios.dev/docs/cli-reference/remote-control-commands#tuios-run)

### Headless test script

```bash
set -eu
tuios new ci --detach
tuios send-text -s ci 'make test
'
tuios wait-for window-output -s ci \
  --pattern 'Tests passed' \
  --timeout 120000
tuios kill-session ci
```

`--detach` sessions are 80x24 until attached. Wait for a marker the command prints, not its echoed input line, so `set -eu` stops when output never arrives.

See: [Scripting a detached session](https://tuios.dev/docs/tape-scripting#scripting-a-detached-session)

## Remote hosts
<!-- {: .-three-column} -->

### Add a host

```bash
# register the machine over SSH
tuios hosts add build gaurav@buildbox
```
<!-- {: data-highlight="tuios hosts add"} -->

```bash
# test the link and print what happened
tuios hosts test build
```

Links run ssh with `BatchMode`, so run `ssh gaurav@buildbox` once to accept its host key and use key login. `tuios hosts` lists link states.

See: [Adding a host](https://tuios.dev/docs/remote-hosts#adding-a-host)

### Sessions on a host

```bash
# attach to session api on build
tuios attach --host build api
```
<!-- {: data-highlight="tuios attach --host build"} -->

```bash
# create ci on build without attaching
tuios new --host build ci --detach
```
<!-- {: data-highlight="tuios new --host build"} -->

```bash
# list sessions on every machine
tuios ls --all-hosts
```
<!-- {: data-highlight="tuios ls --all-hosts"} -->

Remote sessions render locally with your theme and prefix; the session keeps running on the host if the link drops. Host targets use `-s build:api`.

See: [Opening a session on a host](https://tuios.dev/docs/remote-hosts#opening-a-session-on-a-host)

### Panes and copies

```bash
# run one pane's process on build
tuios new-window deploy --host build
```
<!-- {: data-highlight="--host build"} -->

```bash
# copy a file to build's receive folder
tuios cp ./build.tar build:
```
<!-- {: data-highlight="tuios cp"} -->

```bash
# copy a folder back here
tuios cp build:~/logs ./
```
<!-- {: data-highlight="tuios cp"} -->

A hosted pane keeps layout and scrollback locally as `build:deploy`; copies continue in the daemon after `tuios cp` returns, into the host's `files_roots` (`~/Downloads/tuios` by default).

See: [Panes on another machine](https://tuios.dev/docs/remote-hosts#panes-on-another-machine), [Copy files](https://tuios.dev/docs/remote-hosts#copy-files-between-machines)

### Run and secure a host

```bash
# run one command on build with no pane
tuios run --host build -- uname -a
```
<!-- {: data-highlight="tuios run --host build"} -->

```bash
# close the link until you reconnect
tuios hosts disconnect build
```
<!-- {: data-highlight="tuios hosts disconnect build"} -->

```toml
# what the laptop may do on this machine
[hosts.laptop]
allow = ["list", "mail", "open"]
```
<!-- {: data-highlight='allow = ["list", "mail", "open"]'} -->

Run exits with the remote command's status; `disconnect` keeps the host in config. A machine may list, open and copy by default, but not answer prompts.

See: [What another machine may do here](https://tuios.dev/docs/remote-hosts#what-another-machine-may-do-here)

## Tapes
<!-- {: .-three-column} -->

### Play a tape

```bash
# validate commands without running them
tuios tape validate demo.tape
```

```bash
# run in its own standalone TUIOS
tuios tape play demo.tape
```
<!-- {: data-highlight="tuios tape play"} -->

```bash
# play in an attached session
tuios tape exec -s work demo.tape
```

`play` opens a standalone TUIOS and leaves it open; `exec` drives a running session with a client attached and waits for the tape to end.

See: [Running a tape](https://tuios.dev/docs/tape-scripting#running-a-tape)

### Tape commands

| Command | Effect |
| --- | --- |
| `NewWindow "build"` | Open a named window |
| `Run "make test"` | Type and submit a command |
| `Split vertical` | Split the focused pane |
| `FocusWindow "build"` | Focus by name |
| `WaitFor text "PASS" 15s` | Wait for output to match |
| --- | --- |
| `Expect focus "build"` | Fail unless the check holds now |
| `SwitchWorkspace 2` | Show another workspace |
| `Action toggle_scratch` | Run any keybinding action |
| `Press "ctrl+b ?"` | Send keys to TUIOS itself |
| `Sleep 500ms` | Pause playback |

One command per line; `#` comments, `Type`/`Run` write to the pane, and durations use Go units (`ms`, `s`, `m`, `h`). Prefer `WaitFor` to `Sleep`.

See: [Tape Scripting](https://tuios.dev/docs/tape-scripting#commands)

### Record a tape

| Key | Action |
| --- | --- |
| `Ctrl+B T r` | Start recording and name the tape |
| `Ctrl+B T s` | Stop recording and save |
| `Ctrl+B T m` | Open the tape manager |
| `Ctrl+B T t` | Review a detected project tape |

<!-- {: .-shortcuts} -->

Recording captures actions, modes and typed text, not mouse moves or output. Manage saves with `tuios tape list`, `show`, `delete` and `dir`.

See: [Tape Recording](https://tuios.dev/docs/tape-recording)

### Project tapes

```text
# .tuios.tape
Session "myproject"
Require "pnpm"
RenameWindow "edit"
Run "nvim ."
Split vertical
```

Entering the folder offers its tape; `Ctrl+B T t` reviews it. `Session` names it; `Require` skips the tape if a command is absent; edits make it untrusted.

See: [Project tapes](https://tuios.dev/docs/project-tapes)

## Also see

- [tmux cheatsheet](./tmux)
- [Zellij cheatsheet](./zellij)
- [Herdr app cheatsheet](./herdr-app)
<!-- {: .-also-see} -->
