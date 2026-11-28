---
title: Snap
seo_title: Snap cheatsheet — install, update, and manage packages
description: "Snap commands for install, remove, refresh, find, connections, services, aliases, and snapd."
subtitle: Confined Linux package manager
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
tier: t2
fragments:
  - "snap find vlc"
  - "snap install"
  - "sudo snap remove"
  - "snap list --all"
  - "snap info vlc"
  - "snap refresh"
  - "--hold=24h"
  - "--revision 500"
  - "snap revert"
  - "snap connect"
  - "snap connections"
  - "snap services"
  - "snap logs -f"
  - "snap alias"
  - "snap aliases"
  - "snap save"
keywords:
  - snap commands ubuntu
  - snap update
  - snap install
  - snap refresh
  - snap list
  - snap connections
intro: |
  Snap installs confined packages across Linux distributions through snapd. This reference covers everyday commands, updates, interfaces, services, and aliases.
links:
  - title: Snap documentation
    url: https://snapcraft.io/docs/
  - title: Get started with snaps
    url: https://snapcraft.io/docs/tutorials/get-started/
  - title: snap(8) manual
    url: https://manpages.ubuntu.com/manpages/noble/man8/snap.8.html
---

## Find and install
<!-- {: .-three-column} -->

### Find a snap

```sh
snap find vlc
snap find "media player"
```
<!-- {: data-highlight="snap find"} -->

Searches names and descriptions; a ✓ marks a verified publisher.

