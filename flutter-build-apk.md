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
description: 'Run `flutter build apk` for a release APK, debug-signed until you set up signing, or `flutter build appbundle` for the Play Store.'
links:
  - title: Build and release an Android app
    url: https://docs.flutter.dev/deployment/android
---

## Building an APK
<!-- {: .-snippets} -->

### Build an APK
<!-- {: .-snippet} -->

```bash
flutter build apk
# build/app/outputs/flutter-apk/app-release.apk
```
<!-- {: data-highlight="flutter build apk"} -->

**Builds a release APK.** It is debug-signed until you configure a keystore; add `--debug` for a debug build. See [Android deployment](https://docs.flutter.dev/deployment/android).

### Build an app bundle
<!-- {: .-snippet} -->

```bash
flutter build appbundle
# build/app/outputs/bundle/release/app.aab
```
<!-- {: data-highlight="flutter build appbundle"} -->

**Builds the Play format.** Upload the `.aab` to Google Play instead of a signed APK. See [Android deployment](https://docs.flutter.dev/deployment/android).
