---
title: How to index a string in Swift
link_title: Index a Swift string
subtitle: Character offsets and ranges
logo: { src: /assets/logos/swift.svg }
category: C-like
layout: snippet
parent: /swift
description: 'Use `name.index(name.startIndex, offsetBy: 2)` to get a Swift String.Index, then subscript with it or with a range.'
last_verified_with: "Swift 6.4.2."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
fragments:
  - "let name"
  - "name.index("
  - "startIndex"
  - "offsetBy: 2"
  - "print(name[i])"
  - "..<i"
  - "i..."
  - "let text"
  - "range(of:"
  - "if let range"
  - "text[range]"
  - "Swift"
  - "Maya"
  - "print("
links:
  - title: Strings and Characters
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/stringsandcharacters/
  - title: Swift cheatsheet
    url: ./swift
---

## String indexes
<!-- {: .-snippets} -->

### Get a character
<!-- {: .-snippet} -->

```swift
let name = "Maya"
let i = name.index(
  name.startIndex, offsetBy: 2
)

print(name[i])  // "y"
```
<!-- {: data-highlight="name.index("} -->

**Uses String.Index.** Character offsets need an index derived from `startIndex`. See [Strings and Characters](https://docs.swift.org/latest/documentation/the-swift-programming-language/stringsandcharacters/).

### Get a substring
<!-- {: .-snippet} -->

```swift
let name = "Maya"
let i = name.index(
  name.startIndex, offsetBy: 2
)

print(name[..<i])  // "Ma"
print(name[i...])  // "ya"
```
<!-- {: data-highlight="..<i; i..."} -->

**Slices with ranges.** `..<` stops before the index; `...` includes it. See [Strings and Characters](https://docs.swift.org/latest/documentation/the-swift-programming-language/stringsandcharacters/).

### Find a range
<!-- {: .-snippet} -->

```swift
import Foundation

let text = "Hello, Swift"

if let range = text.range(of: "Swift") {
  print(text[range])  // "Swift"
}
```
<!-- {: data-highlight="range(of:"} -->

**Finds a range.** `range(of:)` returns an optional `Range<String.Index>` for a substring. See [Strings and Characters](https://docs.swift.org/latest/documentation/the-swift-programming-language/stringsandcharacters/).
