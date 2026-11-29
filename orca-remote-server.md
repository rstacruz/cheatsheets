---
title: How to run Orca headless on a remote machine
link_title: Run Orca headless
subtitle: Serve the runtime remotely
logo: { set: icon-park-outline, name: code-brackets }
category: Agents
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
tier: t3
links:
  - title: Runtime commands
    url: https://orca.dev/docs/cli/reference#runtime-commands
  - title: Remote Orca servers
    url: https://orca.dev/docs/remote-servers
---

## Remote runtime
<!-- {: .-snippets} -->

### Start a server
<!-- {: .-snippet} -->

```bash
orca serve --port 6768 \
  --pairing-address 100.64.1.20 --json
```
<!-- {: data-highlight="orca serve"} -->

**Runs without the desktop window.** Pair a client, or point remote runtimes at it. See [runtime commands](https://orca.dev/docs/cli/reference#runtime-commands).

### Install as a service
<!-- {: .-snippet} -->

```bash
orca serve service install --port 6768 \
  --dry-run
orca serve service install --port 6768
```
<!-- {: data-highlight="service install"} -->

**Writes a per-user service.** macOS gets a LaunchAgent; Linux gets a systemd user unit. See [remote servers](https://orca.dev/docs/remote-servers).

### Check the service
<!-- {: .-snippet} -->

```bash
orca serve service status --json
orca serve service uninstall --json
```
<!-- {: data-highlight="service status"} -->

**Reports or removes the service.** The supervisor restarts after failures and waits during updates. See [runtime commands](https://orca.dev/docs/cli/reference#runtime-commands).

### List hosts
<!-- {: .-snippet} -->

```bash
orca host list --json
orca worktree ps --host ssh:<target-id> --json
```
<!-- {: data-highlight="orca host list"} -->

**Shows reachable machines.** Paired servers use `--environment` instead of `--host`. See [choose a host](https://orca.dev/docs/cli/reference#choose-a-host).
