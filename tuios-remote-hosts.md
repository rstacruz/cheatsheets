---
title: How to run TUIOS sessions on remote machines
link_title: Use remote hosts in TUIOS
subtitle: Link other machines
logo: { src: /assets/logos/tuios.svg }
category: Terminal
layout: snippet
parent: /tuios
description: "Run `tuios hosts add build you@buildbox`, then `tuios attach --host build api` to open a remote session, or add `--host build` to `tuios new-window`."
last_verified_with: "tuios 0.13.3."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Remote Hosts
    url: https://tuios.dev/docs/remote-hosts
  - title: Commands for other machines
    url: https://tuios.dev/docs/cli-reference/commands-for-other-machines
---

## Remote hosts
<!-- {: .-snippets} -->

### Add a host
<!-- {: .-snippet} -->

```bash
# register the host
tuios hosts add build you@buildbox
```
<!-- {: data-highlight="tuios hosts add"} -->

```bash
# test the link and report state
tuios hosts test build
```

**Registers a machine over SSH.** Accept its host key once with `ssh you@buildbox`; links run with `BatchMode`, so key-based login is required. See [Adding a host](https://tuios.dev/docs/remote-hosts#adding-a-host).

### Open a remote session
<!-- {: .-snippet} -->

#### Attach

```bash
tuios attach --host build api
```
<!-- {: data-highlight="tuios attach --host build"} -->

#### Create

```bash
tuios new --host build ci --detach
```
<!-- {: data-highlight="tuios new --host build"} -->

**Draws remote sessions locally.** The session keeps running on the host if the link drops, with your theme and prefix. See [Opening a session](https://tuios.dev/docs/remote-hosts#opening-a-session-on-a-host).

### Run one pane there
<!-- {: .-snippet} -->

```bash
tuios new-window deploy --host build
```
<!-- {: data-highlight="--host build"} -->

**Runs one pane's process remotely.** Layout and scrollback stay local; the title shows `build:deploy`. See [Panes on another machine](https://tuios.dev/docs/remote-hosts#panes-on-another-machine).

### Copy files
<!-- {: .-snippet} -->

```bash
tuios cp ./build.tar build:
```
<!-- {: data-highlight="tuios cp"} -->

**Copies into the receive folder.** `build:` is `~/Downloads/tuios` by default, or the first `files_roots` folder. See [Copy files](https://tuios.dev/docs/remote-hosts#copy-files-between-machines).

### Run one command
<!-- {: .-snippet} -->

```bash
tuios run --host build -- uname -a
```
<!-- {: data-highlight="tuios run --host build"} -->

**Runs one command remotely.** It exits with the remote command's status; `--timeout` stops it and `--cwd` picks the folder. See [Run one command](https://tuios.dev/docs/remote-hosts#run-one-command-on-a-host).
