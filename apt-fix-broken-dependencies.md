---
title: How to fix broken apt dependencies
link_title: APT fix dependencies
subtitle: Repair a broken install
category: Package managers
layout: snippet
parent: /apt
description: "Run `apt --fix-broken install` to install missing dependencies and repair a broken apt install; the apt-get form is `apt-get -f install`."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: apt-get(8) manual
    url: https://manpages.debian.org/stable/apt/apt-get.8.en.html
  - title: dpkg(1) manual
    url: https://manpages.debian.org/stable/dpkg/dpkg.1.en.html
  - title: APT cheatsheet
    url: /apt
---

## Repair dependencies
<!-- {: .-snippets} -->

### Repair the dependency graph
<!-- {: .-snippet} -->

```sh
sudo apt --fix-broken install
```
<!-- {: data-highlight="--fix-broken"} -->

**Installs missing dependencies.** The apt-get form is `apt-get -f install`. See [apt-get(8)](https://manpages.debian.org/stable/apt/apt-get.8.en.html).

### Check for problems
<!-- {: .-snippet} -->

```sh
sudo apt-get check
```
<!-- {: data-highlight="apt-get check"} -->

**Validates dependencies.** This reports unmet dependencies without changing packages. See [apt-get(8)](https://manpages.debian.org/stable/apt/apt-get.8.en.html).

### Finish interrupted setup
<!-- {: .-snippet} -->

```sh
sudo dpkg --configure -a
```
<!-- {: data-highlight="--configure -a"} -->

**Configures pending packages.** Use this after an interrupted install or upgrade. See [dpkg(1)](https://manpages.debian.org/stable/dpkg/dpkg.1.en.html).
