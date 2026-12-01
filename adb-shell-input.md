---
title: How to type text and tap with adb shell input
link_title: Type and tap with adb
subtitle: Type, tap, and swipe
description: 'Run `adb shell input text hello%sworld` for spaces, `input tap 500 800` to tap, and `input keyevent 66` to press Enter.'
layout: snippet
parent: /adb
category: CLI
logo: { set: icon-park-outline, name: android }
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Android SDK Platform-Tools 37.0.3 (docs), nixpkgs android-tools 37.0.0p1 (help)."
links:
  - title: Android CLI skill
    url: https://developer.android.com/agents/skills/devtools/android-cli/skill
  - title: adb cheatsheet
    url: /adb
---

## Device input
<!-- {: .-snippets} -->

### Type text with spaces
<!-- {: .-snippet} -->

```sh
adb shell input text 'hello%sworld'
```
<!-- {: data-highlight="%s"} -->

**Uses `%s` for spaces.** A literal space ends the argument, so `input` expects `%s`. See [Android CLI skill](https://developer.android.com/agents/skills/devtools/android-cli/skill).

### Press Enter
<!-- {: .-snippet} -->

```sh
adb shell input keyevent 66
```
<!-- {: data-highlight="keyevent 66"} -->

**Sends Enter.** Key event `66` submits the focused field after typing. See [Android CLI skill](https://developer.android.com/agents/skills/devtools/android-cli/skill).

### Tap a coordinate
<!-- {: .-snippet} -->

```sh
adb shell input tap 500 800
```
<!-- {: data-highlight="input tap"} -->

**Taps a point.** Coordinates are device pixels measured from the top-left corner. See [Android CLI skill](https://developer.android.com/agents/skills/devtools/android-cli/skill).

### Swipe
<!-- {: .-snippet} -->

```sh
adb shell input swipe 500 800 500 200 300
```
<!-- {: data-highlight="input swipe"} -->

**Swipes over time.** The last argument is the duration in milliseconds. See [Android CLI skill](https://developer.android.com/agents/skills/devtools/android-cli/skill).

### Quote for both shells
<!-- {: .-snippet} -->

```sh
adb shell input text "'two words'"
```
<!-- {: data-highlight="'two words'"} -->

**Quotes twice.** The host shell strips the outer quotes so the device shell sees `'two words'`; `%s` is simpler for plain spaces. See [Issue shell commands](https://developer.android.com/tools/adb#shellcommands).
