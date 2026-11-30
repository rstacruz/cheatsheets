---
title: Flatpak
seo_title: Flatpak cheatsheet — install, remotes, permissions
description: "Flatpak installs and runs sandboxed desktop apps from remotes such as Flathub, with commands for updates, runtimes and permissions."
subtitle: Sandboxed desktop apps for Linux
logo: { set: icon-park-outline, name: app-store }
category: Package managers
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Flatpak 1.18.4."
tier: t2
fragments:
  - "flatpak search"
  - "flatpak install"
  - "flathub"
  - "org.gimp.GIMP"
  - "flatpak run"
  - "flatpak list"
  - "flatpak update"
  - "uninstall"
  - "--unused"
  - "flatpak remotes"
  - "remote-add"
  - "--if-not-exists"
  - "flatpak override"
  - "--filesystem="
  - "flatpak info"
  - "flatpak ps"
keywords:
  - flatpak commands
  - flatpak install
  - flatpak update
  - flatpak permissions
intro: |
  Flatpak installs sandboxed desktop apps from remotes such as Flathub, alongside your system's packages.
links:
  - title: Flatpak documentation
    url: https://docs.flatpak.org/en/latest/
  - title: Flathub
    url: https://flathub.org/
---

## Install and run
<!-- {: .-three-column} -->

### Find an app

```bash
flatpak search gimp
```
<!-- {: data-highlight="flatpak search"} -->

Prints matching app IDs, versions, and remotes.

