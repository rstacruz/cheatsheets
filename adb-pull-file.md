---
title: How to copy files from an Android device
link_title: Copy files from Android
subtitle: Copy files to the host
description: "Run `adb pull /sdcard/photo.jpg ./` to copy a file; `adb pull -a /sdcard/DCIM ./photos` keeps timestamps and modes."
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

## Pulling files
<!-- {: .-snippets} -->

### Copy one file
<!-- {: .-snippet} -->

```sh
adb pull /sdcard/photo.jpg ./
```
<!-- {: data-highlight="adb pull"} -->

**Copies to the host.** The last argument is the local destination directory. See [Copy files](https://developer.android.com/tools/adb#copyfiles).

### Copy a directory
<!-- {: .-snippet} -->

```sh
adb pull /sdcard/DCIM ./photos
```
<!-- {: data-highlight="/sdcard/DCIM"} -->

**Recurses into folders.** The directory and its subdirectories are copied to the host. See [Copy files](https://developer.android.com/tools/adb#copyfiles).

### Keep timestamps
<!-- {: .-snippet} -->

```sh
adb pull -a /sdcard/DCIM ./photos
```
<!-- {: data-highlight="-a"} -->

**Preserves metadata.** `-a` keeps file timestamps and modes on the host. See [adb manual](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

### Pull an APK
<!-- {: .-snippet} -->

```sh
pkg=com.example
apk=$(adb shell pm path "$pkg" \
  | head -n1 | cut -d: -f2)
adb pull "$apk" app.apk
```
<!-- {: data-highlight="pm path"} -->

**Locates the APK.** `pm path` prints one `package:` line per APK; the first line covers single-APK apps. See [Package manager](https://developer.android.com/tools/adb#pm).

### Handle permission errors
<!-- {: .-snippet} -->

```sh
adb shell ls /sdcard/Android/data/com.example
```
<!-- {: data-highlight="Android/data"} -->

**App data is restricted.** Copy reachable files to `/sdcard/Download` first, or use `run-as` for a debuggable app. See [App storage](https://developer.android.com/training/data-storage/app-specific).

### Expand a wildcard on device
<!-- {: .-snippet} -->

```sh
adb shell 'cat /sdcard/*.log' > logs.txt
```
<!-- {: data-highlight="/sdcard/*.log"} -->

**Expands on device.** The device shell resolves `*` before the bytes stream to the host. See [Issue shell commands](https://developer.android.com/tools/adb#shellcommands).
