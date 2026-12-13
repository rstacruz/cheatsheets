---
title: How to start a Droidspaces container from a rootfs
link_title: Start from a rootfs
subtitle: First start saves its flags
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "Start with `sudo droidspaces --name=web --rootfs=/srv/ubuntu start`; later starts need only `--name=web`."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-14
updated: 2026-12-14
links:
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
  - title: Linux installation
    url: https://www.droidspaces.org/docs/installation-linux.html
---

## Starting a container
<!-- {: .-snippets} -->

### From a directory rootfs
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --rootfs=/srv/ubuntu start
```
<!-- {: data-highlight="--rootfs=/srv/ubuntu"} -->

**Starts from a directory.** Extract the rootfs with `sudo tar` so ownership and setuid bits survive. See [Linux installation](https://www.droidspaces.org/docs/installation-linux.html).

### From an ext4 image
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --rootfs-img=/srv/web.img start
```
<!-- {: data-highlight="--rootfs-img=/srv/web.img"} -->

**Starts from an image.** One portable sparse file instead of a directory tree; `--foreground` watches the boot on the console. See [Command line reference](https://www.droidspaces.org/docs/linux-cli.html).

### Later starts need only the name
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web start
```
<!-- {: data-highlight="--name=web start"} -->

**Reuses the saved config.** The first `start` wrote every flag to `container.config`, so `--rootfs` is never repeated. See [the config file](https://www.droidspaces.org/docs/linux-cli.html).
