---
title: How to hold an apt package
link_title: APT hold package
subtitle: Freeze an installed version
category: Package managers
layout: snippet
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04)."
links:
  - title: apt-mark(8) manual
    url: https://manpages.debian.org/stable/apt/apt-mark.8.en.html
  - title: APT cheatsheet
    url: /apt
---

## Hold a version
<!-- {: .-snippets} -->

### Hold a package
<!-- {: .-snippet} -->

```sh
sudo apt-mark hold htop
```
<!-- {: data-highlight="apt-mark hold"} -->

**Freezes the installed version.** apt-mark prints `htop set on hold.` See [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html).

### List held packages
<!-- {: .-snippet} -->

```sh
apt-mark showhold
```
<!-- {: data-highlight="showhold"} -->

**Lists every hold.** Each held package prints on its own line. See [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html).

### Release the hold
<!-- {: .-snippet} -->

```sh
sudo apt-mark unhold htop
```
<!-- {: data-highlight="apt-mark unhold"} -->

**Allows upgrades again.** apt-mark prints `Canceled hold on htop.` See [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html).
