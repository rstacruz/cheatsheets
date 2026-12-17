---
title: How to script a TUIOS session from the shell
link_title: Script a TUIOS session
subtitle: Drive sessions from shell
logo: { src: /assets/logos/tuios.svg }
category: Terminal
layout: snippet
parent: /tuios
description: "Run `tuios new ci --detach` for a headless session, then `tuios send-text` to type, `tuios wait-for` to block and `tuios capture-pane` to read output."
last_verified_with: "tuios 0.13.3."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Sessions
    url: https://tuios.dev/docs/sessions
  - title: Remote control commands
    url: https://tuios.dev/docs/cli-reference/remote-control-commands
---

## Headless sessions
<!-- {: .-snippets} -->

### Start headless
<!-- {: .-snippet} -->

```bash
tuios new ci --detach
tuios new-window -s ci tests
```
<!-- {: data-highlight="--detach"} -->

**Starts a headless session.** `--detach` creates an 80x24 session; add named panes with `new-window`. See [Headless sessions](https://tuios.dev/docs/sessions#headless-sessions).

### Send input
<!-- {: .-snippet} -->

#### Text

```bash
tuios send-text -s ci -w tests \
  'make test
'
```
<!-- {: data-highlight="tuios send-text"} -->

#### Keys

```bash
tuios send-keys -s ci -w tests 'ctrl+c'
```
<!-- {: data-highlight="tuios send-keys"} -->

**Writes text or key chords.** A trailing newline in `send-text` submits the line; `send-keys` parses `ctrl+c`. See [send-text](https://tuios.dev/docs/cli-reference/remote-control-commands#tuios-send-text).

### Wait for output
<!-- {: .-snippet} -->

```bash
# run the tests
tuios send-text -s ci -w tests \
  'make test
'
```

```bash
# block until the marker prints
tuios wait-for window-output -s ci \
  -w tests --pattern 'Tests passed' \
  --timeout 60000
```
<!-- {: data-highlight="tuios wait-for"} -->

**Blocks until output matches.** `wait-for` exits non-zero on timeout, so scripts stop instead of polling; `--new` ignores earlier output. See [wait-for](https://tuios.dev/docs/cli-reference/remote-control-commands#tuios-wait-for).

### Read and clean up
<!-- {: .-snippet} -->

```bash
# keep the last 40 lines
tuios capture-pane -s ci -w tests --lines 40
```
<!-- {: data-highlight="tuios capture-pane"} -->

```bash
# stop the session and its panes
tuios kill-session ci
```
<!-- {: data-highlight="tuios kill-session"} -->

**Captures output and stops.** Redirect stdout from `capture-pane`; `kill-session` removes every pane and saved state. See [capture-pane](https://tuios.dev/docs/cli-reference/inspection-commands#tuios-capture-pane).

### Run one command
<!-- {: .-snippet} -->

```bash
tuios run -s ci -w tests -- 'make test'
```
<!-- {: data-highlight="tuios run"} -->

**Runs a line, returns status.** `run` needs shell integration (OSC 133 prompt marks); without it use `send-text` and `wait-for`. See [run](https://tuios.dev/docs/cli-reference/remote-control-commands#tuios-run).
