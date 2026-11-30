---
title: How to enable a DNF repository
link_title: DNF enable repo
subtitle: Switch repository state
category: Package managers
layout: snippet
parent: /dnf
description: "Run `dnf config-manager --set-enabled crb` in DNF 4 to persist an enabled repository."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "DNF 4.14.0, DNF5 5.2.17.0."
links:
  - title: config-manager plugin
    url: https://dnf-plugins-core.readthedocs.io/en/latest/config_manager.html
  - title: DNF5 changes from DNF4
    url: https://dnf5.readthedocs.io/en/latest/changes_from_dnf4.7.html
---

## Managing repositories
<!-- {: .-snippets} -->

### Enable a repo in DNF 4
<!-- {: .-snippet} -->

```sh
dnf config-manager --set-enabled crb
```
<!-- {: data-highlight="--set-enabled"} -->

**Persists the change.** DNF 4 needs the `dnf-plugins-core` package for `config-manager`. See [config-manager](https://dnf-plugins-core.readthedocs.io/en/latest/config_manager.html).

### Enable a repo in DNF5
<!-- {: .-snippet} -->

```sh
dnf config-manager setopt crb.enabled=1
```
<!-- {: data-highlight="setopt crb.enabled=1"} -->

**Writes a drop-in file.** DNF5 leaves the original repo file untouched; use `=0` to disable. See [DNF5 changes](https://dnf5.readthedocs.io/en/latest/changes_from_dnf4.7.html).

### Enable a repo once
<!-- {: .-snippet} -->

```sh
dnf --enablerepo=epel install htop
```
<!-- {: data-highlight="--enablerepo"} -->

**Skips config changes.** DNF5 spells the flag `--enable-repo`. See [options](https://dnf.readthedocs.io/en/latest/command_ref.html#options).
