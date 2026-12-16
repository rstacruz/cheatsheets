---
title: How to forward a port to a Droidspaces container
link_title: Forward a port (NAT)
subtitle: Publish a NAT container port
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "Run `sudo droidspaces --name=web --port=8080:80 start` to publish container port 80 on host port 8080 over TCP."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-16
updated: 2026-12-16
links:
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
  - title: Container settings
    url: https://www.droidspaces.org/docs/features.html
---

## Port forwarding
<!-- {: .-snippets} -->

### Forward one port
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --rootfs-img=/srv/web.img \
  --port=8080:80 start
```
<!-- {: data-highlight="--port=8080:80"} -->

**Publishes container port 80.** Host `8080` reaches it over TCP; on later starts the saved config already carries the forward. See [flags](https://www.droidspaces.org/docs/linux-cli.html).

### Forward UDP and ranges
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --port=5353:53/udp \
  --port=8000-8010:8000-8010 start
```
<!-- {: data-highlight="--port=5353:53/udp; --port=8000-8010:8000-8010"} -->

**Repeats per port.** Append `/tcp`, `/udp`, `/tcp6` or `/udp6`, and write ranges as `a-b:a-b` (TCP by default); repeat or comma-separate `--port`. See [flags](https://www.droidspaces.org/docs/linux-cli.html).

### Pin the NAT address
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --nat-ip=172.28.0.10 start
```
<!-- {: data-highlight="--nat-ip=172.28.0.10"} -->

**Fixes the container IP.** `--nat-ip` only applies in NAT mode, inside `172.28.0.0/16`; gateway, macvlan, host and none take no forwards. See [container settings](https://www.droidspaces.org/docs/features.html).
