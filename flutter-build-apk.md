---
title: How to build a release APK in Flutter
link_title: Build a Flutter APK
subtitle: Debug and release builds
layout: snippet
parent: /flutter
category: C-like
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Flutter 3.50.3, Dart 3.14."
description: 'Run `flutter build apk` for a debug-signed APK, `flutter build apk --release` to release, or `flutter build appbundle` for the Play Store.'
links:
  - title: Build and release an Android app
    url: https://docs.flutter.dev/deployment/android
---

## Building an APK
<!-- {: .-snippets} -->

### Build a debug APK
<!-- {: .-snippet} -->

```bash
flutter build apk
```
<!-- {: data-highlight="flutter build apk"} -->

**Builds for testing.** The default APK is debug-signed, for installing on devices during development. See [Android deployment](https://docs.flutter.dev/deployment/android).

### Build a release APK
<!-- {: .-snippet} -->

```bash
flutter build apk --release
flutter build appbundle
```
<!-- {: data-highlight="flutter build apk --release"} -->

**Builds for shipping.** Release uses your signing config; the appbundle is the Play Store format. See [Android deployment](https://docs.flutter.dev/deployment/android).
