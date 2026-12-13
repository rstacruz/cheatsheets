---
title: How to read Droidspaces container status as JSON
link_title: Read status as JSON
subtitle: One flat object per command
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "Run `sudo droidspaces --json show` for every running container as one JSON line, with OS, addresses and usage."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-14
updated: 2026-12-14
links:
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
---

## JSON status
<!-- {: .-snippets} -->

### List running containers
<!-- {: .-snippet} -->

```bash
sudo droidspaces --json show
```
<!-- {: data-highlight="--json show"} -->

#### Output

```text
{"total":3,"ram_total_kb":16047624,"running":[]}
```

**Lists every container.** `total` counts installed ones; each `running` entry adds OS, hostname, addresses, uptime, CPU and RAM. See [JSON output](https://www.droidspaces.org/docs/linux-cli.html).

### Inspect one container
<!-- {: .-snippet} -->

```bash
sudo droidspaces --name=web \
  --json info
```
<!-- {: data-highlight="--json info"} -->

**Details one container.** Adds host platform, networking mode and live cgroup limits; keys that do not apply are omitted. See [JSON output](https://www.droidspaces.org/docs/linux-cli.html).

### Gate scripts on the host check
<!-- {: .-snippet} -->

```bash
sudo droidspaces --json check
```
<!-- {: data-highlight="--json check"} -->

**Gates on probes.** `check` always exits `0`, so branch on `requirements_met` (`1` means every required probe passed) instead. See [exit codes](https://www.droidspaces.org/docs/linux-cli.html).
