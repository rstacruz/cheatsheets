---
title: How to filter logcat by tag, app, or error
link_title: Filter logcat output
subtitle: Tags, apps, and priorities
description: "Run `adb logcat -s MyTag` for one tag, or `adb logcat '*:E'` for errors only; use `*:S` to silence everything else."
layout: snippet
parent: /adb
category: CLI
logo: { set: icon-park-outline, name: android }
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Android SDK Platform-Tools 37.0.3 (docs), nixpkgs android-tools 37.0.0p1 (help)."
links:
  - title: Logcat command line
    url: https://developer.android.com/tools/logcat
  - title: adb cheatsheet
    url: /adb
---

## Filtering logs
<!-- {: .-snippets} -->

### Filter one tag
<!-- {: .-snippet} -->

```sh
adb logcat -s MyTag
```
<!-- {: data-highlight="-s MyTag"} -->

**Shows one tag.** `-s` silences other tags; adding `MyTag:D` raises the threshold and hides verbose lines. See [Filter log output](https://developer.android.com/tools/logcat#filteringOutput).

### Allowlist tags
<!-- {: .-snippet} -->

```sh
adb logcat 'MyTag:D *:S'
```
<!-- {: data-highlight="*:S"} -->

**Uses an allowlist.** `*:S` silences all other tags, and the quotes keep the host shell from expanding `*`. See [Filter log output](https://developer.android.com/tools/logcat#filteringOutput).

### Filter by app
<!-- {: .-snippet} -->

```sh
pkg=com.example
adb logcat --pid="$(adb shell pidof "$pkg" \
  | head -n1)"
```
<!-- {: data-highlight="--pid"} -->

**Follows one process.** `pidof` resolves the package to a PID for `--pid`; multi-process apps need one PID chosen. See [logcat source](https://android.googlesource.com/platform/system/logging/+/refs/heads/main/logcat/logcat.cpp).

### Errors only
<!-- {: .-snippet} -->

```sh
adb logcat '*:E'
```
<!-- {: data-highlight="*:E"} -->

**Shows error and fatal logs.** Priorities run `V D I W E F S`, and a filter keeps that level and above. See [Filter log output](https://developer.android.com/tools/logcat#filteringOutput).

### Save and clear
<!-- {: .-snippet} -->

#### Dump to a file

```sh
adb logcat -d > log.txt
```
<!-- {: data-highlight="-d"} -->

#### Clear the buffers

```sh
adb logcat -c
```
<!-- {: data-highlight="-c"} -->

**Captures then resets.** `-d` dumps the buffers and exits; `-c` clears them. See [Logcat command line](https://developer.android.com/tools/logcat).

### Match message text
<!-- {: .-snippet} -->

```sh
adb logcat -e 'Exception' -m 20
```
<!-- {: data-highlight="-e"} -->

**Matches message text.** `-e` takes a regular expression and `-m` limits the lines printed. See [logcat source](https://android.googlesource.com/platform/system/logging/+/refs/heads/main/logcat/logcat.cpp).
