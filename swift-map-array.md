---
title: How to map an array in Swift
link_title: Map a Swift array
subtitle: Transform values with closures
logo: { src: /assets/logos/swift.svg }
category: C-like
layout: snippet
parent: /swift
description: 'Use `nums.map { $0 * 2 }` to transform a Swift array, `enumerated().map` for indexes, and `Dictionary(uniqueKeysWithValues:)` for keyed output.'
last_verified_with: "Swift 6.4.2."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
fragments:
  - "nums.map {"
  - "$0 * 2"
  - "[2, 4, 6]"
  - "enumerated()"
  - "$0.offset"
  - "$0.element"
  - "labeled"
  - "names.map"
  - "uniqueKeysWith"
  - "$0.count"
  - "lengths["
  - "print("
  - "let nums"
  - "let names"
links:
  - title: Array
    url: https://developer.apple.com/documentation/swift/array
  - title: Dictionary
    url: https://developer.apple.com/documentation/swift/dictionary
  - title: Swift cheatsheet
    url: ./swift
---

## Array transformations
<!-- {: .-snippets} -->

### Transform values
<!-- {: .-snippet} -->

```swift
let nums = [1, 2, 3]

print(nums.map { $0 * 2 })
// [2, 4, 6]
```
<!-- {: data-highlight="map {"} -->

**Creates a new array.** `map` applies the closure to every element. See [Array](https://developer.apple.com/documentation/swift/array).

### Map with an index
<!-- {: .-snippet} -->

```swift
let names = ["Maya", "Leo"]

let labeled = names.enumerated().map {
  "\($0.offset): \($0.element)"
}

print(labeled)
// ["0: Maya", "1: Leo"]
```
<!-- {: data-highlight="enumerated().map"} -->

**Pairs values with offsets.** `enumerated()` yields `(offset: Int, element: String)` tuples. See [Array](https://developer.apple.com/documentation/swift/array).

### Map to a dictionary
<!-- {: .-snippet} -->

```swift
let names = ["Maya", "Leo"]

let lengths = Dictionary(
  uniqueKeysWithValues: names.map {
    ($0, $0.count)
  }
)

print(lengths["Leo"] ?? 0)  // 3
```
<!-- {: data-highlight="uniqueKeysWithValues:"} -->

**Builds keyed values.** The initializer takes `(key, value)` pairs from `map`. See [Dictionary](https://developer.apple.com/documentation/swift/dictionary).
