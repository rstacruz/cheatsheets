---
title: How to add a remote machine to Herdr
link_title: Add a Herdr machine
subtitle: SSH machines in one sidebar
description: "Run `hc machine add vps` to add an SSH host, then `herdr-app do space.new --machine vps` to work there."
layout: snippet
parent: /herdr-app
category: Agent IDEs
logo: { src: /assets/logos/herdr.svg, mono: true }
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18, herdr-core 0.1.19."
links:
  - title: herdr-core
    url: https://herdr.dev/core/
  - title: Herdr app commands
    url: https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md
---

## Adding a machine
<!-- {: .-snippets} -->

### Add over SSH
<!-- {: .-snippet} -->

```bash
hc machine add vps
hc machine add box@10.0.0.7:2222
hc machine login vps
hc machine ls
```
<!-- {: data-highlight="hc machine add" } -->

**Creates an SSH-backed machine.** The name defaults to the host label; `--name` picks another, and `--via` wraps a non-SSH command. Run `hc machine login` only when it asks for a password or code. See [herdr-core](https://herdr.dev/core/).

### Open a space there
<!-- {: .-snippet} -->

```bash
herdr-app do space.new --name api \
  --machine vps --folder /srv/api
```
<!-- {: data-highlight="space.new" } -->

**Runs its terminals remotely.** Tabs and splits in that space stay on the machine. See [commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md).

### Run commands remotely
<!-- {: .-snippet} -->

```bash
hc run --on vps --cwd /srv/app cargo test
hc exec --on vps git status
hc file read --on vps /srv/app/README.md
```
<!-- {: data-highlight="--on" } -->

**Runs commands there.** The same commands work on that machine; addresses use `vps/t7`. See [herdr-core](https://herdr.dev/core/).
