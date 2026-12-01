---
title: How to fix adb not detecting a device
link_title: Fix adb device detection
subtitle: Unauthorized and offline devices
description: 'Run `adb devices -l` to read the device state; `unauthorized` needs the RSA prompt, while `offline` responds to `adb reconnect offline`.'
layout: snippet
parent: /adb
category: CLI
logo: { set: icon-park-outline, name: android }
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Android SDK Platform-Tools 37.0.3 (docs), nixpkgs android-tools 37.0.0p1 (help)."
links:
  - title: adb documentation
    url: https://developer.android.com/tools/adb
  - title: adb cheatsheet
    url: /adb
---

## Troubleshooting
<!-- {: .-snippets} -->

### Read the device state
<!-- {: .-snippet} -->

```sh
adb devices -l
```
<!-- {: data-highlight="devices -l"} -->

**Shows the state.** Look for `device`, `unauthorized`, `offline`, or an empty list; `-l` adds model and product details. See [Query for devices](https://developer.android.com/tools/adb#devicestatus).

### Accept the RSA prompt
<!-- {: .-snippet} -->

```sh
adb devices
```

**Accept the prompt.** Unlock the device and approve the debugging dialog, then check the list again. See [Enable adb debugging](https://developer.android.com/tools/adb#Enabling).

### Reset an offline device
<!-- {: .-snippet} -->

```sh
adb reconnect offline
```
<!-- {: data-highlight="reconnect offline"} -->

**Resets stale links.** This kicks offline and unauthorized connections so the next scan reconnects them. See [adb manual](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

### Restart the server
<!-- {: .-snippet} -->

```sh
adb kill-server
```
<!-- {: data-highlight="kill-server"} -->

**Drops the server.** The next adb command starts it again, which clears a stuck connection. See [Stop the adb server](https://developer.android.com/tools/adb#stopping).

### Restrict to USB
<!-- {: .-snippet} -->

```sh
adb -d get-state
```
<!-- {: data-highlight="-d"} -->

**Targets USB only.** `-d` selects the sole USB device and reports its state; check the cable and USB debugging first. See [Enable adb debugging](https://developer.android.com/tools/adb#Enabling).

### Pair before wireless
<!-- {: .-snippet} -->

```sh
adb pair 192.168.1.20:37123
```
<!-- {: data-highlight="adb pair"} -->

**Pairs the workstation.** Android 11 and higher need the pairing port and code before wireless debugging works. See [Connect over Wi-Fi](https://developer.android.com/tools/adb#connect-to-a-device-over-wi-fi).
