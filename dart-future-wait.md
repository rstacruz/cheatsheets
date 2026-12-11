---
title: How to run futures in parallel in Dart
link_title: Run futures in parallel
subtitle: Wait on independent async work
logo: { src: /assets/logos/dart.svg }
category: C-like
layout: snippet
parent: /dart
description: 'Start futures first, then `await Future.wait([...])` to run them in parallel and collect results in input order.'
last_verified_with: "Dart 3.14.3."
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
links:
  - title: Future.wait
    url: https://api.dart.dev/stable/dart-async/Future/wait.html
  - title: Asynchronous programming
    url: https://dart.dev/language/async
  - title: Dart cheatsheet
    url: ./dart
---

## Parallel futures
<!-- {: .-snippets} -->

### Start them, then wait
<!-- {: .-snippet} -->

```dart
Future<int> fetch(int id) async {
  await Future<void>.delayed(
    Duration(milliseconds: 1),
  );
  return id * 10;
}

final results = await Future.wait([
  fetch(1),
  fetch(2),
  fetch(3),
]);
// [10, 20, 30]
```

**Runs them concurrently.** Calling `fetch` starts each future; `Future.wait` awaits all and preserves input order. See [Future.wait](https://api.dart.dev/stable/dart-async/Future/wait.html).

### Fail at the first error
<!-- {: .-snippet} -->

```dart
try {
  await Future.wait(
    [fetch(1), fetch(2)],
    eagerError: true,
  );
} catch (e) {
  print('failed: $e');
}
```

**Fails fast optionally.** Default waits for every future before erroring; `eagerError: true` completes at the first failure. See [Future.wait](https://api.dart.dev/stable/dart-async/Future/wait.html).

### Avoid the sequential await loop
<!-- {: .-snippet} -->

```dart
for (final id in [1, 2, 3]) {
  final value = await fetch(id);
  print(value);
}
```

**Waits one by one.** Awaiting inside the loop serializes work; start all futures first when order of completion does not matter. See [Asynchronous programming](https://dart.dev/language/async).
