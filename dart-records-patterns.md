---
title: How to use records and patterns in Dart
link_title: Records and patterns
subtitle: Group and destructure values
logo: { src: /assets/logos/dart.svg }
category: C-like
layout: snippet
parent: /dart
description: 'Bundle values in a record like `(x: 1, y: 2)`, destructure with `(var x, var y)`, and match shapes in a switch expression.'
last_verified_with: "Dart 3.14.3."
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
links:
  - title: Records
    url: https://dart.dev/language/records
  - title: Patterns
    url: https://dart.dev/language/patterns
  - title: Dart cheatsheet
    url: ./dart
---

## Records and patterns
<!-- {: .-snippets} -->

### Build and destructure records
<!-- {: .-snippet} -->

```dart
final point = (3, 4);
final (x, y) = point;

final named = (x: 1, y: 2);
named.x; // 1
named.y; // 2
```

**Groups values anonymously.** Positional fields destructure in order; named fields read like properties. See [Records](https://dart.dev/language/records).

### Match shapes in a switch
<!-- {: .-snippet} -->

```dart
var shape = (3, 4);

var description = switch (shape) {
  (0, 0) => 'origin',
  (var a, 0) => 'on x-axis: $a',
  (_, var b) => 'y is $b',
};
```

**Matches structure, not just values.** Constant fields filter cases; `var` binds; `_` discards. See [Patterns](https://dart.dev/language/patterns).

### Guard with if-case
<!-- {: .-snippet} -->

```dart
final point = (0, 5);

if (point case (0, var y)) {
  print('y is $y'); // binds only on match
}
```

**Binds only on match.** `if-case` destructures when the pattern fits and skips the body otherwise. See [Pattern matching](https://dart.dev/language/patterns#pattern-matching).
