---
title: How to switch on a Swift enum
link_title: Switch on a Swift enum
subtitle: Patterns and associated values
logo: { src: /assets/logos/swift.svg }
category: C-like
layout: snippet
parent: /swift
description: 'Use `switch state` to handle every Swift enum case, bind associated values with `.ready(let n)`, and group patterns with commas.'
last_verified_with: "Swift 6.4.2."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
fragments:
  - "switch state"
  - "case .idle"
  - "case .ready"
  - ".ready(let"
  - "State.ready"
  - "enum State"
  - "switch heading"
  - ".north, .south"
  - ".east, .west"
  - "Direction"
  - "let state"
  - "let heading"
  - "print("
links:
  - title: Enumerations
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/enumerations/
  - title: Control Flow
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/controlflow/
  - title: Swift cheatsheet
    url: ./swift
---

## Enum patterns
<!-- {: .-snippets} -->

### Cover every case
<!-- {: .-snippet} -->

```swift
enum State { case idle, ready }

let state = State.ready

switch state {
case .idle: print("Waiting")
case .ready: print("Ready")
}
```
<!-- {: data-highlight="switch state"} -->

**Requires exhaustiveness.** Every enum case needs a branch or a `default`. See [Enumerations](https://docs.swift.org/latest/documentation/the-swift-programming-language/enumerations/).

### Bind associated values
<!-- {: .-snippet} -->

```swift
enum State { case idle, ready(Int) }
let state = State.ready(42)

switch state {
case .ready(let n): print(n)
case .idle: print("Waiting")
}
```
<!-- {: data-highlight=".ready(let"} -->

**Extracts payloads.** `let` binds the associated value inside the matching branch. See [Enumerations](https://docs.swift.org/latest/documentation/the-swift-programming-language/enumerations/).

### Group several cases
<!-- {: .-snippet} -->

```swift
enum Direction {
  case north, south, east, west
}

let heading = Direction.south

switch heading {
case .north, .south: print("Vertical")
case .east, .west: print("Horizontal")
}
```
<!-- {: data-highlight=".north, .south"} -->

**Shares one body.** Comma-separated patterns match either case. See [Control Flow](https://docs.swift.org/latest/documentation/the-swift-programming-language/controlflow/).
