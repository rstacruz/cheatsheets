---
title: How to install a specific DNF package version
link_title: DNF install version
subtitle: Pin an exact build
category: Package managers
layout: snippet
parent: /dnf
description: "Run `dnf install vim-enhanced-2:8.2.2637-44.el9_9` to pin one exact package build."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0, DNF5 5.2.17.0."
links:
  - title: DNF command reference
    url: https://dnf.readthedocs.io/en/latest/command_ref.html
  - title: DNF5 command reference
    url: https://dnf5.readthedocs.io/en/latest/commands/index.html
---

## Installing a specific version
<!-- {: .-snippets} -->

### Install one version
<!-- {: .-snippet} -->

```sh
dnf install vim-enhanced-2:8.2.2637-44.el9_9
```
<!-- {: data-highlight="dnf install"} -->

**Pins the exact build.** Include the epoch printed by `--showduplicates` when one is present. See [install](https://dnf.readthedocs.io/en/latest/command_ref.html#install-command-label).

### List available versions
<!-- {: .-snippet} -->

```sh
dnf --showduplicates list vim-enhanced
```
<!-- {: data-highlight="--showduplicates"} -->

**Shows every version.** Older builds stay hidden from a plain `dnf list`. See [list](https://dnf.readthedocs.io/en/latest/command_ref.html#list-command-label).

### Install a local RPM
<!-- {: .-snippet} -->

```sh
dnf install ./package-1.2.0.rpm
```
<!-- {: data-highlight="./package-1.2.0.rpm"} -->

**Resolves local dependencies.** DNF finds dependencies in enabled repositories rather than inside the RPM. See [install](https://dnf.readthedocs.io/en/latest/command_ref.html#install-command-label).
