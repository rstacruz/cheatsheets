---
title: Flutter
subtitle: Cross-platform UI toolkit
logo: { src: /assets/logos/flutter.svg }
category: C-like
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
last_verified_with: "Flutter 3.50.3, Dart 3.14."
tier: t2
fragments:
  - "flutter create"
  - "flutter run"
  - "runApp("
  - "StatelessWidget"
  - "StatefulWidget"
  - "setState("
  - "Scaffold("
  - "MaterialApp("
  - "Navigator.push"
  - "ThemeData("
  - "Image.asset("
  - "flutter test"
  - "WidgetTester"
  - "pubspec.yaml"
  - "hot reload"
keywords:
  - widget
  - StatefulWidget
  - setState
  - Navigator
  - pubspec.yaml
  - hot reload
intro: |
  [Flutter](https://docs.flutter.dev/) is Google's UI toolkit for building apps for mobile, web, and desktop from one Dart codebase.
links:
  - title: Flutter documentation
    url: https://docs.flutter.dev/
  - title: Install Flutter
    url: https://docs.flutter.dev/get-started/install
  - title: Flutter CLI reference
    url: https://docs.flutter.dev/reference/flutter-cli
---

## Getting started

### Install

```bash
flutter doctor
```

Install the SDK for your platform, then run `flutter doctor` to check devices and licenses. See: [Install Flutter](https://docs.flutter.dev/get-started/install)

### Create an app

```bash
flutter create my_app
cd my_app
flutter run
```
<!-- {: data-highlight="flutter create; flutter run"} -->

Creates a starter app with a counter example; `flutter run` launches it on the selected device. See: [Create an app](https://docs.flutter.dev/learn/pathway/tutorial/create-an-app)

### Run and hot reload

| Key | Action |
| --- | --- |
| `r` | Hot reload, keeping state |
| `R` | Hot restart, resetting state |
| `h` | Show terminal help |
| `q` | Quit the app |

<!-- {: .-shortcuts .-headers} -->

While `flutter run` is in the terminal, `r` applies code changes without losing state; `R` rebuilds state from scratch. See: [Hot reload](https://docs.flutter.dev/tools/hot-reload)

## Widgets

### Stateless widget

```dart
class Greeting extends StatelessWidget {
  const Greeting({super.key});

  @override
  Widget build(BuildContext context) {
    return const Text('Hello');
  }
}
```
<!-- {: data-highlight="StatelessWidget"} -->

A widget with no mutable state; `build` describes its UI from other widgets. See: [Introduction to widgets](https://docs.flutter.dev/ui/widgets-intro)

### Stateful widget

```dart
class Counter extends StatefulWidget {
  const Counter({super.key});

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  @override
  Widget build(BuildContext context) {
    return const Text('0');
  }
}
```
<!-- {: data-highlight="StatefulWidget"} -->

Split into an immutable widget and a mutable `State`; `createState()` links the two. See: [Stateful widgets](https://docs.flutter.dev/ui/interactivity)

### App structure

```dart
void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: HomePage(),
    );
  }
}
```
<!-- {: data-highlight="MaterialApp("} -->

`runApp` inflates the root widget; `MaterialApp` supplies navigation, theme, and localization. See: [Widget basics](https://docs.flutter.dev/ui/widgets/basics)

### Scaffold layout

```dart
Scaffold(
  appBar: AppBar(title: const Text('Home')),
  body: const Center(child: Text('Body')),
  floatingActionButton: FloatingActionButton(
    onPressed: () {},
    child: const Icon(Icons.add),
  ),
)
```
<!-- {: data-highlight="Scaffold("} -->

`Scaffold` slots widgets into app bar, body, drawer, and floating button regions. See: [Scaffold](https://api.flutter.dev/flutter/material/Scaffold-class.html)

## Layout
<!-- {: .-three-column} -->

### Row and column

#### Column

```dart
Column(
  mainAxisAlignment:
      MainAxisAlignment.center,
  children: [
    const Text('One'),
    const SizedBox(height: 8),
    const Text('Two'),
  ],
)
```
<!-- {: data-highlight="Column"} -->

#### Row

```dart
Row(
  children: [
    const Text('One'),
    const SizedBox(width: 8),
    const Text('Two'),
  ],
)
```
<!-- {: data-highlight="Row"} -->

`Column` stacks vertically and `Row` horizontally; alignment properties distribute free space. See: [Layout](https://docs.flutter.dev/ui/layout)

### Constraints

- **Constraints go down** A parent passes min/max width and height to each child
- **Sizes go up** Each child chooses a size within those constraints
- **Parent sets position** Alignment is decided by the parent, not the child
<!-- {: .-term-tiles} -->

A widget can only be as large as its parent allows, which is why unbounded children (a `ListView` in a `Column`) need `Expanded`. See: [Constraints](https://docs.flutter.dev/ui/layout/constraints)

### Spacing and sizing

```dart
Center(
  child: Padding(
    padding: const EdgeInsets.all(16),
    child: SizedBox(
      width: 120,
      height: 48,
      child: const Text('Save'),
    ),
  ),
)
```
<!-- {: data-highlight="Padding; SizedBox"} -->

`Padding`, `SizedBox`, and `Center` are the everyday sizing primitives. See: [Layout](https://docs.flutter.dev/ui/layout)

### Scrolling lists

```dart
ListView.builder(
  itemCount: items.length,
  itemBuilder: (context, index) {
    return ListTile(
      title: Text(items[index]),
    );
  },
)
```
<!-- {: data-highlight="ListView.builder"} -->

`ListView.builder` builds rows lazily, so long lists stay cheap. See: [Scrolling](https://docs.flutter.dev/ui/layout/scrolling)

## State

### Ephemeral state with setState

```dart
class _CounterState extends State<Counter> {
  int _count = 0;

  void _increment() {
    setState(() => _count++);
  }

  @override
  Widget build(BuildContext context) {
    return Text('$_count');
  }
}
```
<!-- {: data-highlight="setState("} -->

Ephemeral state belongs to one widget and is lost when it leaves the tree. Call `setState` to mutate it and schedule a rebuild. See: [Ephemeral state](https://docs.flutter.dev/data-and-backend/state-mgmt/simple)

### Lift state to a parent

```dart
class Parent extends StatefulWidget {
  const Parent({super.key});

  @override
  State<Parent> createState() => _ParentState();
}

class _ParentState extends State<Parent> {
  String _query = '';

  @override
  Widget build(BuildContext context) {
    return SearchBox(onChanged: (value) {
      setState(() => _query = value);
    });
  }
}
```

Pass callbacks down and values up, so one widget owns each piece of state. See: [Ephemeral vs app state](https://docs.flutter.dev/data-and-backend/state-mgmt/ephemeral-vs-app)

### App-wide state

- **InheritedWidget** The framework primitive for propagating data down the tree
- **Provider** The commonly used package built on it (`flutter pub add provider`)
- **ValueNotifier** A listenable value for small, local shared state
<!-- {: .-term-tiles} -->

See: [State management options](https://docs.flutter.dev/data-and-backend/state-mgmt/options)

## Navigation
<!-- {: .-three-column} -->

### Push and pop a page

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

#### Pop back

```dart
Navigator.pop(context)
```
<!-- {: data-highlight="Navigator.pop("} -->

Pushing adds a route to the stack; the new page's back button pops it. See: [Navigation basics](https://docs.flutter.dev/cookbook/navigation/navigation-basics)

### Pass data to a page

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

Constructor arguments are the simplest way to hand data to the pushed widget. See: [Pass arguments](https://docs.flutter.dev/cookbook/navigation/passing-data)

### Named routes

```dart
MaterialApp(
  routes: {
    '/details': (context) =>
        const DetailsPage(),
  },
)
```
<!-- {: data-highlight="routes:"} -->

Register paths on `MaterialApp`, then open them with `Navigator.pushNamed(context, '/details')`. See: [Named routes](https://docs.flutter.dev/cookbook/navigation/named-routes)

## Themes

### App theme

```dart
MaterialApp(
  theme: ThemeData(
    colorScheme: ColorScheme.fromSeed(
      seedColor: Colors.deepPurple,
    ),
  ),
  home: const HomePage(),
)
```
<!-- {: data-highlight="ColorScheme.fromSeed"} -->

`ThemeData` on `MaterialApp` styles every widget below it; `fromSeed` derives a full scheme from one color. See: [Create an app theme](https://docs.flutter.dev/cookbook/design/themes)

### Read the theme

```dart
final theme = Theme.of(context);

Text(
  'Headline',
  style: theme.textTheme.headlineSmall,
)
```
<!-- {: data-highlight="Theme.of(context)"} -->

`Theme.of(context)` reads the nearest theme, so descendants adapt without plumbing values. See: [Themes](https://docs.flutter.dev/cookbook/design/themes)

## Assets and packages

### Add an asset

#### pubspec.yaml

```yaml
flutter:
  assets:
    - assets/logo.png
    - assets/icons/
```

#### Load it

```dart
Image.asset('assets/logo.png')
```
<!-- {: data-highlight="Image.asset("} -->

Declare files or folders under `flutter: assets:`, then load the path as written. See: [Assets and images](https://docs.flutter.dev/ui/assets/assets-and-images)

### Add a package

```bash
flutter pub add http
```
<!-- {: data-highlight="flutter pub add"} -->

Adds the dependency to `pubspec.yaml` and fetches it; `flutter pub get` refreshes after manual edits. See: [Packages](https://docs.flutter.dev/packages-and-plugins/using-packages)

## Testing

### Widget test

```dart
testWidgets('shows counter', (tester) async {
  await tester.pumpWidget(const MyApp());

  expect(find.text('0'), findsOneWidget);
  await tester.tap(find.byIcon(Icons.add));
  await tester.pump();

  expect(find.text('1'), findsOneWidget);
});
```
<!-- {: data-highlight="testWidgets("} -->

`testWidgets` runs the widget on a `WidgetTester`; tap and pump, then assert on the finder results. See: [Testing overview](https://docs.flutter.dev/testing/overview)

### Run tests

```bash
flutter test
flutter test test/widget_test.dart
```
<!-- {: data-highlight="flutter test"} -->

`flutter test` runs unit and widget tests under `test/`; integration tests use the `integration_test` package. See: [Integration testing](https://docs.flutter.dev/testing/integration-tests)

## Flutter CLI

### Everyday commands

| Command | Does |
| --- | --- |
| `flutter create my_app` | Scaffold a new app |
| `flutter run` | Build and launch in debug mode |
| `flutter run -d <device>` | Launch on a specific device |
| `flutter devices` | List connected devices |
| --- | --- |
| `flutter analyze` | Static analysis via the analyzer |
| `flutter test` | Run unit and widget tests |
| `flutter pub get` | Fetch packages from pubspec.yaml |
| `flutter pub outdated` | Show outdated dependencies |
| `flutter doctor` | Check SDK, devices, and licenses |

<!-- {: .-headers} -->

See: [Flutter CLI reference](https://docs.flutter.dev/reference/flutter-cli)

### Build a release

```bash
flutter build apk
flutter build appbundle
flutter build ipa
flutter build web
```
<!-- {: data-highlight="flutter build"} -->

Each target writes its platform artifact (APK, AAB, IPA, or web output) in release mode. See: [Build and release an Android app](https://docs.flutter.dev/deployment/android)

### Clean and upgrade

```bash
flutter clean
flutter upgrade
```
<!-- {: data-highlight="flutter clean; flutter upgrade"} -->

`flutter clean` deletes build outputs when builds go stale; `flutter upgrade` moves to the latest stable SDK. See: [Flutter CLI reference](https://docs.flutter.dev/reference/flutter-cli)
