---
title: DNF
seo_title: DNF cheatsheet — install, update, modules, repos
description: "DNF commands: install, update, remove, repositories, groups, modules, history, and DNF5 differences. Reference."
subtitle: Fedora package manager
logo: { set: icon-park-outline, name: cube }
category: Package managers
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "DNF 4.14.0, DNF5 5.2.17.0."
tier: t2
fragments:
  - "dnf install"
  - "dnf upgrade"
  - "dnf repolist"
  - "dnf remove"
  - "dnf autoremove"
  - "dnf clean all"
  - "dnf makecache"
  - "dnf group list"
  - "dnf module list"
  - "dnf module info"
  - "dnf history list"
  - "dnf module reset"
  - "dnf provides"
  - "dnf download"
  - "dnf5"
  - "--enablerepo="
keywords:
  - dnf commands fedora
  - dnf update
  - dnf module list
  - dnf5 vs dnf4
intro: |
  DNF installs, updates, and removes RPM packages on Fedora and RHEL. This reference covers repositories, groups, modules, history, and DNF5 changes.
links:
  - title: DNF command reference
    url: https://dnf.readthedocs.io/en/latest/command_ref.html
  - title: DNF5 command reference
    url: https://dnf5.readthedocs.io/en/latest/commands/index.html
  - title: DNF5 changes from DNF4
    url: https://dnf5.readthedocs.io/en/latest/changes_from_dnf4.7.html
---

## Install and remove
<!-- {: .-three-column} -->

### Install a package

```sh
dnf install vim-enhanced
dnf install https://example.com/pkg.rpm
```
<!-- {: data-highlight="dnf install"} -->

DNF resolves dependencies from enabled repositories; local RPM paths and URLs work too.

