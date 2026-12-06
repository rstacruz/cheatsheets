---
title: Swift
subtitle: General-purpose compiled language
logo: { src: /assets/logos/swift.svg }
category: C-like
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Swift 6.4.2."
tier: t3
fragments:
  - "swift hello.s"
  - "swiftc hello.s"
  - "let name"
  - "var count"
  - "if let"
  - "guard let"
  - "??"
  - "name.index("
  - "...100"
  - "..<"
  - "map {"
  - "filter {"
  - "reduce(0"
  - "$0"
  - "mutating"
  - "extension"
  - "try?"
  - "await load("
  - "actor"
keywords:
  - Variables
  - Optionals
  - Collections
  - Closures
  - Structs
  - Concurrency
prism_languages: [swift]
intro: |
  [Swift](https://www.swift.org/) is a general-purpose compiled language for Apple platforms and servers. This reference covers syntax, optionals, collections, closures, and concurrency.
links:
  - title: Swift documentation
    url: https://www.swift.org/documentation/
  - title: Swift book
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/
---

## Get started
<!-- {: .-three-column} -->

### Run a script

```bash
# interpret a source file
swift hello.swift
```

```bash
# build a binary
swiftc hello.swift -o hello
./hello
```

Top-level code runs straight from a `.swift` file; `swiftc` produces a native binary.

See: [The Basics](https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/)

### Bindings

```swift
let name = "Maya"
var count = 0
count += 1
let price: Double = 19.95
```
<!-- {: data-highlight="let; var"} -->

Prefer `let`; use `var` only when a value changes. The initial value usually sets the type.

See: [The Basics](https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/)

### Types and conversions

```swift
let whole = 7 / 2         // 3
let ratio = Double(7) / 2 // 3.5
let rest = 7 % 2          // 1
let ok = whole > 0 && rest == 1
```
<!-- {: data-highlight="Double(7)"} -->

Integer division truncates; conversions between numeric types are explicit.

See: [Basic Operators](https://docs.swift.org/latest/documentation/the-swift-programming-language/basicoperators/)

## Strings and optionals
<!-- {: .-three-column} -->

### Interpolate text

```swift
let name = "Maya"
print("Hello, \(name)!")
print(name.uppercased())  // MAYA
print(name.count)         // 4

print(#"He said "hi""#)  // He said "hi"
```
<!-- {: data-highlight="\(name)"} -->

`\(...)` inserts values; `count` measures grapheme clusters. `#"..."` keeps quotes and backslashes literal.

See: [Strings and Characters](https://docs.swift.org/latest/documentation/the-swift-programming-language/stringsandcharacters/)

### Index a string

```swift
let name = "Maya"
let i = name.index(
  name.startIndex, offsetBy: 2
)
print(name[i])     // "y"
print(name[..<i])  // "Ma"
```
<!-- {: data-highlight="name.index("} -->

Subscripts take a `String.Index`; `index(_:offsetBy:)` advances from `startIndex`. `..<` forms a half-open range.

See: [Strings and Characters](https://docs.swift.org/latest/documentation/the-swift-programming-language/stringsandcharacters/)

### Unwrap optionals

```swift
let text: String? = "42"

if let text = text,
   let n = Int(text) {
  print(n + 1)
}

print(text?.count ?? 0)
```
<!-- {: data-highlight="if let; ?.; ??"} -->

`if let` binds non-`nil` values; `?.` chains access and `??` supplies a default.

See: [The Basics](https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/)

### Guard and early exit

```swift
func greet(_ name: String?) {
  guard let name else { return }
  print("Hello, \(name)!")
}

greet(nil)
```
<!-- {: data-highlight="guard let"} -->

`guard` exits early when a condition fails, leaving the unwrapped value in scope.

See: [The Basics](https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/)

## Control flow
<!-- {: .-three-column} -->

### If and switch

```swift
let score = 82
if score >= 60 { print("Pass") }

switch score {
case 90...100: print("A")
case 60..<90: print("Pass")
default: print("Try again")
}

let food = "red pepper"

switch food {
case let s where s.hasSuffix("pepper"):
  print("Spicy \(s)")
default: print("Mild")
}
```
<!-- {: data-highlight="if; switch; ...; ..<"} -->

Switches must be exhaustive; `...` includes both bounds, `..<` excludes the last. `where` adds a condition to a pattern.

See: [Control Flow](https://docs.swift.org/latest/documentation/the-swift-programming-language/controlflow/)

### Loops

```swift
for n in 1...3 { print(n) }

for n in stride(from: 6, to: 0, by: -2) {
  print(n)
}

var left = 2
while left > 0 { left -= 1 }

var tries = 0
repeat {
  tries += 1
} while tries < 2
print(tries)  // 2
```
<!-- {: data-highlight="stride("} -->

`stride(to:)` stops before the end; `repeat` runs at least once; `break` exits and `continue` skips ahead.

See: [Control Flow](https://docs.swift.org/latest/documentation/the-swift-programming-language/controlflow/)

### Match enums

```swift
enum State {
  case idle, ready(Int)
}

let state = State.ready(42)

switch state {
case .idle: print("Waiting")
case .ready(let n): print(n)
}
```
<!-- {: data-highlight=".ready(let"} -->

Associated values ride along with a case; an exhaustive switch needs no `default`.

See: [Enumerations](https://docs.swift.org/latest/documentation/the-swift-programming-language/enumerations/)

## Collections
<!-- {: .-three-column} -->

### Arrays

```swift
var names = ["Maya", "Leo"]
names.append("Sam")

if let first = names.first {
  print(first)
}

for (i, name) in names.enumerated() {
  print(i, name)
}
```
<!-- {: data-highlight="append(; .first; enumerated("} -->

Arrays have value semantics; `first` and `last` return optionals.

See: [Collection Types](https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/)

### Transform arrays

```swift
let nums = [1, 2, 3, 4]
let even = nums.filter { $0 % 2 == 0 }
let twice = even.map { $0 * 2 }
let sum = nums.reduce(0, +)
```
<!-- {: data-highlight="filter; map; reduce"} -->

`filter` selects, `map` transforms, and `reduce` accumulates into one value.

See: [Array](https://developer.apple.com/documentation/swift/array)

### Sets and dictionaries

```swift
let tags: Set<String> = ["web", "api"]
print(tags.contains("web"))

var ages = ["Maya": 28]
ages["Leo"] = 31
print(ages["Sam", default: 0])
```
<!-- {: data-highlight="Set<String>; default:"} -->

Sets hold unique `Hashable` values; dictionary lookups return optionals.

See: [Collection Types](https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/)

## Functions and closures
<!-- {: .-three-column} -->

### Parameter labels

```swift
func add(_ a: Int, to b: Int = 0) -> Int {
  a + b
}

print(add(2, to: 3))
print(add(2))

func bump(_ value: inout Int) {
  value += 1
}

var count = 0
bump(&count)
print(count)  // 1
```
<!-- {: data-highlight="to b"} -->

`_` omits a call label, `to` labels the second argument, and a default lets callers omit it. `inout` allows write-back with `&`.

See: [Functions](https://docs.swift.org/latest/documentation/the-swift-programming-language/functions/)

### Closures

```swift
let twice = { (n: Int) in n * 2 }
let nums = [1, 2, 3]

print(nums.map(twice))
print(nums.map { $0 * 2 })
```
<!-- {: data-highlight="$0"} -->

`{ parameters in body }` defines a closure; `$0` names its first argument.

See: [Closures](https://docs.swift.org/latest/documentation/the-swift-programming-language/closures/)

### Capture weakly

```swift
class Job {
  var done: (() -> Void)?

  func start() {
    done = { [weak self] in
      guard let self else { return }
      print(self)
    }
  }
}

let job = Job()
job.start()
```
<!-- {: data-highlight="[weak self]"} -->

`[weak self]` avoids retain cycles in stored or escaping closures.

See: [Automatic Reference Counting](https://docs.swift.org/latest/documentation/the-swift-programming-language/automaticreferencecounting/)

## Types
<!-- {: .-three-column} -->

### Structs

```swift
struct Counter {
  var value = 0
  mutating func add() { value += 1 }
}

var counter = Counter()
counter.add()
print(counter.value)  // 1
```
<!-- {: data-highlight="mutating"} -->

Structs are values; `mutating` lets a method change `self` on a variable.

See: [Structures and Classes](https://docs.swift.org/latest/documentation/the-swift-programming-language/classesandstructures/)

### Classes and identity

```swift
class Counter {
  var value = 0
}

let a = Counter()
let b = a
b.value += 1
print(a.value, a === b)  // 1 true
```
<!-- {: data-highlight="==="} -->

Classes are references, so `let` still permits mutation; `===` compares identity.

See: [Structures and Classes](https://docs.swift.org/latest/documentation/the-swift-programming-language/classesandstructures/)

### Extensions

```swift
extension String {
  var shouted: String { uppercased() }
}

print("Maya".shouted)  // MAYA
```
<!-- {: data-highlight="extension String"} -->

Extensions add methods and computed properties, but no stored properties.

See: [Extensions](https://docs.swift.org/latest/documentation/the-swift-programming-language/extensions/)

### Protocols

```swift
protocol Named {
  var name: String { get }
}

struct User: Named {
  let name: String
}
```
<!-- {: data-highlight="protocol Named"} -->

Protocols state requirements; `{ get }` requires a getter, and the property may still be settable.

See: [Protocols](https://docs.swift.org/latest/documentation/the-swift-programming-language/protocols/)

## Errors and concurrency
<!-- {: .-three-column} -->

### Throw and catch

```swift
enum InputError: Error { case invalid }

func parse(_ s: String) throws -> Int {
  guard let n = Int(s) else {
    throw InputError.invalid
  }
  return n
}

do {
  print(try parse("42"))
} catch {
  print("Error: \(error)")
}

print((try? parse("x")) ?? 0)
```
<!-- {: data-highlight="throw; catch"} -->

`try?` turns failure into `nil`; `try!` traps instead of propagating an error.

See: [Error Handling](https://docs.swift.org/latest/documentation/the-swift-programming-language/errorhandling/)

### Async await

```swift
func load() async -> String {
  try? await Task.sleep(
    for: .milliseconds(1)
  )
  return "ready"
}

Task {
  print(await load())
}
```
<!-- {: data-highlight="async; await"} -->

`async` marks suspending work; `await` yields control at the call site.

See: [Concurrency](https://docs.swift.org/latest/documentation/the-swift-programming-language/concurrency/)

### Actors

```swift
actor Counter {
  private var value = 0
  func add() { value += 1 }
}

let shared = Counter()
Task {
  await shared.add()
}
```
<!-- {: data-highlight="actor"} -->

Actors serialize access to mutable state; cross-actor calls need `await`.

See: [Concurrency](https://docs.swift.org/latest/documentation/the-swift-programming-language/concurrency/)
