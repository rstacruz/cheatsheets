---
title: How to create a stream in Dart
link_title: Create a stream in Dart
subtitle: Controllers, listeners, generators
logo: { src: /assets/logos/dart.svg }
category: C-like
layout: snippet
parent: /dart
description: 'Create a `StreamController`, push with `add()`, and `listen()` for events; or use `async*` with `yield` for a generated stream.'
last_verified_with: "Dart 3.14.3."
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
links:
  - title: StreamController
    url: https://api.dart.dev/stable/dart-async/StreamController-class.html
  - title: Streams
    url: https://dart.dev/language/async#handling-streams
  - title: Dart cheatsheet
    url: ./dart
---

## Creating streams
<!-- {: .-snippets} -->

### Push values with a controller
<!-- {: .-snippet} -->

```dart
import 'dart:async';

final controller =
    StreamController<int>();

controller.stream.listen(print);

controller.add(1);
controller.add(2);
await controller.close();
```

**Pushes events manually.** Listen first: `close()` never completes with no listener on a single-subscription stream. See [StreamController](https://api.dart.dev/stable/dart-async/StreamController-class.html).

### Listen and cancel
<!-- {: .-snippet} -->

```dart
import 'dart:async';

final controller =
    StreamController<int>();

final sub = controller.stream.listen(
  (value) => print(value),
  onDone: () => print('done'),
);

await controller.close();
await sub.cancel();
```

**Subscribes to events.** `listen` handles data, errors, and completion; cancel the subscription to stop delivery. See [Stream.listen](https://api.dart.dev/stable/dart-async/Stream/listen.html).

### Generate with async-star
<!-- {: .-snippet} -->

```dart
Stream<int> countDown(int from)
    async* {
  for (var i = from; i >= 1; i--) {
    yield i;
  }
}

await for (final n in countDown(3)) {
  print(n); // 3, 2, 1
}
```

**Generates values lazily.** `async*` plus `yield` builds a stream from a loop; `await for` consumes it in order. See [Streams](https://dart.dev/language/async#handling-streams).
