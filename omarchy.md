---
title: Omarchy
subtitle: Hyprland keyboard shortcuts
logo: { src: /assets/logos/omarchy.svg }
category: Linux
tier: t2
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Omarchy 4.6.1."
fragments:
  - "Super+Space"
  - "Super+Return"
  - "Super+Shift+B"
  - "Super+K"
  - "Super+1"
  - "Super+Tab"
  - "Super+Ctrl+N"
  - "Super+Ctrl+V"
  - "Super+Ctrl+C"
  - "Print Screen"
  - "Super+F"
  - "Prefix+v"
  - "Super+Shift+E"
  - "Super+Ctrl+L"
keywords:
  - omarchy hotkeys
  - omarchy keybindings
  - hyprland shortcuts
  - super key
intro: |
  [Omarchy](https://omarchy.org/) is a Hyprland desktop whose hotkeys sit on planes by modifier. This sheet covers navigation, apps, panels, clipboard, capture, and Tmux.
links:
  - title: Hotkeys manual
    url: https://omarchy.org/manual/hotkeys/
  - title: Omarchy manual
    url: https://omarchy.org/manual/
  - title: Screenshots and recording
    url: https://omarchy.org/manual/screenshots-recording/
  - title: GitHub repository
    url: https://github.com/omacom/omarchy
---

## Everyday hotkeys

### Menus, lock and hotkeys
<!-- {: .-prime} -->

| Shortcut | Description |
| --- | --- |
| `Super + Space` | Omarchy menu: apps and settings |
| `Super + Alt + Space` | App grid |
| `Super + Escape` | System menu (suspend, restart) |
| `Super + Ctrl + L` | Lock computer |
| --- | --- |
| `Super + K` | Show all hotkeys |
| `Super + Alt + K` | Show tmux hotkeys |
| `Super + Ctrl + K` | Show herdr hotkeys |
| `Super + Shift + Space` | Toggle the top bar |

<!-- {: .-shortcuts} -->

`Super + K` lists the main bindings, labelled for your keyboard layout.

See: [Hotkeys](https://omarchy.org/manual/hotkeys/)

### Workspaces

| Shortcut | Description |
| --- | --- |
| `Super + 1…9`, `Super + 0` | Jump to workspace (0 is 10) |
| `Super + Tab` | Next workspace on this monitor |
| `Super + Shift + Tab` | Previous workspace on this monitor |
| `Super + Ctrl + Tab` | Former workspace on this monitor |
| `Super + Shift + 1…9`, `Super + Shift + 0` | Move window to workspace, follow it |
| `Super + Shift + Alt + 1…9`, `Super + Shift + Alt + 0` | Move window to workspace, stay put |
| `Super + Scroll wheel` | Scroll workspaces on this monitor |

<!-- {: .-shortcuts} -->

Workspaces are per-monitor; number keys jump on the focused monitor. `Super + Ctrl + Tab` jumps to the last-visited workspace, not the numerically previous one.

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

### Windows

| Shortcut | Description |
| --- | --- |
| `Super + W`, `Super + Q` | Close window |
| `Ctrl + Alt + Del` | Close all windows |
| `Super + T` | Toggle tiling/floating |
| `Super + F` | Full screen |
| `Super + Alt + F` | Full width |
| `Super + Ctrl + F` | Full screen inside window |
| `Super + M` | Minimize window to dock |

<!-- {: .-shortcuts} -->

Window sizing and layout keys are in [Resize windows](#resize-windows).

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

## Launching apps

### Terminal and browser

| Shortcut | Description |
| --- | --- |
| `Super + Return` | Terminal |
| `Super + Alt + Return` | Tmux terminal |
| `Super + Ctrl + Return` | Herdr (agent manager) |
| `Super + Shift + Return`, `Super + Shift + B` | Browser |
| `Super + Shift + Alt + B` | Browser, private/incognito |

<!-- {: .-shortcuts} -->

See: [Launching apps](https://omarchy.org/manual/hotkeys/#launching-apps)

### Files, music and utilities

| Shortcut | Description |
| --- | --- |
| `Super + Shift + F` | File manager |
| `Super + Shift + Alt + F` | File manager at terminal's folder |
| `Super + Shift + M` | Music (Spotify) |
| `Super + Shift + Alt + M` | Music TUI (cliamp) |
| --- | --- |
| `Super + Shift + /` | Password manager |
| `Super + Shift + Q`, Calculator key | Calculator |
| `Super + Shift + D` | Docker (lazydocker, if installed) |
| `Super + Shift + T` | Activity monitor (btop) |
| `Super + Shift + N` | Editor |

<!-- {: .-shortcuts} -->

Apps live on the `Super + Shift` plane; adding `Alt` opens a variant.

See: [Launching apps](https://omarchy.org/manual/hotkeys/#launching-apps)

### HEY, email and AI

| Shortcut | Description |
| --- | --- |
| `Super + Shift + C` | Calendar (HEY) |
| `Super + Shift + E` | Email (HEY) |
| `Super + Shift + Alt + E` | New email (HEY) |
| `Super + Shift + A` | AI chat (ChatGPT) |
| `Super + Shift + Alt + A` | AI chat (Grok) |

<!-- {: .-shortcuts} -->

See: [Launching apps](https://omarchy.org/manual/hotkeys/#launching-apps)

### Messaging apps

| Shortcut | Description |
| --- | --- |
| `Super + Shift + G` | Messenger (Signal) |
| `Super + Shift + Alt + G` | Messenger (WhatsApp) |
| `Super + Shift + Ctrl + G` | Messenger (Google Messages) |

<!-- {: .-shortcuts} -->

See: [Launching apps](https://omarchy.org/manual/hotkeys/#launching-apps)

### Photos, maps and social

| Shortcut | Description |
| --- | --- |
| `Super + Shift + P` | Google Photos |
| `Super + Shift + S` | Google Maps |
| `Super + Shift + O` | Obsidian |
| `Super + Shift + W` | Writing (Omawrite) |
| `Super + Shift + X` | X |
| `Super + Shift + Alt + X` | New X post |
| `Super + Shift + Y` | YouTube |

<!-- {: .-shortcuts} -->

See: [Launching apps](https://omarchy.org/manual/hotkeys/#launching-apps)

## Clipboard

### Copy and paste everywhere

| Shortcut | Description |
| --- | --- |
| `Super + A` | Select all (where `Ctrl + A` works) |
| `Super + C` | Copy |
| `Super + X` | Cut (not in terminal) |
| `Super + V` | Paste |

<!-- {: .-shortcuts} -->

`Super + C/V` work in terminals too, acting as `Ctrl + Shift + C/V` there.

See: [Universal clipboard](https://omarchy.org/manual/hotkeys/#universal-clipboard)

### Clipboard history

| Shortcut | Description |
| --- | --- |
| `Super + Ctrl + V` | Clipboard manager (text and images) |
| `Return` (in manager) | Paste entry into app |
| `Shift + Return` (in manager) | Copy entry only |
| `Alt + Return` (in manager) | Open entry |
| `Delete` (in manager) | Remove entry from history |
| `Shift + Delete` (in manager) | Clear whole history |

<!-- {: .-shortcuts} -->

Type to search history while the manager is open.

See: [Unified clipboard & history](https://omarchy.org/manual/unified-clipboard-history/)

## Capture

### Screenshot

| Shortcut | Description |
| --- | --- |
| `Print` | Screenshot |
| `Super + Ctrl + Alt + C` | Screenshot (no Print key needed) |
| `Super + Ctrl + C` | Capture menu |
| `Super + Print` | Color picker |
| `Super + Ctrl + Print` | Extract text to clipboard |

<!-- {: .-shortcuts} -->

`Super + Ctrl + C` opens the menu to choose what to capture.

See: [Capture](https://omarchy.org/manual/hotkeys/#capture), [Screenshots and recording](https://omarchy.org/manual/screenshots-recording/)

### Record, extract and dictate

| Shortcut | Description |
| --- | --- |
| `Alt + Print` | Start/stop screen recording |
| `Super + Shift + Ctrl + Alt + C` | Record silently, skip menu (again to stop) |
| `Super + Alt + [` / `]` | Shrink / grow webcam overlay while recording |
| `Alt + Shift + L` | Copy current page URL |
| `Alt + Shift + D` | Download page video to `~/Videos` |
| `Alt + Space` | Start/stop dictation |
| `Right Alt` (hold) | Dictate while held |

<!-- {: .-shortcuts} -->

Recording asks which audio to include first; hit the hotkey again to stop. Dictation needs the setup default enabled.

See: [Capture](https://omarchy.org/manual/hotkeys/#capture), [Screenshots and recording](https://omarchy.org/manual/screenshots-recording/)

## Hotkey planes

### The four planes

| Plane | What lives there | Examples |
| --- | --- | --- |
| `Super + key` | Windows, workspaces, layouts, core menus | `Super + Space` menu, `Super + W` close |
| `Super + Shift + key` | Apps | `Super + Shift + B` browser, `Super + Shift + E` email |
| `Super + Ctrl + key` | Panels and system menus | `Super + Ctrl + A` audio, `Super + Ctrl + N` network |
| `Super + Ctrl + Alt + key` | Quick actions and notices | `Super + Ctrl + Alt + T` time, `Super + Ctrl + Alt + B` battery |

<!-- {: .-headers} -->

Pick the plane from what the binding does, then pick a free key on it.

See: [How hotkeys are laid out](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out)

### Alt variants

| Shortcut | Description |
| --- | --- |
| `Super + Shift + Alt + B` | Browser, private (vs `Super + Shift + B`) |
| `Super + Shift + Alt + E` | New email (vs opening email) |
| `Super + Alt + F` | Full width (vs full screen) |
| `Super + Ctrl + Alt + C` | Screenshot directly (vs capture menu) |

<!-- {: .-shortcuts} -->

Adding `Alt` gives a variant of the same thing, never something unrelated. `Shift` with arrows or `Tab` moves or reverses instead of opening an app.

See: [How hotkeys are laid out](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out)

## Navigation and workspaces

### Move focus

| Shortcut | Description |
| --- | --- |
| `Super + Arrow` | Focus window in that direction |
| `Super + Shift + Arrow` | Swap window that way |
| `Super + Shift + Ctrl + Arrow` | Move window to monitor that way |
| `Super + Shift + Alt + Arrow` | Move workspace to monitor that way |
| --- | --- |
| `Super + Left mouse` | Drag window |
| `Super + Right mouse` | Resize window |
| `Super + I`, `Super + Shift + I` | Switch input language forward/back |

<!-- {: .-shortcuts} -->

Focus crosses to the monitor on that side at the screen's edge.

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

### Cycle windows and monitors

| Shortcut | Description |
| --- | --- |
| `Alt + Tab` | Cycle windows on this workspace |
| `Alt + Shift + Tab` | Cycle windows backward |
| `Ctrl + Alt + Tab` | Cycle focus across monitors |
| `Ctrl + Alt + Shift + Tab` | Cycle focus backward across monitors |

<!-- {: .-shortcuts} -->

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

### Scratchpad and Quake console

| Shortcut | Description |
| --- | --- |
| `Super + S` | Toggle full scratchpad |
| `Super + Alt + S` | Move window to full scratchpad |
| `Super + Grave` | Toggle Quake console |
| `Super + Shift + Grave` | Move window to Quake console |

<!-- {: .-shortcuts} -->

`Grave` is the key above `Tab` (`\`` on US layouts).

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

### Zoom and monitor scaling

| Shortcut | Description |
| --- | --- |
| `Super + Ctrl + Z` | Zoom in (repeat for more) |
| `Super + Ctrl + Alt + Z` | Zoom fully out |
| `Super + /` | Next monitor scaling option |
| `Super + Alt + /` | Previous monitor scaling option |

<!-- {: .-shortcuts} -->

Three- and four-finger swipes switch workspaces, move windows, and open the menu and Quake console.

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating), [Keyboard, mouse, trackpad](https://omarchy.org/manual/keyboard-mouse-trackpad/)

## Layouts and resizing

### Layouts

| Shortcut | Description |
| --- | --- |
| `Super + L` | Cycle layouts (dwindle, floating, scrolling) |
| `Super + Alt + L` | Cycle layouts backward |
| `Super + J` | Toggle horizontal/vertical window position |
| `Super + O` | Toggle sticky, floating pop-out |

<!-- {: .-shortcuts} -->

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

### Resize windows

| Shortcut | Description |
| --- | --- |
| `Super + Minus` / `Super + Equal` | Expand / shrink window left |
| `Super + Shift + Minus` / `Super + Shift + Equal` | Shrink up / expand down |
| `Super + Alt + Minus/Equal` | Same resize, smaller steps |
| `Super + Ctrl + Minus/Equal` | Same resize, bigger steps |
| `Super + Alt + Home` | Save window width |
| `Super + Home` | Restore saved window width |

<!-- {: .-shortcuts} -->

Resize uses the two keys right of `0`, whatever your layout prints on them; `Super + K` shows your keyboard's labels.

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

### Window groups

| Shortcut | Description |
| --- | --- |
| `Super + G` | Toggle window grouping |
| `Super + Alt + G` | Move window out of grouping |
| `Super + Alt + Tab` | Cycle windows in grouping |
| `Super + Alt + Shift + Tab` | Cycle grouping backward |
| `Super + Alt + Scroll wheel` | Cycle windows in grouping |
| --- | --- |
| `Super + Alt + Arrow` | Move window into grouping that way |
| `Super + Alt + 1…5` | Jump to window in grouping |
| `Super + Ctrl + Left/Right` | Move inside a tiling group |

<!-- {: .-shortcuts} -->

See: [Navigating](https://omarchy.org/manual/hotkeys/#navigating)

## Panels and system controls

### Panels

| Shortcut | Description |
| --- | --- |
| `Super + Ctrl + A` | Audio panel |
| `Super + Ctrl + B` | Bluetooth panel |
| `Super + Ctrl + N` | Wi-Fi/network panel |
| `Super + Ctrl + D` | Display panel |
| `Super + Ctrl + P` | Power panel |
| `Super + Ctrl + X` | Agents panel |
| --- | --- |
| `Super + Ctrl + Alt + D` | Calendar panel |
| `Super + Ctrl + Alt + E` | World clock panel |
| `Super + Ctrl + 1…9` | Toggle bar panel by position |

<!-- {: .-shortcuts} -->

Panels sit on the `Super + Ctrl` plane; the calendar and world clock add `Alt`.

See: [System controls](https://omarchy.org/manual/hotkeys/#system-controls)

### Menus and pickers

| Shortcut | Description |
| --- | --- |
| `Super + Ctrl + O` | Toggle menu |
| `Super + Ctrl + H` | Hardware menu |
| `Super + Ctrl + E` | Emoji picker |
| `Super + Ctrl + S` | Share menu (via LocalSend) |
| `Super + Ctrl + .` | Transcode media |
| --- | --- |
| `Super + Shift + Ctrl + A` | Start your default agent |
| `Super + Shift + Copilot` | Omarchy menu |
| `Power` | System menu |

<!-- {: .-shortcuts} -->

The emoji picker types the pick straight into the app you are in.

See: [System controls](https://omarchy.org/manual/hotkeys/#system-controls)

### Brightness, volume and backlight

| Shortcut | Description |
| --- | --- |
| `Shift + Brightness up/down` | Maximum / minimum brightness |
| `Alt + Brightness up/down` | Brightness by 1% |
| `Alt + Volume up/down` | Volume by 1% |
| --- | --- |
| `Keyboard brightness up/down` | Backlight brighter/dimmer |
| `Keyboard backlight` | Cycle backlight levels |
| `Ctrl + Brightness up/down` | Backlight, no dedicated keys |

<!-- {: .-shortcuts} -->

`Ctrl + Brightness` covers keyboards with no backlight keys.

See: [Adjustments](https://omarchy.org/manual/hotkeys/#adjustments)

### Media, touchpad and display keys

| Shortcut | Description |
| --- | --- |
| `Shift + Mute` | Switch audio output |
| `Mic mute` | Mute the microphone |
| `Shift + Play` | Switch media source |
| `Alt + Play` | Next track |
| `Alt + Shift + Play` | Previous track |
| --- | --- |
| `Touchpad toggle` | Touchpad on/off |
| `Display` | Cycle workspace layout |

<!-- {: .-shortcuts} -->

See: [Adjustments](https://omarchy.org/manual/hotkeys/#adjustments)

### Style

| Shortcut | Description |
| --- | --- |
| `Super + Ctrl + T`, `Super + Ctrl + Shift + Space` | Pick a theme |
| `Super + Ctrl + W`, `Super + Ctrl + Space` | Pick theme background |
| `Super + Backspace` | Toggle window transparency |
| `Super + Ctrl + Backspace` | Toggle single-window square aspect |

<!-- {: .-shortcuts} -->

Extra backgrounds live in `~/.config/omarchy/backgrounds/<theme name>`.

See: [Style](https://omarchy.org/manual/hotkeys/#style)

## Notifications and toggles

### Notifications

| Shortcut | Description |
| --- | --- |
| `Super + ,` | Act on latest notification |
| `Super + Alt + ,` | Dismiss latest notification |
| `Super + Shift + ,` | Dismiss all notifications |
| `Super + Shift + Alt + ,` | Open notification history |
| `Super + Ctrl + ,` | Control notifications by keyboard |
| `Super + Ctrl + Alt + ,` | Toggle silencing notifications |

<!-- {: .-shortcuts} -->

Acting opens it, presses its only button, picks from its choices, or dismisses it.

See: [Notifications](https://omarchy.org/manual/hotkeys/#notifications)

### Reminders and notices

| Shortcut | Description |
| --- | --- |
| `Super + Ctrl + R` | Set a reminder |
| `Super + Ctrl + Alt + R` | See all reminders |
| `Super + Ctrl + Shift + R` | Clear all reminders |
| `Super + Ctrl + Alt + T` | Show time as notification |
| `Super + Ctrl + Alt + B` | Show battery as notification |
| `Super + Ctrl + Alt + W` | Toggle weather as notification |

<!-- {: .-shortcuts} -->

Notices are one-shot `Super + Ctrl + Alt` quick actions, unlike notifications above.

See: [Reminders](https://omarchy.org/manual/hotkeys/#reminders), [Notices](https://omarchy.org/manual/hotkeys/#notices)

### Toggles

| Shortcut | Description |
| --- | --- |
| `Super + Ctrl + I` | Toggle locking on idle |
| `Super + Ctrl + Delete` | Toggle laptop display on/off |
| `Super + Ctrl + Alt + Delete` | Toggle laptop display mirroring |
| `Super + Shift + Backspace` | Toggle window gaps |
| `Super + Ctrl + Alt + F` | Toggle full-screen desktop |

<!-- {: .-shortcuts} -->

Full-screen desktop hides the top bar and window gaps together.

See: [Toggles](https://omarchy.org/manual/hotkeys/#toggles)

## Tmux

### Panes

| Shortcut | Description |
| --- | --- |
| `Prefix + v` | Split pane beside (vertical) |
| `Prefix + h` | Split pane below (horizontal) |
| `Prefix + x` | Kill pane |
| `Prefix + z` | Toggle pane zoom (full screen) |
| --- | --- |
| `Alt + Enter` | Split pane below, no prefix |
| `Alt + Shift + Enter` | Split pane beside, no prefix |
| `Alt + Escape` | Kill pane, no prefix |
| `Ctrl + Alt + Arrow` | Move between panes |
| `Ctrl + Alt + Shift + Arrow` | Resize panes |

<!-- {: .-shortcuts} -->

The prefix is `Ctrl + Space` (`Ctrl + B` also works); rebind in `~/.config/tmux/tmux.conf`.

See: [Tmux](https://omarchy.org/manual/hotkeys/#tmux), [tmux cheatsheet](./tmux)

### Windows and sessions

#### Windows

| Shortcut | Description |
| --- | --- |
| `Prefix + c` | New window |
| `Prefix + k` | Kill window |
| `Prefix + r` | Rename window |
| `Alt + 1…9` | Go to window |
| `Alt + Left/Right` | Previous / next window |
| `Alt + Shift + Left/Right` | Move window left/right |

<!-- {: .-shortcuts} -->

#### Sessions

| Shortcut | Description |
| --- | --- |
| `Prefix + C` | New session |
| `Prefix + K` | Kill session |
| `Prefix + R` | Rename session |
| `Prefix + N` / `Prefix + P` | Next / previous session |
| `Alt + Up/Down` | Previous / next session |
| `Prefix + s` | List sessions |
| `Prefix + d` | Detach from session |

<!-- {: .-shortcuts} -->

`Prefix + c/k/r` act on windows; capital `C/K/R` act on sessions.

See: [Tmux](https://omarchy.org/manual/hotkeys/#tmux)

### Copy mode and commands

| Shortcut | Description |
| --- | --- |
| `Prefix + [` | Enter copy mode |
| `v` (in copy mode) | Begin selection |
| `y` (in copy mode) | Copy selection |
| `Prefix + q` | Reload config |
| `Prefix + ?` | Show tmux keybindings |
| `Prefix + :` | Command prompt |

<!-- {: .-shortcuts} -->

Copy mode is vi-style: `v` selects, `y` copies.

See: [Tmux](https://omarchy.org/manual/hotkeys/#tmux)

## Rebinding

### Change a binding

#### Add a chord

```lua
o.bind(
  "SUPER + SHIFT + S",
  "Screenshot",
  "omarchy-capture-screenshot"
)
```
<!-- {: data-highlight="o.bind"} -->

#### Replace a default

```lua
o.rebind("SUPER + SHIFT + F", "File manager", { launch = "flea" })
```
<!-- {: data-highlight="o.rebind"} -->

In `~/.config/hypr/bindings.lua`, `o.bind` adds a named binding and `o.rebind` replaces a default's chord; `omarchy menu keybindings --print` lists named bindings.

See: [Hotkeys](https://omarchy.org/manual/hotkeys/), [Hyprland binds](https://wiki.hypr.land/Configuring/Binds/)

### Add a binding on the right plane

```lua
o.bind(
  "SUPER + SHIFT + R",
  "SSH",
  "alacritty -e ssh your-server"
)
```
<!-- {: data-highlight="SUPER + SHIFT + R"} -->

1. Pick the plane from what it does, then pick the key.
2. Do not move an existing hotkey to make room.
3. Use `Alt` only for a variant of the hotkey without it.

Tmux bindings change in `~/.config/tmux/tmux.conf` instead.

See: [How hotkeys are laid out](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out)
