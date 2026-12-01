---
title: How to connect adb over Wi-Fi
link_title: Connect adb over Wi-Fi
subtitle: Pairing, ports, and mDNS
description: "Run `adb pair IP:PORT` with the pairing code, then `adb connect IP:PORT` using the wireless debugging port shown on the device."
layout: snippet
parent: /adb
category: CLI
logo: { set: icon-park-outline, name: android }
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Android SDK Platform-Tools 37.0.3 (docs), nixpkgs android-tools 37.0.0p1 (help)."
links:
  - title: Connect over Wi-Fi
    url: https://developer.android.com/tools/adb#connect-to-a-device-over-wi-fi
  - title: adb cheatsheet
    url: /adb
---

## Wireless debugging
<!-- {: .-snippets} -->

### Pair once
<!-- {: .-snippet} -->

```sh
adb pair 192.168.1.20:37123
```
<!-- {: data-highlight="adb pair"} -->

**Pairs the workstation.** Use the IP, port, and code from Wireless debugging; the pairing is remembered. See [Connect over Wi-Fi](https://developer.android.com/tools/adb#connect-to-a-device-over-wi-fi).

### Connect by port
<!-- {: .-snippet} -->

```sh
adb connect 192.168.1.20:37895
```
<!-- {: data-highlight="adb connect"} -->

**Opens the connection.** This port comes from the wireless debugging dialog, not the pairing dialog. See [Connect over Wi-Fi](https://developer.android.com/tools/adb#connect-to-a-device-over-wi-fi).

### Discover services
<!-- {: .-snippet} -->

```sh
adb mdns services
```
<!-- {: data-highlight="mdns services"} -->

**Lists adb services.** mDNS discovery shows the services available on the local network. See [Resolve wireless issues](https://developer.android.com/tools/adb#wireless-android11-troubleshoot).

### Use USB first on Android 10 or lower
<!-- {: .-snippet} -->

#### Switch the daemon

```sh
adb tcpip 5555
```

#### Connect by IP

```sh
adb connect 192.168.1.20:5555
```

**Starts over USB.** Run `tcpip` with the cable attached, then connect by IP after unplugging. See [Connect wirelessly](https://developer.android.com/tools/adb#wireless).

### Disconnect
<!-- {: .-snippet} -->

```sh
adb disconnect 192.168.1.20:37895
```
<!-- {: data-highlight="adb disconnect"} -->

**Closes one link.** Without an address, `adb disconnect` drops all TCP/IP connections. See [adb manual](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

### Check discovery after reboot
<!-- {: .-snippet} -->

```sh
adb kill-server
ADB_MDNS=1 adb start-server
```
<!-- {: data-highlight="ADB_MDNS=1"} -->

**Enables discovery.** `ADB_MDNS=1` applies when the server starts again. See [Resolve wireless issues](https://developer.android.com/tools/adb#wireless-android11-troubleshoot).
