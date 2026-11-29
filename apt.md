---
title: APT
seo_title: APT cheatsheet — update, install, sources, pinning
description: "APT commands for Debian and Ubuntu: update, upgrade, install, remove, search, sources, pins, apt-get and apt-cache. Reference."
subtitle: Debian package manager
logo: { set: icon-park-outline, name: tool }
category: Package managers
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-11-30
last_verified_with: "APT 2.8.4 (Ubuntu 24.04), APT 3.3.7."
tier: t2
fragments:
  - "apt update"
  - "apt upgrade"
  - "apt install"
  - "apt remove"
  - "apt purge"
  - "apt autoremove"
  - "apt search"
  - "apt-cache policy"
  - "apt-mark hold"
  - "apt full-upgrade"
  - "apt list"
  - "Enabled: no"
  - "sources.list.d"
  - "Pin-Priority:"
  - "Signed-By:"
  - "install -y htop"
keywords:
  - apt commands debian
  - apt update vs upgrade
  - apt sources list
  - apt pin package version
intro: |
  [APT](https://www.debian.org/doc/manuals/apt-guide/index.en.html) installs and manages packages on Debian and Ubuntu. This reference covers updates, sources, version pinning, and the apt-get and apt-cache tools.
links:
  - title: APT user's guide
    url: https://www.debian.org/doc/manuals/apt-guide/index.en.html
  - title: apt(8) manual
    url: https://manpages.debian.org/stable/apt/apt.8.en.html
  - title: apt-get(8) manual
    url: https://manpages.debian.org/stable/apt/apt-get.8.en.html
  - title: apt-cache(8) manual
    url: https://manpages.debian.org/stable/apt/apt-cache.8.en.html
---

## Update and upgrade
<!-- {: .-three-column} -->

### Refresh package lists

```sh
sudo apt update
```
<!-- {: data-highlight="apt update"} -->

Downloads package indexes from the configured sources; run it before searching or upgrading.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Upgrade installed packages

```sh
sudo apt upgrade
```
<!-- {: data-highlight="apt upgrade"} -->

Upgrades installed packages without removing any; new dependencies may be added.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Upgrade with removals

```sh
sudo apt full-upgrade
sudo apt-get dist-upgrade
```
<!-- {: data-highlight="apt full-upgrade; apt-get dist-upgrade"} -->

Removes installed packages when needed for a system-wide upgrade.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### List upgradeable packages

```sh
apt list --upgradeable
```
<!-- {: data-highlight="apt list"} -->

Prints installed packages that have a newer version available.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

## Install and remove
<!-- {: .-three-column} -->

### Install a package

```sh
sudo apt install htop
```
<!-- {: data-highlight="apt install"} -->

Installs a package with its dependencies; append `=version` to pick an exact version.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Remove and purge

```sh
sudo apt remove htop
sudo apt purge htop
```
<!-- {: data-highlight="apt remove; apt purge"} -->

`remove` leaves configuration files behind; `purge` deletes them too.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Clean unused dependencies

```sh
sudo apt autoremove
sudo apt autoclean
```
<!-- {: data-highlight="apt autoremove; apt autoclean"} -->

`autoremove` drops unneeded dependencies; `autoclean` removes stale cached archives.

See: [apt-get(8)](https://manpages.debian.org/stable/apt/apt-get.8.en.html)

## Find packages
<!-- {: .-three-column} -->

### Search by name or description

```sh
apt search htop
```
<!-- {: data-highlight="apt search"} -->

Searches available package names and descriptions with a regular expression.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Show package details

```sh
apt show htop
```
<!-- {: data-highlight="apt show"} -->

Prints version, size, dependencies, and description for a package.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### List installed packages

```sh
apt list --installed
```
<!-- {: data-highlight="--installed"} -->

Lists installed packages; add a pattern to narrow the result.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Find the package for a file

```sh
dpkg -S /usr/bin/apt
```
<!-- {: data-highlight="dpkg -S"} -->

Prints the package that owns a file; install `apt-file` for files not yet installed.

See: [dpkg(1)](https://manpages.debian.org/stable/dpkg/dpkg.1.en.html)

## Sources
<!-- {: .-three-column} -->

### Show configured sources

```sh
grep -rhE '^deb(-src)? |^URIs:' \
  /etc/apt/sources.list \
  /etc/apt/sources.list.d/
```
<!-- {: data-highlight="grep -rhE"} -->

Shows deb822 URLs and one-line `deb` entries from either location.

See: [sources.list(5)](https://manpages.debian.org/stable/apt/sources.list.5.en.html)

### Add a deb822 source

#### /etc/apt/sources.list.d/example.sources

```yaml
Types: deb
URIs: https://example.com/debian
Suites: trixie
Components: main
Signed-By: /etc/apt/keyrings/example.gpg
```
<!-- {: data-highlight="Signed-By"} -->

Then run `sudo apt update`. Older `.list` files use `deb [signed-by=...]` entries.

See: [sources.list(5)](https://manpages.debian.org/stable/apt/sources.list.5.en.html)

### Add an Ubuntu PPA

```sh
sudo add-apt-repository -P ppa:example/ppa
```
<!-- {: data-highlight="add-apt-repository"} -->

The Ubuntu helper adds the source and imports its signing key; `-r` removes it.

See: [add-apt-repository(1)](https://manpages.ubuntu.com/manpages/noble/man1/add-apt-repository.1.html)

### Disable a source stanza

```yaml
Types: deb
URIs: https://example.com/debian
Suites: trixie
Components: main
Enabled: no
```
<!-- {: data-highlight="Enabled: no"} -->

Set `Enabled: no` to keep a source file without using it.

See: [sources.list(5)](https://manpages.debian.org/stable/apt/sources.list.5.en.html)

## Pin versions and releases
<!-- {: .-three-column} -->

### Pin a package version

#### /etc/apt/preferences.d/htop

```yaml
Package: htop
Pin: version 3.3.0-4build1
Pin-Priority: 1001
```
<!-- {: data-highlight="Pin-Priority"} -->

Priorities above 1000 allow a downgrade; 990 prefers a version without downgrading.

See: [apt_preferences(5)](https://manpages.debian.org/stable/apt/apt_preferences.5.en.html)

### Prefer a release

```sh
sudo apt -t trixie install htop
```
<!-- {: data-highlight="-t"} -->

`-t` gives the named release priority 990 for this command.

See: [apt_preferences(5)](https://manpages.debian.org/stable/apt/apt_preferences.5.en.html)

### Hold a package

```sh
sudo apt-mark hold htop
sudo apt-mark unhold htop
apt-mark showhold
```
<!-- {: data-highlight="apt-mark hold; apt-mark unhold; apt-mark showhold"} -->

Holds freeze the installed version across upgrades.

See: [apt-mark(8)](https://manpages.debian.org/stable/apt/apt-mark.8.en.html)

## apt and apt-get
<!-- {: .-three-column} -->

### Which command to use

```sh
sudo apt install htop
sudo apt-get install -y htop
```

Use `apt` interactively; prefer `apt-get` and `apt-cache` in scripts because apt's output and defaults may change.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Command equivalents

```sh
apt update       # apt-get update
apt upgrade      # apt-get upgrade
apt full-upgrade # apt-get dist-upgrade
apt search       # apt-cache search
apt show         # apt-cache show
```

Most apt subcommands wrap `apt-get` or `apt-cache`. `apt upgrade` can add packages; use `apt-get upgrade --with-new-pkgs` for parity.

See: [apt(8)](https://manpages.debian.org/stable/apt/apt.8.en.html)

### Non-interactive installs

```sh
sudo DEBIAN_FRONTEND=noninteractive \
  apt-get install -y htop
```
<!-- {: data-highlight="-y"} -->

`-y` assumes yes; the environment variable suppresses prompts.

See: [apt-get(8)](https://manpages.debian.org/stable/apt/apt-get.8.en.html)

## apt-cache
<!-- {: .-three-column} -->

### Candidate and priorities

```sh
apt-cache policy htop
```
<!-- {: data-highlight="apt-cache policy"} -->

Shows the installed version, the candidate, and each version's priority.

See: [apt-cache(8)](https://manpages.debian.org/stable/apt/apt-cache.8.en.html)

### Available versions

```sh
apt-cache madison htop
```
<!-- {: data-highlight="apt-cache madison"} -->

Lists each available version and the source it comes from.

See: [apt-cache(8)](https://manpages.debian.org/stable/apt/apt-cache.8.en.html)

### Dependencies

```sh
apt-cache depends htop
apt-cache rdepends htop
```
<!-- {: data-highlight="depends; rdepends"} -->

`depends` lists requirements; `rdepends` lists packages that require it.

See: [apt-cache(8)](https://manpages.debian.org/stable/apt/apt-cache.8.en.html)

### Package metadata

```sh
apt-cache show htop
```
<!-- {: data-highlight="apt-cache show"} -->

See: [apt-cache(8)](https://manpages.debian.org/stable/apt/apt-cache.8.en.html)

## Also see

### DNF cheatsheet

- Installs RPM packages with `dnf install htop`.
- Lists repositories with `dnf repolist`.

See: [DNF cheatsheet](./dnf)

### Homebrew cheatsheet

- Installs formulas with `brew install htop`.
- Upgrades everything with `brew upgrade`.

See: [Homebrew cheatsheet](./homebrew)
