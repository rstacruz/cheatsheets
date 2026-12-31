---
title: How to navigate to another page in Flutter
link_title: Go to another Flutter page
subtitle: Push and pop routes
layout: snippet
parent: /flutter
category: C-like
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Flutter 3.50.3, Dart 3.14."
description: 'Push a page with `Navigator.push(context, MaterialPageRoute(builder: (context) => DetailsPage()))`, and pop it with `Navigator.pop(context)`.'
links:
  - title: Navigation basics
    url: https://docs.flutter.dev/cookbook/navigation/navigation-basics
---

## Navigating between pages
<!-- {: .-snippets} -->

### Push a new page
<!-- {: .-snippet} -->

```dart
ElevatedButton(
  onPressed: () {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) =>
            const DetailsPage(),
      ),
    );
  },
  child: const Text('Open details'),
)
```
<!-- {: data-highlight="Navigator.push("} -->

**Pushes a route.** The new page covers the current one and joins the navigation stack. See [Navigation basics](https://docs.flutter.dev/cookbook/navigation/navigation-basics).

### Pass data to a page
<!-- {: .-snippet} -->

```dart
Navigator.push(
  context,
  MaterialPageRoute(
    builder: (context) =>
        DetailsPage(id: item.id),
  ),
)
```
<!-- {: data-highlight="DetailsPage(id:"} -->

**Hands data over.** Constructor arguments carry values into the pushed widget. See [Pass arguments](https://docs.flutter.dev/cookbook/navigation/passing-data).

### Pop back
<!-- {: .-snippet} -->

```dart
Navigator.pop(context)
```
<!-- {: data-highlight="Navigator.pop("} -->

**Pops the route.** Removes the top page and returns to the previous one. See [Navigation basics](https://docs.flutter.dev/cookbook/navigation/navigation-basics).
