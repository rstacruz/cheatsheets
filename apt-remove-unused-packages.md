---
title: How to remove unused apt packages
link_title: APT remove unused
subtitle: Clean up dependencies
category: Package managers
layout: snippet
parent: /apt
description: "Run `apt autoremove` to drop orphaned dependencies; preview with `apt-get -s autoremove` and keep a dependency with `apt-mark manual htop`."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: apt-get(8) manual
    url: https://manpages.debian.org/stable/apt/apt-get.8.en.html
  - title: apt-mark(8) manual
    url: https://manpages.debian.org/stable/apt/apt-mark.8.en.html
  - title: APT cheatsheet
    url: /apt
---

## Remove unused packages
<!-- {: .-snippets} -->

### Remove the packages
<!-- {: .-snippet} -->

```sh
sudo apt autoremove
```
<!-- {: data-highlight="apt autoremove"} -->

**Drops orphaned dependencies.** Packages installed only for another package are removed. See [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html).

### Preview the removals
<!-- {: .-snippet} -->

```sh
apt-get -s autoremove
```
<!-- {: data-highlight="-s autoremove"} -->

**Shows what would go.** `-s` simulates; the run here reported `0 to remove`. See [apt-get(8)](https://manpages.debian.org/stable/apt/apt-get.8.en.html).

### Keep a dependency
<!-- {: .-snippet} -->

```sh
sudo apt-mark manual htop
```
<!-- {: data-highlight="apt-mark manual"} -->

**Marks it as wanted.** apt then stops offering it for automatic removal. See [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html).

### Empty the archive cache
<!-- {: .-snippet} -->

```sh
sudo apt clean
```
<!-- {: data-highlight="apt clean"} -->

**Deletes cached archives.** Downloaded `.deb` files can be fetched again later. See [apt-get(8)](https://manpages.debian.org/stable/apt/apt-get.8.en.html).
