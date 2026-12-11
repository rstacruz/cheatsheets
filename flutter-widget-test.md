---
title: How to write a Flutter widget test
link_title: Flutter widget test
subtitle: Pump, tap, and assert
layout: snippet
parent: /flutter
category: C-like
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Flutter 3.50.3, Dart 3.14."
description: 'Use `testWidgets` with a `WidgetTester` to pump a widget, tap targets with `tester.tap(...)`, and assert with `expect(find.text(...))`.'
links:
  - title: Testing overview
    url: https://docs.flutter.dev/testing/overview
---

## Widget tests
<!-- {: .-snippets} -->

### Pump the app
<!-- {: .-snippet} -->

```dart
testWidgets('shows counter', (tester) async {
  await tester.pumpWidget(const MyApp());

  expect(find.text('0'), findsOneWidget);
});
```
<!-- {: data-highlight="testWidgets("} -->

**Builds the widget.** `pumpWidget` renders it in a test binding with no device needed. See [Testing overview](https://docs.flutter.dev/testing/overview).

### Tap and assert
<!-- {: .-snippet} -->

```dart
await tester.tap(find.byIcon(Icons.add));
await tester.pump();

expect(find.text('1'), findsOneWidget);
```
<!-- {: data-highlight="tester.tap("} -->

**Drives interaction.** Tap dispatches the event, `pump` rebuilds a frame, then finders assert the result. See [Testing overview](https://docs.flutter.dev/testing/overview).