See: [install](https://dnf.readthedocs.io/en/latest/command_ref.html#install-command-label)

### Update packages

```sh
dnf check-update
dnf upgrade
```
<!-- {: data-highlight="dnf upgrade"} -->

Upgrades installed packages to the newest resolvable versions.

See: [upgrade](https://dnf.readthedocs.io/en/latest/command_ref.html#upgrade-command-label)

### Remove packages

```sh
dnf remove vim-enhanced
dnf autoremove
```
<!-- {: data-highlight="dnf remove"} -->

`autoremove` drops dependencies that no installed package needs.

See: [remove](https://dnf.readthedocs.io/en/latest/command_ref.html#remove-command-label)

## Find packages
<!-- {: .-three-column} -->

### Search and inspect

```sh
dnf search htop
dnf info htop
```
<!-- {: data-highlight="dnf search; dnf info"} -->

See: [search](https://dnf.readthedocs.io/en/latest/command_ref.html#search-command-label)

### Find what provides a file

```sh
dnf provides '*/bin/htop'
```
<!-- {: data-highlight="dnf provides"} -->

See: [provides](https://dnf.readthedocs.io/en/latest/command_ref.html#provides-command-label)

### List packages

```sh
dnf list installed
dnf list available
dnf list --upgrades
```
<!-- {: data-highlight="dnf list"} -->

See: [list](https://dnf.readthedocs.io/en/latest/command_ref.html#list-command-label)

### Inspect dependencies

```sh
dnf repoquery --requires vim-enhanced
```
<!-- {: data-highlight="repoquery --requires"} -->

See: [repoquery](https://dnf.readthedocs.io/en/latest/command_ref.html#repoquery-command-label)

## Repositories
<!-- {: .-three-column} -->

### List repositories

```sh
dnf repolist
dnf repoinfo updates
```
<!-- {: data-highlight="dnf repolist"} -->

DNF5 spells these `dnf repo list` and `dnf repo info`.

See: [repolist](https://dnf.readthedocs.io/en/latest/command_ref.html#repolist-command-label)

### Enable or disable a repo

```sh
dnf config-manager --set-enabled crb
dnf config-manager --set-disabled crb
```
<!-- {: data-highlight="--set-enabled; --set-disabled"} -->

DNF 4 needs `dnf-plugins-core`; DNF5 uses `setopt repo.enabled=1` and writes a drop-in.

See: [config-manager](https://dnf-plugins-core.readthedocs.io/en/latest/config_manager.html)

### Override repos per command

```sh
dnf --enablerepo=epel install htop
dnf --disablerepo=updates list vim
```
<!-- {: data-highlight="--enablerepo; --disablerepo"} -->

DNF5 uses `--enable-repo` and `--disable-repo` with hyphens.

See: [options](https://dnf.readthedocs.io/en/latest/command_ref.html#options)

### Manage the cache

```sh
dnf makecache
dnf clean all
```
<!-- {: data-highlight="dnf makecache; dnf clean all"} -->

`clean all` removes packages and metadata; `makecache` downloads metadata again.

See: [clean](https://dnf.readthedocs.io/en/latest/command_ref.html#clean-command-label)

## Groups and DNF 4 modules
<!-- {: .-three-column} -->

### List and inspect groups

```sh
dnf group list --available
dnf group info "Development Tools"
```
<!-- {: data-highlight="dnf group list; dnf group info"} -->

See: [group](https://dnf.readthedocs.io/en/latest/command_ref.html#group-command-label)

### Install a group

```sh
dnf group install "Development Tools"
dnf group remove "Development Tools"
```
<!-- {: data-highlight="dnf group install"} -->

DNF5 uses the same `group install` and `group remove` subcommands.

See: [group](https://dnf.readthedocs.io/en/latest/command_ref.html#group-command-label)

### List DNF 4 modules

```sh
dnf module list
dnf module list nodejs
```
<!-- {: data-highlight="dnf module list"} -->

DNF5 discontinued modularity on Fedora; RHEL 8 and 9 still list streams with DNF 4.

See: [module](https://dnf.readthedocs.io/en/latest/command_ref.html#module-command-label), [DNF5 migration](https://dnf5.readthedocs.io/en/latest/migrating_to_dnf5.7.html)

### Switch DNF 4 streams

```sh
dnf module enable nodejs:20
dnf module reset nodejs
dnf module switch-to nodejs:22
```
<!-- {: data-highlight="dnf module switch-to"} -->

`reset` clears an enabled stream; `switch-to` also reinstalls the stream's packages.

See: [module](https://dnf.readthedocs.io/en/latest/command_ref.html#module-command-label)

## History and security
<!-- {: .-three-column} -->

### Inspect transactions

```sh
dnf history list
dnf history info 12
```
<!-- {: data-highlight="dnf history list; dnf history info"} -->

DNF5 requires the subcommand: `dnf history 12` is no longer valid.

See: [history](https://dnf.readthedocs.io/en/latest/command_ref.html#history-command-label)

### Undo a transaction

```sh
dnf history undo 12
dnf history rollback 10
```
<!-- {: data-highlight="dnf history undo"} -->

`undo` reverts one transaction; `rollback` reverts everything after the given one.

See: [history](https://dnf.readthedocs.io/en/latest/command_ref.html#history-command-label)

### Security advisories

```sh
dnf updateinfo list security
dnf upgrade --security
```
<!-- {: data-highlight="dnf updateinfo"} -->

DNF5 keeps `--security`; use `dnf advisory list --security` to query advisories.

See: [updateinfo](https://dnf.readthedocs.io/en/latest/command_ref.html#updateinfo-command-label)

## DNF5 differences

### Changed commands and flags

| DNF 4 | DNF5 |
| --- | --- |
| `dnf groupinstall "Development Tools"` | `dnf group install "Development Tools"` |
| `dnf repolist` | `dnf repo list` |
| `dnf history 12` | `dnf history info 12` |
| `dnf updateinfo list security` | `dnf advisory list --security` |
| `dnf config-manager --set-enabled crb` | `dnf config-manager setopt crb.enabled=1` |
| `dnf install --downloadonly --downloaddir=/tmp vim` | `dnf download --destdir=/tmp vim` |
<!-- {: .-headers} -->

See: [DNF5 changes](https://dnf5.readthedocs.io/en/latest/changes_from_dnf4.7.html)

### Option placement

```sh
dnf5 install --downloadonly vim-enhanced
dnf5 --disable-repo=updates install vim-enhanced
```
<!-- {: data-highlight="--downloadonly"} -->

Command flags must follow the command; global repo flags work on either side.

See: [option placement](https://dnf5.readthedocs.io/en/latest/changes_from_dnf4.7.html#option-placement)

### Download packages

```sh
dnf download --destdir=/tmp vim-enhanced
```
<!-- {: data-highlight="dnf download"} -->

DNF5 drops `--downloaddir` and keeps `--destdir` on the `download` command.

See: [download](https://dnf5.readthedocs.io/en/latest/commands/download.8.html)

## Also see

### Yum compatibility

On RHEL 8 and later, `yum` wraps DNF and accepts most of these commands.

[Yum cheatsheet](./yum)
<!-- {: .-crosslink} -->

### APT equivalent

Debian and Ubuntu use APT instead of DNF for the same everyday tasks.

See: [Ubuntu cheatsheet](./ubuntu)
