---
title: How to check a host for Droidspaces
link_title: Check the host
subtitle: Probe kernel container support
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "Run `sudo droidspaces check` to probe the kernel; every `[MUST HAVE]` line must pass before a container will boot."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-14
updated: 2026-12-14
links:
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
  - title: Linux installation
    url: https://www.droidspaces.org/docs/installation-linux.html
---

## Checking the host
<!-- {: .-snippets} -->

### Run the check
<!-- {: .-snippet} -->

```bash
sudo droidspaces check
```
<!-- {: data-highlight="droidspaces check"} -->

**Probes the kernel.** Results group into must-have, recommended and optional; an optional miss only disables its feature, such as macvlan. See [check](https://www.droidspaces.org/docs/linux-cli.html).

### Read probes as JSON
<!-- {: .-snippet} -->

```bash
sudo droidspaces --json check
```
<!-- {: data-highlight="--json check"} -->

**Scripts the probes.** One `0` or `1` per probe, plus `requirements_met` — `1` only when every required probe passed. See [JSON output](https://www.droidspaces.org/docs/linux-cli.html).

### Without sudo, probes under-report
<!-- {: .-snippet} -->

```bash
droidspaces check
```

**Needs root for truth.** Without `sudo`, `root` and several namespace probes report missing, so a plain run understates the host. See [Linux installation](https://www.droidspaces.org/docs/installation-linux.html).