See: [Search](https://docs.flatpak.org/en/latest/using-flatpak.html#search)

### Install an app

```bash
flatpak install flathub org.gimp.GIMP
```
<!-- {: data-highlight="flatpak install"} -->

Installs the app and its runtime from the named remote.

See: [Install applications](https://docs.flatpak.org/en/latest/using-flatpak.html#install-applications)

### Run an app

```bash
flatpak run org.gimp.GIMP
```
<!-- {: data-highlight="flatpak run"} -->

Starts an app by its full ID; arguments after the ID go to the app.

See: [Running applications](https://docs.flatpak.org/en/latest/using-flatpak.html#running-applications)

### Show app info

```bash
flatpak info org.gimp.GIMP
```
<!-- {: data-highlight="flatpak info"} -->

Shows version, origin, runtime, and installed size.

See: [flatpak info](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-info)

### Install a bundle

```bash
flatpak install --bundle app.flatpak
```
<!-- {: data-highlight="--bundle"} -->

Installs a single-file bundle without adding a remote.

See: [flatpak install](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-install)

## Remotes

### Add Flathub

```bash
flatpak remote-add --if-not-exists flathub \
  https://dl.flathub.org/repo/flathub.flatpakrepo
```
<!-- {: data-highlight="remote-add"} -->

Adds the remote without failing when it already exists.

See: [Add a remote](https://docs.flatpak.org/en/latest/using-flatpak.html#add-a-remote)

### List remotes

```bash
flatpak remotes
```
<!-- {: data-highlight="flatpak remotes"} -->

Prints remote names and whether they are user or system wide.

See: [List remotes](https://docs.flatpak.org/en/latest/using-flatpak.html#list-remotes)

### Inspect a remote app

```bash
flatpak remote-info flathub org.gimp.GIMP
```
<!-- {: data-highlight="flatpak remote-info"} -->

Shows an app's metadata from a remote before installing it.

See: [flatpak remote-info](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-remote-info)

### Remove a remote

```bash
flatpak remote-delete flathub
```
<!-- {: data-highlight="flatpak remote-delete"} -->

Installed apps stay usable but stop receiving updates.

See: [Remove a remote](https://docs.flatpak.org/en/latest/using-flatpak.html#remove-a-remote)

## Update and remove
<!-- {: .-three-column} -->

### Update everything

```bash
flatpak update
```
<!-- {: data-highlight="flatpak update"} -->

Updates installed apps and runtimes from their remotes.

See: [Updating](https://docs.flatpak.org/en/latest/using-flatpak.html#updating)

### Update one app

```bash
flatpak update org.gimp.GIMP
```
<!-- {: data-highlight="org.gimp.GIMP"} -->

Pass an app ID to update just that ref.

See: [flatpak update](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-update)

### Uninstall an app

```bash
flatpak uninstall org.gimp.GIMP
```
<!-- {: data-highlight="flatpak uninstall"} -->

Add `--delete-data` to remove the app's saved data too.

See: [Remove an application](https://docs.flatpak.org/en/latest/using-flatpak.html#remove-an-application)

### Remove unused runtimes

```bash
flatpak uninstall --unused
```
<!-- {: data-highlight="--unused"} -->

Frees space by deleting runtimes no installed app needs.

See: [flatpak uninstall](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-uninstall)

## Inspect
<!-- {: .-three-column} -->

### List installed apps

```bash
flatpak list --app
```
<!-- {: data-highlight="--app"} -->

Prints app names, IDs, versions, branches, and installations.

See: [List installed applications](https://docs.flatpak.org/en/latest/using-flatpak.html#list-installed-applications)

### List runtimes

```bash
flatpak list --runtime
```
<!-- {: data-highlight="--runtime"} -->

Lists the shared runtimes behind installed apps.

See: [flatpak list](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-list)

### Running apps

```bash
flatpak ps
```
<!-- {: data-highlight="flatpak ps"} -->

Shows active sandboxes with their instance IDs and PIDs.

See: [flatpak ps](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-ps)

### Stop an app

```bash
flatpak kill org.gimp.GIMP
```
<!-- {: data-highlight="flatpak kill"} -->

Ends a running sandbox by app ID or instance ID.

See: [flatpak kill](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-kill)

## Permissions
<!-- {: .-three-column} -->

### Show an app's permissions

```bash
flatpak info --show-permissions \
  org.gimp.GIMP
```
<!-- {: data-highlight="--show-permissions"} -->

Lists the sandbox's sockets, devices, and filesystem access.

See: [flatpak info](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-info)

### Grant a folder

```bash
flatpak override --user \
  --filesystem=xdg-documents org.gimp.GIMP
```
<!-- {: data-highlight="--filesystem=xdg-documents"} -->

Exposes the Documents folder to one app; `:ro` makes it read-only.

See: [Filesystem access](https://docs.flatpak.org/en/latest/sandbox-permissions.html#filesystem-access)

### Revoke a socket

```bash
flatpak override --user \
  --nosocket=wayland org.gimp.GIMP
```
<!-- {: data-highlight="--nosocket=wayland"} -->

Blocks an app from reaching the Wayland socket.

See: [Standard permissions](https://docs.flatpak.org/en/latest/sandbox-permissions.html#standard-permissions)

### Reset overrides

```bash
flatpak override --user --reset \
  org.gimp.GIMP
```
<!-- {: data-highlight="--reset"} -->

Restores the app's default permissions from its manifest.

See: [flatpak override](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-override)

### Dynamic permissions

```bash
flatpak permission-show org.gimp.GIMP
```
<!-- {: data-highlight="flatpak permission-show"} -->

Lists portal permissions granted at runtime, such as document access.

See: [flatpak permission-show](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-permission-show)

## Flatpak vs system packages

### What differs

Flatpak apps are sandboxed and bundle their runtimes, updating from a remote. System packages share the distro's libraries and update with the OS.

See: [Flatpak basics](https://docs.flatpak.org/en/latest/using-flatpak.html)

### Install scope

```bash
# Install for the current user
flatpak install --user flathub org.gimp.GIMP
```

```bash
# Install for every user
flatpak install --system flathub org.gimp.GIMP
```

`--user` needs no root; `--system` applies to every user.

See: [System versus user](https://docs.flatpak.org/en/latest/using-flatpak.html#system-versus-user)

## Build and bundle
<!-- {: .-three-column} -->

### Build from a manifest

```bash
flatpak-builder build-dir \
  org.example.App.json
```
<!-- {: data-highlight="flatpak-builder"} -->

Builds the app described by a JSON manifest into `build-dir`.

See: [flatpak-builder](https://docs.flatpak.org/en/latest/flatpak-builder.html)

### Export a repository

```bash
flatpak build-export repo build-dir
```
<!-- {: data-highlight="flatpak build-export"} -->

Creates a repository from a finished build directory.

See: [flatpak build-export](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-build-export)

### Make a bundle

```bash
flatpak build-bundle repo app.flatpak \
  org.example.App
```
<!-- {: data-highlight="flatpak build-bundle"} -->

Packages an app from the repository into one installable file.

See: [flatpak build-bundle](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-build-bundle)

## Also see
<!-- {: .-one-column} -->

- [Pacman cheatsheet](./pacman)
- [Snapcraft documentation](https://snapcraft.io/docs)
<!-- {: .-also-see} -->
