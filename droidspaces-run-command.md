---
title: How to run a command in a Droidspaces container
link_title: Run a command in a container
subtitle: One command or a shell
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "Run `sudo droidspaces --name=web run uptime` for one command, or `enter` for a shell in the container."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-15
updated: 2026-12-15
links:
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
---

## Running inside a container
<!-- {: .-snippets} -->

### Run one command
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web run uptime
```
<!-- {: data-highlight="run uptime"} -->

**Runs one command.** Everything after `run` belongs to the command, and `run` exits with its status. See [run](https://www.droidspaces.org/docs/linux-cli.html).

### Open a shell
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web enter alice
```
<!-- {: data-highlight="enter alice"} -->

**Opens a login shell.** Without a user it is root; `--name` is optional when exactly one container runs. See [enter](https://www.droidspaces.org/docs/linux-cli.html).

### Run as another user
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --user=alice run whoami
```
<!-- {: data-highlight="--user=alice run"} -->

**Switches user first.** `--user` goes through the container's `su - USER -c`; root is the default. See [run](https://www.droidspaces.org/docs/linux-cli.html).

### Pipe a script in
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --stdin run sh -s < setup.sh
```
<!-- {: data-highlight="--stdin run"} -->

**Feeds stdin.** A non-terminal `run` reads nothing without `--stdin`, which is what a redirected script needs. See [run](https://www.droidspaces.org/docs/linux-cli.html).
