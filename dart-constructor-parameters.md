---
title: How to write Dart class constructors
link_title: Write Dart constructors
subtitle: Named, required, and factory forms
logo: { src: /assets/logos/dart.svg }
category: C-like
layout: snippet
parent: /dart
description: 'Use `this.field` initializing formals, `required` and defaulted named parameters, initializer lists, and a `factory` constructor.'
last_verified_with: "Dart 3.14.3."
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
links:
  - title: Constructors
    url: https://dart.dev/language/constructors
  - title: Factory constructors
    url: https://dart.dev/language/constructors#factory-constructors
  - title: Dart cheatsheet
    url: ./dart
---

## Constructors
<!-- {: .-snippets} -->

### Named and required parameters
<!-- {: .-snippet} -->

```dart
class User {
  final String id;
  final String name;
  final bool admin;

  User({
    required this.id,
    required this.name,
    this.admin = false,
  });
}

User(id: '1', name: 'Ada');
```

**Requires named fields explicitly.** `this.field` assigns the parameter; `required` forces a value, a default makes it optional. See [Constructors](https://dart.dev/language/constructors).

### Set fields with an initializer list
<!-- {: .-snippet} -->

```dart
class Point {
  final double x;
  final double y;

  Point.origin()
      : x = 0,
        y = 0;
}
```

**Sets fields up front.** The initializer list runs before the body, so `final` fields can be computed there. See [Initializer lists](https://dart.dev/language/constructors#use-an-initializer-list).

### Return custom instances with a factory
<!-- {: .-snippet} -->

```dart
class Circle {
  final double radius;
  const Circle(this.radius);

  factory Circle.fromDiameter(
    double d,
  ) {
    return Circle(d / 2);
  }
}

Circle.fromDiameter(10).radius;
// 5.0
```

**Returns instead of allocating.** A `factory` can compute, cache, or return a subtype instance. See [Factory constructors](https://dart.dev/language/constructors#factory-constructors).
