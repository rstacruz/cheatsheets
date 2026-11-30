---
title: How to choose an APT command
link_title: APT vs apt-get
subtitle: Interactive, script and query use
category: Package managers
layout: snippet
parent: /apt
description: "Run `apt install htop` for everyday interactive use, `apt-get install -y htop` for stable scripts, and `apt-cache policy htop` for metadata queries."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: apt(8) manual
    url: https://manpages.debian.org/stable/apt/apt.8.en.html
  - title: apt-get(8) manual
    url: https://manpages.debian.org/stable/apt/apt-get.8.en.html
  - title: APT cheatsheet
    url: /apt
---

## Choose a command
<!-- {: .-snippets} -->

### Use apt interactively
<!-- {: .-snippet} -->

```sh
sudo apt install htop
```
<!-- {: data-highlight="apt install"} -->

**Best for everyday use.** apt enables friendlier progress and search defaults. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).

### Use apt-get in scripts
<!-- {: .-snippet} -->

```sh
sudo apt-get install -y htop
```
<!-- {: data-highlight="apt-get install"} -->

**Stable for automation.** apt's output and defaults may change; apt-get keeps its interface stable. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).

### Use apt-cache to query
<!-- {: .-snippet} -->

```sh
apt-cache policy htop
```
<!-- {: data-highlight="apt-cache"} -->

**Reads metadata without changes.** `apt-cache` is the script-safe query tool. See [apt-cache(8)](https://manpages.debian.org/stable/apt/apt-cache.8.en.html).
