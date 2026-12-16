---
title: Droidspaces
subtitle: Linux container runtime
description: "Droidspaces commands: check, start, enter, stop, networking, config and JSON status. Copy-paste reference with examples."
logo: { set: icon-park-outline, name: android }
category: Containers
tier: t1
last_verified_with: "Droidspaces 7.4.0."
fragments:
  - "droidspaces"
  - "--name=web"
  - "--rootfs-img="
  - "start"
  - "--json show"
  - "enter"
  - "--net=macvlan"
  - "--port=8080:80"
  - "container.config"
  - "--foreground"
  - "--reset"
  - "info"
  - "--config="
  - "run uptime"
created_at: 2026-12-16
updated: 2026-12-16
last_verified_at: 2026-12-16
keywords:
  - droidspaces check
  - droidspaces start
  - droidspaces enter
  - droidspaces stop
intro: |
  [Droidspaces](https://www.droidspaces.org/) runs Linux containers on Android and Linux. This reference covers `check`, `start`, `enter`, networking, the Android app, config and JSON status.
links:
  - title: Documentation
    url: https://www.droidspaces.org/docs/
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
  - title: GitHub repository
    url: https://github.com/ravindu644/Droidspaces-OSS
---

## Getting started
<!-- {: .-three-column} -->

### Install

```bash
sudo dpkg -i droidspaces_*_amd64.deb
```

One static binary on Linux; Android installs it from the app. See the [Linux installation](https://www.droidspaces.org/docs/installation-linux.html) and [Android installation](https://www.droidspaces.org/docs/installation-android.html) guides.

### Check the host

```bash
sudo droidspaces check
```
<!-- {: data-highlight="droidspaces check"} -->

Every `[MUST HAVE]` probe must pass; `[RECOMMENDED]` and `[OPTIONAL]` misses only disable features. Run as root — without it, probes under-report.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Start a container
<!-- {: .-prime} -->

#### From a directory rootfs

```bash
sudo droidspaces --name=web \
  --rootfs=/srv/ubuntu start
```
<!-- {: data-highlight="--rootfs=/srv/ubuntu"} -->

#### From an ext4 image

```bash
sudo droidspaces --name=web \
  --rootfs-img=/srv/web.img start
```
<!-- {: data-highlight="--rootfs-img=/srv/web.img"} -->

#### Later starts need only the name

```bash
sudo droidspaces --name=web start
```
<!-- {: data-highlight="--name=web start"} -->

The first `start` saves its flags, so later starts need only `--name=web`. Add `--foreground` to watch the boot.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Enter a container

```bash
# root shell
sudo droidspaces --name=web enter
```
<!-- {: data-highlight="enter"} -->

```bash
# login shell as alice
sudo droidspaces --name=web enter alice
```
<!-- {: data-highlight="enter alice"} -->

Uses the container's `su -l USER`; `--name` is optional when exactly one container runs.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Run one command

```bash
# one command
sudo droidspaces --name=web run uptime
```
<!-- {: data-highlight="run uptime"} -->

```bash
# feed a script on stdin
sudo droidspaces --name=web \
  --stdin run sh -s < setup.sh
```
<!-- {: data-highlight="--stdin run"} -->

Everything after `run` belongs to the command.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Stop and restart

```bash
# stop one or several
sudo droidspaces --name=a,b,c stop
```
<!-- {: data-highlight="a,b,c stop"} -->

```bash
# restart a running container
sudo droidspaces --name=web restart
```
<!-- {: data-highlight="web restart"} -->

`stop` asks init to shut down, waits up to 15 seconds, then kills. `restart` re-reads `container.config`, so edits apply.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Show running containers

```bash
# name and PID, as text
sudo droidspaces show
```
<!-- {: data-highlight="show"} -->

```bash
# JSON form
sudo droidspaces --json show
```
<!-- {: data-highlight="--json"} -->

`--json` adds each running container's OS, addresses, uptime, CPU and RAM.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

## Networking

### Choose a network mode
<!-- {: .-full-width} -->

![NAT places the container behind the host with --port forwarding inbound, macvlan puts it on the LAN beside the host with its own address, and gateway routes it through a router container to the internet](/assets/illustrations/droidspaces-networking.svg "Behind the host, on the LAN, or via a router container")
<!-- {: .-figure } -->

| Mode | Behaviour |
| --- | --- |
| **NAT** (`nat`, default) | Outbound access; `--port` forwards inbound |
| **macvlan** | Own address on the host LAN |
| **gateway** | Traffic via a running router container |
| **host** | Shares the host network namespace |
| **none** | No networking |
<!-- {: .-headers} -->

NAT is the only mode that accepts `--port` forwards.

See: [Container settings](https://www.droidspaces.org/docs/features.html)

### NAT networking

```bash
sudo droidspaces --name=web \
  --rootfs-img=/srv/web.img \
  --port=8080:80 start
```
<!-- {: data-highlight="--port=8080:80"} -->

#### Options

| Flag | Description |
| --- | --- |
| `--nat-ip=172.28.0.10` | Fixed address in `172.28.0.0/16` |
| `--upstream=wlan0` | NAT egress interfaces (comma-separated) |
| `-d, --dns=1.1.1.1` | Resolvers (comma-separated) |
| `-I, --disable-ipv6` | Turn off IPv6 inside |

Host port 8080 reaches container port 80 (TCP default); append `/udp`, and repeat `--port` for more.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Macvlan networking

```bash
sudo droidspaces --name=ubuntu \
  --rootfs=/srv/ubuntu --net=macvlan \
  --macvlan-parent=eth0 start
```
<!-- {: data-highlight="--net=macvlan"} -->

Its own LAN address. `--macvlan-mode`: `bridge` (default) shares, `private` blocks siblings, `vepa` needs hairpin switching, `passthru` dedicates the NIC.

See: [Container settings](https://www.droidspaces.org/docs/features.html)

### Gateway networking

```bash
# router container first
sudo droidspaces --name=openwrt \
  --rootfs=/srv/openwrt --net=nat start
```

```bash
# client behind it
sudo droidspaces --name=kali \
  --rootfs=/srv/kali --net=gateway \
  --gateway=openwrt start
```
<!-- {: data-highlight="--net=gateway"} -->

The gateway must already run; it routes the client's segment (`--gateway-net`, default `lan`).

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

## Configuration

### The config file

```ini
name=web
hostname=web
rootfs_path=/var/lib/Droidspaces/Containers/web/rootfs.img
net_mode=nat
port_forwards=80:80/tcp,443:443/tcp
bind_mounts=/srv/www:/var/www:ro
memory_limit=1073741824
allow_sandboxing=1
```

1. The file named by `--config`
2. `container.config` beside the rootfs, when `--rootfs` is given
3. `<workspace>/Containers/<name>/container.config` — `/var/lib/Droidspaces` on Linux, `/data/local/Droidspaces` on Android

Booleans are `0`/`1`. `start` saves to the file it used, and always to the workspace copy.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Bind mounts

```bash
sudo droidspaces --name=web --bind-mount=/srv/www:/var/www:ro \
  start
```
<!-- {: data-highlight="--bind-mount=/srv/www:/var/www:ro"} -->

`--bind` (`-B`) is repeatable or comma-separated; append `:ro` for read-only.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Env file

```bash
# re-read on start, enter and run
sudo droidspaces --name=web --env=/srv/web.env start
```
<!-- {: data-highlight="--env=/srv/web.env"} -->

`--env` takes a `KEY=value` file, re-read on each start, `enter` and `run`.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Resource limits

```bash
sudo droidspaces --name=web \
  --memory=1G --cpus=2 \
  --cpuset-cpus=0-3 --pids-limit=512 start
```
<!-- {: data-highlight="--memory=1G; --cpus=2; --cpuset-cpus=0-3; --pids-limit=512"} -->

`--memory` takes `K`/`M`/`G`/`T` (minimum `4M`); `--cpuset-cpus` pins cores, `--pids-limit` caps processes.

See: [Container settings](https://www.droidspaces.org/docs/features.html)

### Privileges and runtime flags

| Flag | Effect |
| --- | --- |
| `--privileged=full` | Drops masks, caps or seccomp |
| `-P, --selinux-permissive` | Host SELinux permissive, restored on stop |
| `--allow-sandboxing` | Allows (unprivileged) user namespaces |
| `-V, --volatile` | Rootfs changes discarded on stop |
| `--force-cgroupv1` | cgroup v1 even where v2 exists |
| `-H, --hw-access` | Real host `/dev` (GPU, USB, blocks) |
| `--gpu` | Mirrors GPU nodes only; private `/dev` kept |

`--privileged` also takes `nomask`, `nocaps`, `noseccomp` and `shared`, comma-separated.

See: [Container settings](https://www.droidspaces.org/docs/features.html)

### Reset the saved config

```bash
sudo droidspaces --name=web --reset start
```
<!-- {: data-highlight="--reset"} -->

Returns the config to defaults, keeping name and rootfs; flags on the same `start` then apply.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

## Status and JSON

### Inspect one container

```bash
# settings and live state
sudo droidspaces --name=web info
```
<!-- {: data-highlight="info"} -->

```bash
# init PID as the host sees it
sudo droidspaces --name=web pid
```
<!-- {: data-highlight="pid"} -->

Both need a running container; `--name` is optional when exactly one runs.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Read status as JSON

```bash
# one container
sudo droidspaces --name=web --json info
```
<!-- {: data-highlight="--json info"} -->

```bash
# kernel probes
sudo droidspaces --json check
```
<!-- {: data-highlight="--json check"} -->

One flat object, strings and integers only; a `0` limit means none. `check` always exits `0` — read `requirements_met`.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Daemon and direct mode

```bash
# background daemon
sudo droidspaces daemon
```
<!-- {: data-highlight="droidspaces daemon"} -->

```bash
# which mode answers now
droidspaces mode
```
<!-- {: data-highlight="droidspaces mode"} -->

With a daemon, root and `droidspaces` group members need no `sudo`. Set `DS_NO_PROXY=1` to bypass it.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Recover lost records

```bash
sudo droidspaces scan
```
<!-- {: data-highlight="scan"} -->

Re-registers containers whose host records were lost, from each monitor process, and clears stale PID files.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

## Android setup

### Install on Android

GrapheneOS and SuSFS are unsupported, and most stock kernels lack namespaces — see [kernel configuration](https://www.droidspaces.org/docs/kernel-configuration.html).

1. Root the phone (KernelSU recommended; Magisk and APatch work).
2. Install the APK and allow root for Droidspaces.
3. Tap **Get Started**, then **Check Root Access** — the app installs the backend.
4. Reboot when asked; SELinux rules apply and the daemon starts.

See: [Android installation](https://www.droidspaces.org/docs/installation-android.html)

### Install a container in the app

- **Repository** pick a distribution for your architecture, tap **Download**, then **Install**
- **Install from file** a `.tar.xz` or `.tar.gz` rootfs already on the phone
<!-- {: .-term-tiles} -->

Downloads land in Downloads (Retry on failure); **Manage Repositories** adds the [Linux Containers mirror](https://raw.githubusercontent.com/Droidspaces/linuxcontainers-mirror/refs/heads/main/rootfs.json). Defaults: NAT, sparse image.

See: [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html)

### Use the CLI on Android

```bash
# app-installed binary
/data/local/Droidspaces/bin/droidspaces check
```
<!-- {: data-highlight="/data/local/Droidspaces/bin/droidspaces"} -->

Enable **Integrate Droidspaces to the system path** to link it into `/system/bin` after a reboot. The workspace is `/data/local/Droidspaces`.

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

## Android app

### Home and Containers tabs
<!-- {: .-full-width} -->

![Home shows the backend status and device details, while Containers lists each container with Start, Stop and Restart buttons](/assets/illustrations/droidspaces-app-home-containers.svg "Home at a glance, Containers to run them")
<!-- {: .-figure } -->

- **Home** status card (**Backend: Installed** with a **DAEMON**/**DIRECT** pill; **Update available** or **Action required** tap through to install), container counts, Kernel/SELinux/Android/Architecture rows; pull to refresh
- **Containers** one card per container (state, PID, hostname, mode, size, limits, options on); Start/Stop/Restart open a live log, **View logs** reopens the last one; tap a running card for details, press-and-hold (or tap a stopped card) for the menu
<!-- {: .-term-tiles} -->

Backend updates keep containers running. **Backend: Action required** means the backend or boot module is missing — tap to install.

See: [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html)

### Container menu

- **Edit Container Configuration** same form as at install time; changes apply at the next start
- **Migrate to a sparse image** converts a directory container to an ext4 image file
- **Resize the sparse image** raises the image size ceiling; replaces Migrate on image containers
- **Export container as tarball** packs rootfs and settings for another phone; leave env vars off shared archives (secrets)
- **Uninstall Container** deletes the container and all its data; type the name to confirm
<!-- {: .-term-tiles} -->

Migrate, Resize, Export and Uninstall stop a running container first.

See: [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html)

### Panel and details

![Panel shows live stats for running containers, with details below: users with Copy login, Terminal, and the init system with Manage](/assets/illustrations/droidspaces-app-panel.svg "Panel stats, details one tap away")
<!-- {: .-figure } -->

- **Panel** live stats per running container: distribution, uptime, IP, CPU and RAM (against limits when set)
- **Terminal** opens a shell, reading **Restore** when sessions are already open; **Anland**/**Termux:X11** appear only for containers booted with that display
- **Details** adds Container Info, Disk Usage (image containers), Available Users, display **Launch**, and the init system (systemd/OpenWrt/OpenRC/runit) with **Manage**

**Copy login** is the bridge to Termux: paste the `enter` command in a root shell.

See: [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html)

### Manage services

![The service list filters by state; each unit shows Start or Stop, Enable or Disable, and Unmask when masked](/assets/illustrations/droidspaces-app-services.svg "Services per init system, filterable by state")
<!-- {: .-figure } -->

- **Filters** Running, Enabled, Disabled, Abnormal, Static, Masked, All (systemd; swipe between them, searchable)
- **Start / Stop** acts now; a masked systemd unit shows **Unmask** instead
- **Enable / Disable** sets boot behaviour; static systemd units have no Enable button
- **Restart service** in the unit menu while it runs
- **Mask service** (systemd) blocks starting entirely until unmasked
- **Inspect unit** (systemd) properties, dependencies and `systemctl status` output
- **View logs** (systemd) journal, with a line-count choice
- **Edit override** (systemd) writes a drop-in from the phone; restart the unit to apply
<!-- {: .-term-tiles} -->

Menus by init: OpenRC adds Restart; OpenWrt adds Reload; runit toggles run-at-boot via its `down` file.

See: [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html)

### Terminal in the app

- **Tabs** labelled `user@hostname`; a new tab asks which user, unless root is the only one
- **Sessions survive** in a foreground service — leaving, app-switching, screen-off; **EXIT** ends every session
- **Wake lock** tap toggles `Wake lock: OFF`→`ON` to keep the CPU running screen-off
- **Pinch** zooms the session text; **tap** opens the keyboard (cursor only when Open Keyboard On Tap is off)
<!-- {: .-term-tiles} -->

Settings → Terminal: font family/size, terminal-only dark mode, confirm-before-close, keyboard-on-tap, left keyboard button.

See: [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html)

### Settings

- **Daemon Mode** on by default, outside the root shell (past Magisk/APatch seccomp); leave on — changes need a reboot
- **Reinstall Backend** rewrites binaries and boot module; containers and settings stay
- **Integrate Droidspaces to the system path** `droidspaces` on every root shell's PATH after reboot; OverlayFS systems warn of boot loops
- **Auto Boot Priority** drag-order for Run-at-Boot containers; gateway above its clients
- **Requirements** kernel-option list with **Copy**, and **Check Requirements** to run every probe
- **Appearance** language, follow-system/dark/AMOLED themes, Android 12+ palette or a picked accent
- **Updates** check-on-open (off until enabled); results show on Home
- **Debugging** bug report bundles logs and device info into one file
- **Experimental** 64-bit backend toggle, only on 32-bit OS over a 64-bit kernel
- **About** version, developer, source/Telegram links, contributors
<!-- {: .-term-tiles} -->

Uninstalling the app leaves `/data/local/Droidspaces` and the daemon running.

See: [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html)

### Where data lives and first fixes

- `/data/local/Droidspaces/bin/` — the binaries
- `Containers/<name>/` — each `container.config` and rootfs/image
- `Logs/<name>/log` — last operation log; `Logs/droidspacesd.log` — daemon log

First fix for most app trouble: **Settings → Reinstall Backend** — safe, containers stay. Then read the container log.

See: [Troubleshooting](https://www.droidspaces.org/docs/troubleshooting.html)

## Reference

### All commands
<!-- {: .-full-width} -->

| Command | What it does |
| --- | --- |
| `start` | Boots a container; first start saves flags |
| `stop` | Shuts one or more containers down |
| `restart` | Stops and starts a running container |
| --- | --- |
| `enter` | Shell inside a running container |
| `run` | One command inside a running container |
| --- | --- |
| `show` | Lists running containers |
| `info` | Settings and live state of one container |
| `pid` | PID of the container's init |
| --- | --- |
| `scan` | Re-registers containers with lost records |
| `check` | Probes the kernel; root for full results |
| `daemon` | Starts the background daemon |
| `mode` | Prints `daemon` or `direct` |
| `help` | Flag summary on one screen |
| `version` | Prints the version |
<!-- {: .-headers} -->

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

### Exit codes

| Code | Meaning |
| --- | --- |
| `0` | Success; `check` always exits `0` |
| `1` | Bad flag value, no root, unknown name |
| `2` | Mistyped command line |
| `255` | Start/stop/restart failed, or container not running |

`run` and `enter` exit with the command's own status (`127` not found, `126` cannot run).

See: [Command line reference](https://www.droidspaces.org/docs/linux-cli.html)

## Also see

- [Docker CLI cheatsheet](./docker)
- [Linux cheatsheet](./linux)
- [Apply NixOS changes](./nixos-rebuild-switch)
