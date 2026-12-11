---
title: How to hot reload a Flutter app
link_title: Flutter hot reload
subtitle: Reload without losing state
layout: snippet
parent: /flutter
category: C-like
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Flutter 3.50.3, Dart 3.14."
description: 'Press `r` in the `flutter run` terminal to hot reload code changes with state kept, or `R` to hot restart and rebuild state.'
links:
  - title: Hot reload
    url: https://docs.flutter.dev/tools/hot-reload
---

## Hot reloading
<!-- {: .-snippets} -->

### Start the app
<!-- {: .-snippet} -->

```bash
flutter run
```
<!-- {: data-highlight="flutter run"} -->

**Starts debug mode.** Only debug builds can hot reload or hot restart. See [Hot reload](https://docs.flutter.dev/tools/hot-reload).

### Reload in the terminal
<!-- {: .-snippet} -->

```text
r  hot reload (keeps state)
R  hot restart (resets state)
h  show terminal help
q  quit the app
```

**Keeps your place.** Hot reload preserves state for UI tweaks; hot restart suits changes to initial state. See [Hot reload](https://docs.flutter.dev/tools/hot-reload).
