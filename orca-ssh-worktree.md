---
title: How to run an Orca worktree on an SSH host
link_title: Run a worktree over SSH
subtitle: Remote compute over SSH
description: Run `orca worktree create` on an SSH host so agents and git worktrees execute remotely while the Orca UI stays local.
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
layout: snippet
parent: /orca
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: SSH worktrees
    url: https://orca.dev/docs/ssh
  - title: Ways to run Orca
    url: https://orca.dev/docs/ways-to-run
  - title: Orca cheatsheet
    url: /orca
---

## Use a remote host
<!-- {: .-snippets} -->

### Create on the host
<!-- {: .-snippet} -->

```sh
orca worktree create --name fix \
  --project app \
  --host ssh:dev-box \
  --agent codex
```
<!-- {: data-highlight="--host ssh:dev-box"} -->

**Runs everything remotely.** `--host` needs a project set up on that host, so pass `--project` (or `--project-host-setup`). The worktree, agent, and git commands run there; the editor and diff stay local. See [SSH worktrees](https://orca.dev/docs/ssh).

### List hosts
<!-- {: .-snippet} -->

```sh
orca host list --json
```
<!-- {: data-highlight="orca host list"} -->

**Prints host selectors.** The list includes this machine, SSH targets, and paired Orca servers. See [choose a host](https://orca.dev/docs/cli/reference#choose-a-host).

### Check the prerequisite
<!-- {: .-snippet} -->

```sh
ssh dev-box git --version
```
<!-- {: data-highlight="git --version"} -->

**Checks the host has git.** Orca installs its managed server on first connect, but repo worktrees still need git on the host. See [managed server](https://orca.dev/docs/ssh#managed-orca-server).

### Open the Ports tab
<!-- {: .-snippet} -->

```text
Cmd-Shift-I
```
<!-- {: data-highlight="Cmd-Shift-I"} -->

**Opens the Ports tab.** It scans the workspace's host, not your laptop; forward a detected port with one click. See [port forwarding](https://orca.dev/docs/ssh#port-forwarding).
