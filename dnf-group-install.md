---
title: How to install a DNF group
link_title: DNF install group
subtitle: Install a package set
category: Package managers
layout: snippet
parent: /dnf
description: 'Run `dnf group install "Development Tools"` to install every package in the group.'
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0, DNF5 5.2.17.0."
links:
  - title: DNF group command
    url: https://dnf.readthedocs.io/en/latest/command_ref.html#group-command-label
  - title: DNF5 group command
    url: https://dnf5.readthedocs.io/en/latest/commands/group.8.html
---

## Installing groups
<!-- {: .-snippets} -->

### Install a group
<!-- {: .-snippet} -->

```sh
dnf group install "Development Tools"
```
<!-- {: data-highlight="dnf group install"} -->

**Installs the group's packages.** DNF5 uses the same `group install` subcommand. See [group](https://dnf.readthedocs.io/en/latest/command_ref.html#group-command-label).

### List available groups
<!-- {: .-snippet} -->

```sh
dnf group list --available
```
<!-- {: data-highlight="dnf group list"} -->

**Finds group names.** Quote names with spaces when passing them to later commands. See [group](https://dnf.readthedocs.io/en/latest/command_ref.html#group-command-label).

### Remove a group
<!-- {: .-snippet} -->

```sh
dnf group remove "Development Tools"
```
<!-- {: data-highlight="dnf group remove"} -->

**Removes group packages.** DNF5 uses the same `group remove` subcommand. See [group](https://dnf.readthedocs.io/en/latest/command_ref.html#group-command-label).
