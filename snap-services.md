---
title: How to manage snap services
link_title: Manage snap services
subtitle: Inspect and control daemons
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `snap services` to list the current user's snap services; since snapd 2.66 they need no `sudo`."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Control services
    url: https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/
  - title: Snap cheatsheet
    url: /snap
---

## Manage services
<!-- {: .-snippets} -->

### List services
<!-- {: .-snippet} -->

```sh
snap services
```
<!-- {: data-highlight="snap services"} -->

**Lists the current user's services.** Since snapd 2.66, user services need no `sudo`. See [Listing services](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#listing-services).

### List system services
<!-- {: .-snippet} -->

```sh
sudo snap services --global
```
<!-- {: data-highlight="--global"} -->

**Lists system-wide services.** Root-level services still require elevation. See [User and root-level services](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#user-and-root-level-services).

### Restart a service
<!-- {: .-snippet} -->

```sh
sudo snap restart lxd.daemon
```
<!-- {: data-highlight="snap restart"} -->

**Restarts one named service.** Omit the app name to restart every service in the snap. See [Restarting services](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#restarting-stopping-and-starting-services).

### Stop autostart
<!-- {: .-snippet} -->

```sh
sudo snap stop --disable lxd.daemon
```
<!-- {: data-highlight="--disable"} -->

**Prevents boot-time startup.** Use `snap start --enable` to restore it. See [Restarting services](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#restarting-stopping-and-starting-services).

### Follow logs
<!-- {: .-snippet} -->

```sh
snap logs -f lxd.daemon
```
<!-- {: data-highlight="snap logs -f"} -->

**Streams new log entries.** Without `-f`, snap prints the last ten lines. See [Inspecting logs](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#inspecting-logs).
