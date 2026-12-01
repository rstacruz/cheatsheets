---
title: How to wait for an Android device
link_title: Wait for an Android device
subtitle: Wait for boot completion
description: 'Run `adb wait-for-device` to block until adbd starts; it returns before boot finishes, so poll `sys.boot_completed` for a usable device.'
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

## Waiting
<!-- {: .-snippets} -->

### Wait for a connection
<!-- {: .-snippet} -->

```sh
adb wait-for-device
```
<!-- {: data-highlight="adb wait-for-device"} -->

**Waits for adbd.** The command returns when the daemon connects, which can be before Android finishes booting; `adb wait-for-usb-device` limits the wait to USB. See [adb manual](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

### Check boot completion
<!-- {: .-snippet} -->

```sh
adb shell getprop sys.boot_completed
```
<!-- {: data-highlight="sys.boot_completed"} -->

**Checks boot state.** Poll this property until it prints `1`; the plain wait only waits for the daemon. See [adb manual](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

### Wait with a timeout
<!-- {: .-snippet} -->

```sh
timeout 30 adb wait-for-device
```
<!-- {: data-highlight="timeout 30"} -->

**Caps the wait.** The command exits nonzero if no device appears in 30 seconds; on macOS, install coreutils and run `gtimeout 30 adb wait-for-device` instead. See [adb manual](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

### Wait for a serial
<!-- {: .-snippet} -->

```sh
adb -s emulator-5554 wait-for-device
```
<!-- {: data-highlight="-s emulator-5554"} -->

**Targets one device.** `-s` overrides `$ANDROID_SERIAL` for this wait, which matters when several devices are attached. See [adb documentation](https://developer.android.com/tools/adb#devicestatus).

### Diagnose a stuck wait
<!-- {: .-snippet} -->

#### Command

```sh
adb devices
```

#### Output

```text
List of devices attached
```

**Shows no devices.** An empty list is why `wait-for-device` keeps blocking. See [Query for devices](https://developer.android.com/tools/adb#devicestatus).
