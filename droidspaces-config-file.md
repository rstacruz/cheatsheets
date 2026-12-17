---
title: How to configure a Droidspaces container with container.config
link_title: Write a container.config
subtitle: Settings as key=value lines
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "Start from a config file with `sudo droidspaces --config=/srv/web.config start`; `start` writes the `key=value` lines it saves."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
---

## The config file
<!-- {: .-snippets} -->

### Write the file
<!-- {: .-snippet} -->

```ini
name=web
hostname=web
rootfs_path=/srv/web.img
net_mode=nat
port_forwards=80:80/tcp,443:443/tcp
bind_mounts=/srv/www:/var/www:ro
memory_limit=1073741824
allow_sandboxing=1
```

**One key per line.** Booleans are `0`/`1`, and unknown keys (such as the app's `run_at_boot`) are kept in place. See [the config file](https://www.droidspaces.org/docs/linux-cli.html).

### Start from a file
<!-- {: .-snippet} -->

```bash
sudo droidspaces --config=/srv/web.config \
  start
```
<!-- {: data-highlight="--config=/srv/web.config"} -->

**Loads a named file.** `--config` wins over beside-rootfs (only with `--rootfs`) and workspace copies; `start` saves to both. See [the config file](https://www.droidspaces.org/docs/linux-cli.html).

### Reset to defaults
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web --reset start
```
<!-- {: data-highlight="--reset"} -->

**Restores defaults.** Name and rootfs survive the reset; flags on the same `start` then apply on top. See [flags](https://www.droidspaces.org/docs/linux-cli.html).
