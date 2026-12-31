---
title: How to map a Dart list with its index
link_title: Map a list with index
subtitle: Indexed iteration and conversion
logo: { src: /assets/logos/dart.svg }
category: C-like
layout: snippet
parent: /dart
description: 'Use `nums.indexed` to map with indexes, `asMap()` to convert a list to an index-keyed map, or `Map.fromIterable` for custom keys.'
last_verified_with: "Dart 3.14.3."
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
links:
  - title: Iterable.indexed
    url: https://api.dart.dev/stable/dart-collection/IterableExtensions/indexed.html
  - title: Collections
    url: https://dart.dev/language/collections
  - title: Dart cheatsheet
    url: ./dart
---

## Mapping with indexes
<!-- {: .-snippets} -->

### Iterate with indexed
<!-- {: .-snippet} -->

```dart
final nums = [10, 20, 30];

final labeled = [
  for (final (i, n) in nums.indexed)
    '$i: $n',
];
// ['0: 10', '1: 20', '2: 30']
```

**Pairs index and value.** `indexed` yields `(index, value)` records; destructure them in loops and comprehensions. See [Iterable.indexed](https://api.dart.dev/stable/dart-collection/IterableExtensions/indexed.html).

### Map with the index
<!-- {: .-snippet} -->

```dart
final withIndex = nums.indexed
    .map((e) => '${e.$1}=${e.$2}')
    .toList();
// ['0=10', '1=20', '2=30']
```

**Access fields by position.** Record fields are `$1` (index) and `$2` (value) when unnamed. See [Iterable.indexed](https://api.dart.dev/stable/dart-collection/IterableExtensions/indexed.html).

### Convert a list to a map
<!-- {: .-snippet} -->

```dart
final byIndex = nums.asMap();
// {0: 10, 1: 20, 2: 30}

final byName = Map.fromIterable(
  ['pen', 'pad'],
  key: (s) => s,
  value: (s) => (s as String).length,
);
```

**Keys the entries yourself.** `asMap()` keys by position; `Map.fromIterable` derives keys and values from each element. See [Map.fromIterable](https://api.dart.dev/stable/dart-core/Map/Map.fromIterable.html).
