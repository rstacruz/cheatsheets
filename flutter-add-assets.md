---
title: How to add assets to a Flutter app
link_title: Add Flutter assets
subtitle: Bundle images and files
layout: snippet
parent: /flutter
category: C-like
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Flutter 3.50.3, Dart 3.14."
description: 'Declare files under `assets:` in pubspec.yaml, then load them with `Image.asset(path)`; run `flutter pub get` after editing.'
links:
  - title: Assets and images
    url: https://docs.flutter.dev/ui/assets/assets-and-images
---

## Adding assets
<!-- {: .-snippets} -->

### Declare in pubspec
<!-- {: .-snippet} -->

```yaml
flutter:
  assets:
    - assets/logo.png
    - assets/icons/
```
<!-- {: data-highlight="assets:"} -->

**Bundles files at build.** List individual files or whole folders, then run `flutter pub get`. See [Assets and images](https://docs.flutter.dev/ui/assets/assets-and-images).

### Load an image
<!-- {: .-snippet} -->

```dart
Image.asset('assets/logo.png')
```
<!-- {: data-highlight="Image.asset("} -->

**Loads by path.** Folder entries still need the whole file path, eg `assets/icons/add.png`. See [Assets and images](https://docs.flutter.dev/ui/assets/assets-and-images).
