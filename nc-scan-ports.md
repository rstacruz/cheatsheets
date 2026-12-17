---
title: How to scan ports with nc
link_title: nc port scan
subtitle: Probe a range of ports
logo: { set: icon-park-outline, name: network-tree }
category: Networking
layout: snippet
parent: /nc
description: "Run `nc -zvn -w 1 host 20-30` to scan a port range: open ports print a succeeded line and closed ones print errors."
last_verified_with: "OpenBSD nc (LibreSSL 4.4.1)."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: nc man page
    url: https://man.openbsd.org/nc.1
---

## Port scans
<!-- {: .-snippets} -->

### Scan a port range
<!-- {: .-snippet} -->

```bash
nc -zvn -w 1 example.com 20-30
```
<!-- {: data-highlight="20-30"} -->

**Scans a small range.** `-z` sends nothing, `-n` skips DNS, and `-w 1` keeps filtered ports from stalling the sweep. See [nc](https://man.openbsd.org/nc.1).

### Scan specific ports
<!-- {: .-snippet} -->

```bash
for port in 22 80 443 8080; do
  nc -zn -w 1 example.com $port
done
```
<!-- {: data-highlight="for port in 22 80 443 8080"} -->

**Scans a shortlist.** OpenBSD `nc` accepts one range, so loop over the ports you care about instead of sweeping everything. See [nc](https://man.openbsd.org/nc.1).

### Tune the sweep
<!-- {: .-snippet} -->

```bash
nc -zvn -w 1 -i 1 -r example.com 20-30
```
<!-- {: data-highlight="-i 1; -r"} -->

**Paces and shuffles probes.** `-i` waits between ports and `-r` randomizes order, which softens bursts against rate-limited targets. See [nc](https://man.openbsd.org/nc.1).
