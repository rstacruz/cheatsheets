---
title: Dart
subtitle: Programming language behind Flutter
logo: { src: /assets/logos/dart.svg }
category: C-like
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
last_verified_with: "Dart 3.14.3."
tier: t3
fragments:
  - "dart run"
  - "void main()"
  - "var name"
  - "final"
  - "const pi"
  - "String?"
  - "?."
  - "??"
  - "List<int>"
  - "class Point"
  - "await"
  - "Stream<"
  - "enum Status"
  - "=>"
keywords:
  - Variables
  - Null safety
  - Collections
  - Functions
  - Classes
  - Async
  - Streams
  - Packages
prism_languages: [dart, bash]
intro: |
  [Dart](https://dart.dev/) is Google's programming language for web, mobile, desktop, and server apps. This reference covers syntax, null safety, collections, classes, and async.
links:
  - title: Dart documentation
    url: https://dart.dev/language
  - title: DartPad
    url: https://dartpad.dev/
  - title: Pub.dev
    url: https://pub.dev/
---

## Getting started
<!-- {: .-three-column} -->

### Install the SDK

```bash
dart --version
```

Install the Dart SDK for your platform, then check the version.

See: [Get Dart](https://dart.dev/get-dart)

### Create and run a project

```bash
dart create my_app
cd my_app
dart run
```

`dart create` scaffolds a project; `dart run` executes the package in the current directory. Run a single file with `dart run hello.dart`.

See: [Create a Dart package](https://dart.dev/tools/dart-create), [Dart CLI](https://dart.dev/tools/dart-run)

### Hello world

```dart
void main() {
  print('Hello, Dart!');
}
```
<!-- {: data-highlight="main()"} -->

Every Dart program starts at `main()`. Statements inside it run top to bottom.

See: [A tour of the Dart language](https://dart.dev/language)

## Variables and types
<!-- {: .-three-column} -->

### Mutability

```dart
var name = 'Ada';
name = 'Grace';

final age = 36;
const pi = 3.14;
```
<!-- {: data-highlight="var; final; const"} -->

`var` can be reassigned; `final` is set once at runtime; `const` is fixed at compile time.

See: [Variables](https://dart.dev/language/variables)

### Types and inference

```dart
int count = 3;
double ratio = 0.5;
String label = 'score';
bool ready = true;

var inferred = 42;
Object? anything = null;
dynamic unchecked = 'x';
```
<!-- {: data-highlight="int; double"} -->

Types are inferred when omitted. `Object?` accepts any value including `null`; `dynamic` opts out of static checks.

See: [Built-in types](https://dart.dev/language/built-in-types)

### Numbers

```dart
double.parse('1.5');   // 1.5

int.parse('42');      // 42
int.tryParse('nope'); // null
3 ~/ 2;               // 1
```
<!-- {: data-highlight="tryParse("} -->

`tryParse` returns `null` instead of throwing on bad input.

See: [Numbers](https://dart.dev/language/built-in-types#numbers)

### Strings

#### Interpolation

```dart
var name = 'Ada';
final greeting = 'Hello, $name!';
final upper = 'Hi, ${name.toUpperCase()}';
```
<!-- {: data-highlight="'Hello, $name!'"} -->

#### Raw and multiline

```dart
final raw = r'no $interpolation';
final text = '''
line1
line2''';
```
<!-- {: data-highlight="r'no $interpolation'"} -->

A `r` prefix disables interpolation and escapes; triple quotes keep newlines.

See: [Strings](https://dart.dev/language/built-in-types#strings)

### Booleans and comparisons

```dart
bool isReady = true;
bool isBusy = false;
int count = 3;

isReady && !isBusy; // true
count == 3;         // true
count != 4;         // true
count >= 3;         // true
```

`&&` and `||` short-circuit. `!` negates a boolean; on nullable values use `?.` instead.

See: [Operators](https://dart.dev/language/operators)

### Late initialization

```dart
class Config {
  late final String host;

  void load() {
    host = 'example.com';
  }
}
```
<!-- {: data-highlight="late final"} -->

`late` defers initialization until first access; reading it early throws. Use it when a non-nullable field is set after construction.

See: [Late variables](https://dart.dev/language/variables#late-variables)

## Functions
<!-- {: .-three-column} -->

### Declare and return

```dart
int add(int a, int b) {
  return a + b;
}

void log(String message) {
  print(message);
}

add(2, 3); // 5
```
<!-- {: data-highlight="add("} -->

The first type is the return type (`void` returns nothing); the types after it annotate each parameter. Omit them and the analyzer infers what it can.

See: [Functions](https://dart.dev/language/functions)

### Arrow syntax

```dart
int add(int a, int b) => a + b;
bool isEven(int n) => n % 2 == 0;
```
<!-- {: data-highlight="=>"} -->

`=>` replaces braces and `return` for a single expression. It cannot hold statements, so keep multi-step bodies in `{...}`.

See: [Functions](https://dart.dev/language/functions)

### Optional and named parameters

```dart
String greet(
  String name, [
  String? title,
]) {
  return title == null
      ? 'Hello, $name'
      : 'Hello, $title $name';
}

void log(
  String message, {
  int level = 0,
  required String source,
}) {}

greet('Ada');
greet('Ada', 'Dr');
log('hi', source: 'main');
```
<!-- {: data-highlight="required String"} -->

`[...]` makes trailing parameters optional (they default to `null`); `{...}` makes them named, so call sites read `log('hi', source: 'main')`. Give each named parameter a default or `required`.

See: [Optional parameters](https://dart.dev/language/functions#optional-positional-parameters)

### Closures and typedefs

```dart
typedef Transform = int Function(int);

Transform doubler = (x) => x * 2;

doubler(21); // 42
```
<!-- {: data-highlight="Function(int)"} -->

Anonymous functions are values: store one in a variable, pass it around, or return it. `typedef` names that function type, such as `int Function(int)`, so signatures stay readable.

See: [Functions as values](https://dart.dev/language/functions#functions-as-first-class-objects), [Typedefs](https://dart.dev/language/typedefs)

### Generic functions

```dart
T firstOf<T>(List<T> items) {
  return items.first;
}

firstOf([1, 2, 3]);    // 1
firstOf(['a', 'b']);   // 'a'
```
<!-- {: data-highlight="firstOf<"} -->

`<T>` declares a type parameter: `T` stands for the element type the caller passes, inferred at the call site. One body serves every `List<T>` without falling back to `dynamic`.

See: [Generic functions](https://dart.dev/language/generics#using-generic-methods)

## Null safety
<!-- {: .-three-column} -->

### Nullable types

```dart
String? name = null;
String label = 'Ada';

// String bad = null; // compile error
```
<!-- {: data-highlight="String?"} -->

Non-nullable by default: `String` rejects `null`. A trailing `?` makes a type nullable.

See: [Null safety](https://dart.dev/language/null-safety)

### Safe access

```dart
String? name = null;

name?.length;    // null
name?.toUpperCase();
```
<!-- {: data-highlight="?."} -->

`?.` short-circuits to `null` instead of throwing when the receiver is null. Use `?[]` for nullable index access too.

See: [Null-aware operators](https://dart.dev/language/operators#other-operators)

### Default values

```dart
String? name = null;

name ?? 'anonymous'; // 'anonymous'

String? greeting;
greeting ??= 'hi';   // 'hi'
```
<!-- {: data-highlight="??=; ??"} -->

`??` falls back when the left side is null; `??=` assigns only when null.

See: [Null safety](https://dart.dev/language/null-safety), [Operators](https://dart.dev/language/operators#assignment-operators)

### Null assertion

```dart
String? name = 'Ada';

name!.length; // 3
```
<!-- {: data-highlight="name!."} -->

`!` asserts non-null and throws if the value is null. Prefer `?.`, `??`, or a check; the analyzer warns on unnecessary `!`.

See: [Null safety](https://dart.dev/language/null-safety)

### Flow promotion

```dart
int lengthOf(String? input) {
  if (input != null) {
    return input.length;
  }
  return 0;
}
```
<!-- {: data-highlight="input != null"} -->

After a null check, the analyzer promotes `input` to non-nullable within that branch.

See: [Non-promotion reasons](https://dart.dev/tools/non-promotion-reasons)

## Collections
<!-- {: .-three-column} -->

### Lists

```dart
var nums = <int>[1, 2, 3];
nums.add(4);       // [1, 2, 3, 4]
nums[0];           // 1
nums.first;        // 1
nums.length;       // 4
```
<!-- {: data-highlight="<int>["} -->

`<int>[]` types an empty or literal list; untyped `[]` infers the element type. Lists grow by default.

See: [Collections](https://dart.dev/language/collections)

### Maps

```dart
var scores = <String, int>{
  'Ada': 10,
  'Grace': 9,
};

scores['Ada'];      // 10
scores['Nobody'];   // null
scores['Linus'] = 8;
```
<!-- {: data-highlight="<String, int>"} -->

Reading a missing key returns `null`, not an error — unlike list indexing, which throws out of range.

See: [Collections](https://dart.dev/language/collections)

### Sets

```dart
var tags = {'dart', 'flutter'};
tags.add('pub');

tags.contains('dart'); // true
```
<!-- {: data-highlight="contains("} -->

Brace literals without `:` are sets; duplicates are dropped.

See: [Collections](https://dart.dev/language/collections)

### Collection elements

```dart
var nums = [1, 2, 3, 4];

final evens = [
  for (var n in nums)
    if (n.isEven) n * 10,
]; // [20, 40]
```
<!-- {: data-highlight="if (n.isEven)"} -->

`for` and `if` inside a literal build elements; `...` spreads another collection.

See: [Collection literals](https://dart.dev/language/collections#control-flow-operators)

### Transforming

```dart
final nums = [1, 2, 3, 4];

nums.map((n) => n * 2).toList();
nums.where((n) => n > 2).toList();
nums.fold<int>(0, (s, n) => s + n);
nums.firstWhere(
  (n) => n > 3,
  orElse: () => -1,
);

for (final (i, n) in nums.indexed) {
  print('$i: $n');
}
```
<!-- {: data-highlight=".map(; .where(; .fold<; .indexed"} -->

`map` and `where` are lazy until `toList()`. `firstWhere` throws without `orElse` when nothing matches.

See: [Iterable](https://api.dart.dev/stable/dart-core/Iterable-class.html), [Collections](https://dart.dev/language/collections)

### Records

```dart
final point = (3, 4);
final (x, y) = point;

final named = (x: 1, y: 2);
named.x + named.y; // 3
```
<!-- {: data-highlight="(x: 1, y: 2)"} -->

Records group values without a class; fields are positional (`.$1`) or named. Returning several values requires no wrapper type.

See: [Records](https://dart.dev/language/records)

## Control flow and patterns

### Loops

```dart
for (var i = 0; i < 3; i++) {
  print(i);
}

for (final name in ['Ada', 'Grace']) {
  print(name);
}

var n = 3;
while (n > 0) {
  print(n);
  n--;
}

do {
  print(n);
} while (n < 0);
```
<!-- {: data-highlight="for ("} -->

`for-in` iterates any `Iterable`. `do`-`while` runs the body once before testing its condition.

See: [Control flow](https://dart.dev/language/control-flow)

### Switch expressions

```dart
enum Status { pending, active, done }

var status = Status.done;

var label = switch (status) {
  Status.pending => 'waiting',
  Status.active => 'running',
  Status.done => 'finished',
};
```
<!-- {: data-highlight="switch (status)"} -->

A switch expression returns a value and must be exhaustive — the compiler checks every case.

See: [Switch expressions](https://dart.dev/language/branches#switch-expressions), [Enums](https://dart.dev/language/enums)

### Pattern matching

```dart
var shape = (3, 4);

var description = switch (shape) {
  (0, 0) => 'origin',
  (var a, 0) => 'on x-axis: $a',
  (_, var b) => 'y is $b',
};
```
<!-- {: data-highlight="(var a, 0)"} -->

Patterns destructure records, lists, and objects positionally; `var` binds, `_` discards.

See: [Patterns](https://dart.dev/language/patterns)

### Enums

```dart
enum Status {
  pending,
  active,
  done;

  bool get isOpen => this != done;
}

Status.done.name;   // 'done'
Status.values;      // all values
```
<!-- {: data-highlight="enum Status"} -->

Enhanced enums carry fields, getters, and methods; `values` lists every case.

See: [Enums](https://dart.dev/language/enums)

## Classes

### Constructors

```dart
class Point {
  final double x;
  final double y;

  const Point(this.x, this.y);
}

Point(3, 4);
```
<!-- {: data-highlight="this.x; this.y"} -->

`this.x` is an initializing formal: the parameter assigns the field directly, so no constructor body is needed. This unnamed form is the one `Point(3, 4)` calls.

See: [Constructors](https://dart.dev/language/constructors)

### Named constructors

```dart
class Point {
  final double x;
  final double y;

  Point.origin() : x = 0, y = 0;
}

Point.origin();
```
<!-- {: data-highlight="Point.origin()"} -->

Dart has no constructor overloading, so extra creation forms get names. `Point.origin()` sets fields in an initializer list, which runs before the body — where `final` fields must be set.

See: [Constructors](https://dart.dev/language/constructors#named-constructors)

### Factory constructors

```dart
class Circle {
  final double radius;
  const Circle(this.radius);

  factory Circle.fromDiameter(double d) {
    return Circle(d / 2);
  }
}

Circle.fromDiameter(10).radius; // 5.0
```
<!-- {: data-highlight="factory Circle"} -->

A `factory` constructor returns an instance (or a cached/subclass one) instead of always allocating with `new`.

See: [Factory constructors](https://dart.dev/language/constructors#factory-constructors)

### Getters, setters, and privacy

```dart
class User {
  String _name;
  User(this._name);

  String get name => _name;
  set name(String value) => _name = value;
}

var user = User('Ada');
user.name = 'Grace';
user.name; // 'Grace'
```
<!-- {: data-highlight="_name; get name; set name("} -->

A leading `_` makes a member library-private. Getters and setters intercept access to it.

See: [Getters and setters](https://dart.dev/language/methods#getters-and-setters), [Libraries](https://dart.dev/language/libraries)

### Inheritance

```dart
class Animal {
  final String name;
  Animal(this.name);

  void speak() => print('$name makes a sound');
}

class Dog extends Animal {
  Dog(super.name);

  @override
  void speak() => print('$name barks');
}

Dog('Rex').speak(); // 'Rex barks'
```
<!-- {: data-highlight="@override"} -->

`super.name` forwards to the superclass constructor; `@override` marks the replaced method.

See: [Inheritance](https://dart.dev/language/extend), [Super parameters](https://dart.dev/language/constructors#super-parameters)

### Mixins and interfaces

```dart
mixin Walker {
  void walk() => print('walking');
}

abstract class Repo {
  String fetch();
}

class MemoryRepo implements Repo {
  @override
  String fetch() => 'data';
}

class Person extends Animal with Walker {
  Person(super.name);
}
```
<!-- {: data-highlight="mixin Walker; implements Repo"} -->

`with` mixes in behavior; `implements` satisfies an interface (often an `abstract class`) without inheriting its code.

See: [Mixins](https://dart.dev/language/mixins), [Interfaces](https://dart.dev/language/classes#implicit-interfaces)

### Extension methods

```dart
extension StringX on String {
  String get shout => toUpperCase();
}

'hello'.shout; // 'HELLO'
```
<!-- {: data-highlight="extension StringX on String"} -->

Extensions add methods to existing types without subclassing or imports beyond the declaring library.

See: [Extension methods](https://dart.dev/language/extension-methods)

### Generic classes

```dart
class Cache<T> {
  final Map<String, T> _store = {};

  void put(String key, T value) {
    _store[key] = value;
  }

  T? get(String key) => _store[key];
}

var ints = Cache<int>();
ints.put('a', 1);
ints.get('a'); // 1
```
<!-- {: data-highlight="Cache<T>"} -->

Type parameters apply to fields and methods; call sites infer them from assignments.

See: [Generic classes](https://dart.dev/language/generics)

## Async and streams

### Futures with async and await

```dart
Future<int> fetchCount() async {
  await Future<void>.delayed(
    Duration(milliseconds: 1),
  );
  return 3;
}

Future<void> main() async {
  final count = await fetchCount();
  print(count); // 3
}
```
<!-- {: data-highlight="await fetchCount("} -->

`async` marks a function that may suspend; `await` pauses until the `Future` completes.

See: [Asynchronous programming](https://dart.dev/language/async)

### Handling errors

```dart
Future<void> load() async {
  try {
    await Future<int>.error(
      StateError('boom'),
    );
  } on StateError catch (e) {
    print('caught: ${e.message}');
  } finally {
    print('done');
  }
}
```
<!-- {: data-highlight="finally"} -->

`on <Type> catch` filters by error type; `finally` always runs. Uncaught async errors surface as zone errors.

See: [Async](https://dart.dev/language/async), [Error handling](https://dart.dev/language/error-handling)

### Running futures in parallel

```dart
final results = await Future.wait([
  fetchCount(),
  fetchCount(),
]);
```
<!-- {: data-highlight="Future.wait("} -->

`Future.wait` awaits all futures together; results keep input order. One failure fails the whole wait.

See: [Future.wait](https://api.dart.dev/stable/dart-async/Future/wait.html), [Async](https://dart.dev/language/async)

### Stream generators

```dart
Stream<int> countDown(int from) async* {
  for (var i = from; i >= 1; i--) {
    yield i;
  }
}

Future<void> main() async {
  await for (final n in countDown(3)) {
    print(n); // 3, 2, 1
  }
}
```
<!-- {: data-highlight="async*; yield; await for"} -->

`async*` turns a function into a stream generator; `yield` emits each value, `await for` consumes them.

See: [Streams](https://dart.dev/language/async#handling-streams), [Stream](https://api.dart.dev/stable/dart-async/Stream-class.html)

### StreamController and listen

```dart
final controller = StreamController<int>();

final sub = controller.stream.listen(
  (v) => print(v),
);

controller.add(42);
await controller.close();
await sub.cancel();
```
<!-- {: data-highlight="StreamController<int>; listen("} -->

Push values with `add` after listening; `close()` completes once delivered. Cancel the subscription when done. Needs the `dart:async` import.

See: [StreamController](https://api.dart.dev/stable/dart-async/StreamController-class.html), [Stream.listen](https://api.dart.dev/stable/dart-async/Stream/listen.html)

### Isolates for CPU work

```dart
final doubled = await Isolate.run(
  () => [1, 2, 3].map((n) => n * 2).toList(),
);
```
<!-- {: data-highlight="Isolate.run("} -->

`Isolate.run` offloads blocking work to a background isolate with no shared memory. Needs the `dart:isolate` import.

See: [Isolates](https://dart.dev/language/isolates), [Isolate.run](https://api.dart.dev/stable/dart-isolate/Isolate/run.html)

## Packages and tools

### Dart and pub commands
<!-- {: .-full-width} -->

| Command | Description |
| --- | --- |
| `dart create my_app` | Scaffold a new project |
| `dart run` | Run the current package |
| `dart pub get` | Fetch dependencies from `pubspec.yaml` |
| `dart pub add http` | Add a dependency and update `pubspec.yaml` |
| `dart analyze` | Static analysis |
| --- | --- |
| `dart format .` | Format source code |
| `dart test` | Run package tests |
| `dart doc` | Generate API docs |

See: [Dart CLI](https://dart.dev/tools/dart-run), [Pub](https://dart.dev/tools/pub/cmd/pub-get)

### Imports

```dart
import 'dart:convert';
import 'dart:math' as math;
import 'package:http/http.dart'
    show get, post;
```
<!-- {: data-highlight="import 'dart:convert';"} -->

`dart:` libraries ship with the SDK; `package:` imports resolve via pub. `as` prefixes a namespace; `show`/`hide` trim names.

See: [Libraries and imports](https://dart.dev/language/libraries), [Packages](https://dart.dev/tools/pub/packages)

### JSON with dart:convert

```dart
import 'dart:convert';

class Item {
  final String name;
  final int price;

  Item({required this.name, required this.price});

  factory Item.fromJson(
    Map<String, dynamic> json,
  ) =>
      Item(
        name: json['name'] as String,
        price: json['price'] as int,
      );

  Map<String, dynamic> toJson() => {
        'name': name,
        'price': price,
      };
}

final item = Item.fromJson(
  {'name': 'pen', 'price': 3},
);
jsonEncode(item.toJson());
// {"name":"pen","price":3}
```
<!-- {: data-highlight="jsonEncode("} -->

Manual `fromJson`/`toJson` mappers keep models dependency-free; casts fail loudly on shape drift. For codegen, see `json_serializable`.

See: [JSON and serialization](https://dart.dev/guides/json), [jsonDecode](https://api.dart.dev/stable/dart-convert/jsonDecode.html)
