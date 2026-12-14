---
title: How to put a Droidspaces container on the LAN with macvlan
link_title: Macvlan networking for a container
subtitle: Own LAN address via macvlan
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "Run `sudo droidspaces --name=ubuntu --net=macvlan --macvlan-parent=eth0 start` to give a container its own LAN address."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-15
updated: 2026-12-15
links:
  - title: Container settings
    url: https://www.droidspaces.org/docs/features.html
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
---

## Macvlan networking
<!-- {: .-snippets} -->

### Start with macvlan
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=ubuntu \
  --rootfs=/srv/ubuntu --net=macvlan \
  --macvlan-parent=eth0 start
```
<!-- {: data-highlight="--net=macvlan"} -->

**Joins the LAN directly.** The container gets its own LAN address from the host NIC named by `--macvlan-parent`. See [container settings](https://www.droidspaces.org/docs/features.html).

### Choose a macvlan mode
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=ubuntu \
  --net=macvlan --macvlan-mode=private \
  --macvlan-parent=eth0 start
```
<!-- {: data-highlight="--macvlan-mode=private"} -->

**Isolates sibling containers.** `bridge` (default) shares one segment; `private` blocks container-to-container traffic; `vepa` needs a hairpin-capable switch, and `passthru` dedicates the whole interface. See [flags](https://www.droidspaces.org/docs/linux-cli.html).

### Check macvlan support first
<!-- {: .-snippet} -->

```bash
sudo droidspaces check
```
<!-- {: data-highlight="droidspaces check"} -->

**Probes the kernel.** Macvlan is an optional probe: a miss disables this mode but leaves NAT and gateway working. See [check](https://www.droidspaces.org/docs/linux-cli.html).
