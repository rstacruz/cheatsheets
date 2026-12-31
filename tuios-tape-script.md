---
title: How to script a TUIOS layout with tape files
link_title: Write a TUIOS tape
subtitle: Script repeatable layouts
logo: { src: /assets/logos/tuios.svg }
category: Terminal
layout: snippet
parent: /tuios
description: "Save `NewWindow`, `Split vertical` and `WaitFor text` lines in a .tape file, check it with `tuios tape validate`, and run it with `tuios tape play`."
last_verified_with: "tuios 0.13.3."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Tape Scripting
    url: https://tuios.dev/docs/tape-scripting
  - title: Tape Recording
    url: https://tuios.dev/docs/tape-recording
  - title: Project Tapes
    url: https://tuios.dev/docs/project-tapes
---

## Tape basics
<!-- {: .-snippets} -->

### Write a tape
<!-- {: .-snippet} -->

```text
EnableTiling
NewWindow "server"
Run "echo ready-$((20+22))"
WaitFor text "ready-42" 15s
Split vertical
```

**Writes a repeatable layout.** One command per line; `WaitFor` blocks until a regex matches, while `Sleep` is a fixed pause. See [Tape Scripting](https://tuios.dev/docs/tape-scripting).

### Validate and play
<!-- {: .-snippet} -->

#### Check

```bash
tuios tape validate demo.tape
```
<!-- {: data-highlight="tuios tape validate"} -->

#### Run

```bash
tuios tape play demo.tape
```
<!-- {: data-highlight="tuios tape play"} -->

**Checks syntax, then plays it.** `play` opens a standalone TUIOS and leaves it open; `exec` drives an attached session. See [Running a tape](https://tuios.dev/docs/tape-scripting#running-a-tape).

### Wait for real output
<!-- {: .-snippet} -->

```text
Run "make test"
WaitFor text "Tests passed" 30s
Expect text "Tests passed"
```
<!-- {: data-highlight="WaitFor"} -->

**Waits for real output.** Match a marker the command prints, not its echoed command line; `Expect` fails at once. See [Waiting and checking](https://tuios.dev/docs/tape-scripting#waiting-and-checking).

### Record a tape
<!-- {: .-snippet} -->

```text
Ctrl+B T r    # start recording
Ctrl+B T s    # stop and save
Ctrl+B T m    # manage recordings
```
<!-- {: data-highlight="Ctrl+B T r"} -->

**Records actions and typed text.** It does not record mouse moves or output; `tuios tape list` shows saved recordings. See [Tape Recording](https://tuios.dev/docs/tape-recording).

### Project tapes
<!-- {: .-snippet} -->

```text
# .tuios.tape
Session "myproject"
Require "pnpm"
RenameWindow "edit"
Run "nvim ."
Split vertical
```

**Builds a project session.** Entering the folder offers the tape; `Ctrl+B T t` reviews it, and edits make it untrusted; `Require` skips missing commands. See [Project tapes](https://tuios.dev/docs/project-tapes).