See: [Finding snaps](https://snapcraft.io/docs/tutorials/get-started/#finding-snaps)

### Install

```sh
sudo snap install vlc
sudo snap install --channel=edge vlc
```
<!-- {: data-highlight="snap install"} -->

Installs from the Snap Store; the default channel is `latest/stable`.

See: [Install the snap](https://snapcraft.io/docs/tutorials/get-started/#install-the-snap)

### Run an app

```sh
snap run vlc
/snap/bin/vlc
```
<!-- {: data-highlight="snap run"} -->

Snap commands live in `/snap/bin`, which is normally on `PATH`.

See: [Apps and aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/)

### Remove

```sh
sudo snap remove vlc
sudo snap remove vlc --purge
```
<!-- {: data-highlight="snap remove"} -->

Removes all revisions and saves a data snapshot unless `--purge` is set.

See: [Remove a snap](https://snapcraft.io/docs/tutorials/get-started/#remove-a-snap)

## Inspect
<!-- {: .-three-column} -->

### List installed snaps

```sh
snap list
snap list --all
```
<!-- {: data-highlight="snap list"} -->

`--all` also shows disabled revisions kept for rollback.

See: [List installed snaps](https://snapcraft.io/docs/tutorials/get-started/#list-installed-snaps)

### Show details

```sh
snap info vlc
```
<!-- {: data-highlight="snap info"} -->

Shows the publisher, exposed commands, and available channels.

See: [Learn about a snap](https://snapcraft.io/docs/tutorials/get-started/#learn-about-a-snap)

### Show recent changes

```sh
snap changes
snap watch 42
```
<!-- {: data-highlight="snap changes"} -->

`watch` waits for a change ID; `changes` lists recent operations.

See: [snap(8) manual](https://manpages.ubuntu.com/manpages/noble/man8/snap.8.html)

## Updates
<!-- {: .-three-column} -->

### Refresh one snap

```sh
sudo snap refresh vlc
sudo snap refresh --channel=beta vlc
```
<!-- {: data-highlight="snap refresh"} -->

Refreshes to the newest revision in the tracked channel.

See: [Update an installed snap](https://snapcraft.io/docs/tutorials/get-started/#update-an-installed-snap)

### Refresh every snap

```sh
sudo snap refresh
snap refresh --list
```
<!-- {: data-highlight="sudo snap refresh"} -->

`--list` previews the updates that a refresh would apply.

See: [Manage updates](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/)

### Pause updates

```sh
snap refresh --hold=24h firefox
snap refresh --hold firefox
snap refresh --unhold firefox
```
<!-- {: data-highlight="--hold; --unhold"} -->

Holds block automatic refreshes until they expire or are removed; a targeted snap refresh still works.

See: [Pause or stop automatic updates](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#pause-or-stop-automatic-updates)

### Show tracked channel

```sh
snap refresh --tracking vlc
sudo snap switch --channel=stable vlc
```
<!-- {: data-highlight="--tracking; snap switch"} -->

`switch` changes the channel without refreshing immediately.

See: [Channels and tracks](https://snapcraft.io/docs/explanation/how-snaps-work/channels-and-tracks/)

### Revert a revision

```sh
sudo snap revert vlc
sudo snap revert vlc --revision 500
```
<!-- {: data-highlight="snap revert"} -->

Reverts the snap and its revision-specific configuration, not user data.

See: [Revert to an earlier revision](https://snapcraft.io/docs/tutorials/get-started/#revert-to-an-earlier-revision)

## Interfaces
<!-- {: .-three-column} -->

### Show connections

```sh
snap connections vlc
snap connections --all
```
<!-- {: data-highlight="snap connections"} -->

A `-` in the slot column means the interface is not connected.

See: [Snap connections](https://snapcraft.io/docs/how-to-guides/manage-snaps/connect-interfaces/#snap-connections)

### Connect a plug

```sh
sudo snap connect vlc:camera
```
<!-- {: data-highlight="snap connect"} -->

Connects a plug to the matching system slot, such as `camera`.

See: [Manual connections](https://snapcraft.io/docs/how-to-guides/manage-snaps/connect-interfaces/#manual-connections)

### Disconnect a plug

```sh
sudo snap disconnect vlc:camera
sudo snap disconnect vlc:camera --forget
```
<!-- {: data-highlight="snap disconnect"} -->

`--forget` lets a later refresh auto-connect the interface again.

See: [snap(8) manual](https://manpages.ubuntu.com/manpages/noble/man8/snap.8.html)

## Services
<!-- {: .-three-column} -->

### List services

```sh
snap services
sudo snap services --global
```
<!-- {: data-highlight="snap services"} -->

Without `--global`, only the current user's services are listed.

See: [Listing services](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#listing-services)

### Start and stop services

```sh
sudo snap restart lxd.daemon
sudo snap stop --disable lxd.daemon
sudo snap start --enable lxd.daemon
```
<!-- {: data-highlight="snap restart; snap stop; snap start"} -->

`--disable` and `--enable` change autostart; `restart --reload` reloads config.

See: [Restarting, stopping and starting services](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#restarting-stopping-and-starting-services)

### Read service logs

```sh
sudo snap logs lxd
snap logs -f lxd.daemon
```
<!-- {: data-highlight="snap logs"} -->

`-f` follows new entries; `-n=all` prints the whole log.

See: [Inspecting logs](https://snapcraft.io/docs/how-to-guides/manage-snaps/control-services/#inspecting-logs)

## Aliases
<!-- {: .-three-column} -->

### List aliases

```sh
snap aliases lxd
```
<!-- {: data-highlight="snap aliases"} -->

Shows each alias, its target app, and whether it is enabled.

See: [Apps and aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#apps-and-aliases)

### Create an alias

```sh
sudo snap alias vlc my-vlc
```
<!-- {: data-highlight="snap alias"} -->

Adds a local command name under `/snap/bin` without replacing `vlc`.

See: [Manual aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#manual-aliases)

### Remove or prefer an alias

```sh
sudo snap unalias my-vlc
sudo snap prefer lxd
```
<!-- {: data-highlight="snap unalias; snap prefer"} -->

`prefer` resolves a conflict by enabling one snap's aliases.

See: [Apps and aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#apps-and-aliases)

## Snapd system
<!-- {: .-three-column} -->

### Check snapd

```sh
snap version
snap debug connectivity
```
<!-- {: data-highlight="snap version"} -->

`snap version` reports `snapd unavailable` when the daemon is absent; most commands then fail.

See: [Requirements](https://snapcraft.io/docs/tutorials/get-started/#requirements)

### Set the refresh schedule

```sh
snap refresh --time
sudo snap set system \
  refresh.timer=4:00-7:00,19:00-22:10
snap get system refresh.timer
```
<!-- {: data-highlight="refresh.timer"} -->

The default schedule checks four times a day; the minimum interval is 20 minutes.

See: [refresh.timer](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#refresh-timer)

### Track operations

```sh
snap watch --last=refresh
snap abort --last=install
```
<!-- {: data-highlight="snap watch --last=refresh"} -->

`--last` selects the most recent change of a given type; `abort` stops a pending one.

See: [snap(8) manual](https://manpages.ubuntu.com/manpages/noble/man8/snap.8.html)

## Back up data
<!-- {: .-three-column} -->

### Save a snapshot

```sh
sudo snap save
sudo snap save vlc
snap saved
```
<!-- {: data-highlight="snap save"} -->

Stop a snap's services before saving to get a consistent copy of its data.

See: [Generating a snapshot](https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/#generating-a-snapshot)

### Restore a snapshot

```sh
sudo snap restore 30
sudo snap check-snapshot 30
```
<!-- {: data-highlight="snap restore"} -->

Restores snap data from a saved set; `check-snapshot` verifies it first.

See: [Restoring a snapshot](https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/#restoring-a-snapshot)

## Also see

- [Ubuntu cheatsheet](./ubuntu)
- [Homebrew cheatsheet](./homebrew)
- [Pacman cheatsheet](./pacman)
- [apt-get(8) manual](https://manpages.debian.org/bookworm/apt/apt-get.8.en.html)
- [Flatpak documentation](https://docs.flatpak.org/en/latest/)

**Companion snippets**

- [Install a snap](./snap-install)
- [Update all snaps](./snap-update-all)
- [Pause snap updates](./snap-refresh-hold)
- [Revert a snap](./snap-revert)
- [Connect snap interfaces](./snap-connect)
- [Create a snap alias](./snap-alias)
- [Manage snap services](./snap-services)
- [Back up snap data](./snap-snapshot)
