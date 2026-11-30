---
title: How to list installed apt packages
link_title: APT list installed
subtitle: Query installed packages
category: Package managers
layout: snippet
parent: /apt
description: "Run `apt list --installed` to list installed packages; filter by name with `apt list --installed 'htop*'` or use `dpkg-query -W` for stable script output."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: apt(8) manual
    url: https://manpages.debian.org/stable/apt/apt.8.en.html
  - title: dpkg-query(1) manual
    url: https://manpages.debian.org/stable/dpkg/dpkg-query.1.en.html
  - title: APT cheatsheet
    url: /apt
---

## List packages
<!-- {: .-snippets} -->

### List everything installed
<!-- {: .-snippet} -->

```sh
apt list --installed
```
<!-- {: data-highlight="--installed"} -->

**Lists installed packages.** apt warns that its CLI output is not stable for scripts. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).

### Filter by pattern
<!-- {: .-snippet} -->

#### Command

```sh
apt list --installed 'htop*'
```
<!-- {: data-highlight="'htop*'"} -->

#### Output

```
Listing...
htop/noble,now 3.3.0-4build1 amd64 [installed]
```

**Narrows the list by name.** The matching package is shown above. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).

### Use a stable query
<!-- {: .-snippet} -->

#### Command

```sh
dpkg-query -W htop
```
<!-- {: data-highlight="dpkg-query"} -->

#### Output

```
htop	3.3.0-4build1
```

**Uses a stable format.** `-W` prints one tab-separated name and version line. See [dpkg-query(1)](https://manpages.debian.org/stable/dpkg/dpkg-query.1.en.html).
