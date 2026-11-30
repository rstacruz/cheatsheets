---
title: How to run Orca headless on a remote machine
link_title: Run Orca headless
subtitle: Serve the runtime remotely
description: Start `orca serve` headless, install it as a user service, and pair a remote Orca client to the runtime.
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
layout: snippet
parent: /orca-cli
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
# preview the service
orca serve service install --port 6768 \
  --dry-run
```

```bash
# install the service
orca serve service install --port 6768
```
<!-- {: data-highlight="service install"} -->

**Writes a per-user service.** macOS gets a LaunchAgent; Linux gets a systemd user unit. See [remote servers](https://orca.dev/docs/remote-servers).

### Check the service
<!-- {: .-snippet} -->

```bash
# is it running?
orca serve service status --json
```
<!-- {: data-highlight="service status"} -->

```bash
# remove it
orca serve service uninstall --json
```

**Reports or removes the service.** The supervisor restarts after failures and waits during updates. See [runtime commands](https://orca.dev/docs/cli/reference#runtime-commands).

### List hosts
<!-- {: .-snippet} -->

```bash
# every reachable machine
orca host list --json
```
<!-- {: data-highlight="orca host list"} -->

```bash
# one SSH target
orca worktree ps --host ssh:<target-id> --json
```

**Shows reachable machines.** Paired servers use `--environment` instead of `--host`. See [choose a host](https://orca.dev/docs/cli/reference#choose-a-host).
