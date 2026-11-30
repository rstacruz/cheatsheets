---
title: How to hold an apt package
link_title: APT hold package
subtitle: Freeze an installed version
category: Package managers
layout: snippet
parent: /apt
description: "Run `apt-mark hold htop` to freeze the installed version so upgrades leave it untouched; use `apt-mark showhold` to list held packages."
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

#### Command

```sh
sudo apt-mark hold htop
```
<!-- {: data-highlight="apt-mark hold"} -->

#### Output

```
htop set on hold.
```

**Freezes the installed version.** Upgrades leave it untouched. See [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html).

### List held packages
<!-- {: .-snippet} -->

#### Command

```sh
apt-mark showhold
```
<!-- {: data-highlight="showhold"} -->

#### Output

```
htop
```

**Lists every hold.** Each held package prints on its own line. See [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html).

### Release the hold
<!-- {: .-snippet} -->

#### Command

```sh
sudo apt-mark unhold htop
```
<!-- {: data-highlight="apt-mark unhold"} -->

#### Output

```
Canceled hold on htop.
```

**Allows upgrades again.** The package returns to normal upgrade handling. See [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html).
