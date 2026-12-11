---
title: How to handle null safety in Dart
link_title: Handle null in Dart
subtitle: Safe access and defaults
logo: { src: /assets/logos/dart.svg }
category: C-like
layout: snippet
parent: /dart
description: 'Use `?.` for safe access, `??` for defaults, and `??=` to assign only when null; add `?` to a type to allow null.'
last_verified_with: "Dart 3.14.3."
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
links:
  - title: Null safety
    url: https://dart.dev/language/null-safety
  - title: Dart cheatsheet
    url: ./dart
---

## Null safety operators
<!-- {: .-snippets} -->

### Access nullable values safely
<!-- {: .-snippet} -->

```dart
String? name = null;

name?.length;        // null
name?.toUpperCase(); // null
```

**Short-circuits on null.** `?.` returns `null` instead of throwing, so chains like `user?.profile?.name` stop at the first null. See [Null safety](https://dart.dev/language/null-safety).

### Fall back with defaults
<!-- {: .-snippet} -->

```dart
String? name = null;
String label = name ?? 'anonymous';
// 'anonymous'

String? greeting;
greeting ??= 'hi'; // assigns only when null
```

**Provides a fallback.** `??` picks the right side when the left is null; `??=` mutates only a null variable. See [Null-aware operators](https://dart.dev/language/operators#null-aware-operators).

### Assert or promote, don't guess
<!-- {: .-snippet} -->

```dart
String? name = 'Ada';

name!.length; // 3, throws if null

int len(String? s) {
  if (s != null) return s.length;
  return 0;
}
```

**Asserts only when sure.** `!` throws on null; a null check promotes the type so no assertion is needed. See [Type promotion](https://dart.dev/language/type-system#type-promotion).
