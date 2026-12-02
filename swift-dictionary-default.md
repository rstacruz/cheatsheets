---
title: How to use a default dictionary value in Swift
link_title: Default Swift dictionary value
subtitle: Safe key lookups
logo: { src: /assets/logos/swift.svg }
category: C-like
layout: snippet
parent: /swift
description: 'Use `ages["Leo", default: 0]` to read a Swift dictionary key with a fallback, and assign `nil` to remove a key.'
last_verified_with: "Swift 6.4.2."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
fragments:
  - "ages["
  - "default:"
  - "default: 0"
  - "var ages"
  - "Maya"
  - "Leo"
  - "28"
  - "31"
  - "= nil"
  - "print("
  - "String: Int"
  - "0"
links:
  - title: Dictionary
    url: https://developer.apple.com/documentation/swift/dictionary
  - title: Collection Types
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/
  - title: Swift cheatsheet
    url: ./swift
---

## Dictionary lookups
<!-- {: .-snippets} -->

### Supply a default
<!-- {: .-snippet} -->

```swift
var ages = ["Maya": 28]

print(ages["Leo", default: 0])  // 0
```
<!-- {: data-highlight="default:"} -->

**Avoids unwrapping.** The subscript returns the default when the key is missing. See [Dictionary](https://developer.apple.com/documentation/swift/dictionary).

### Add or update a key
<!-- {: .-snippet} -->

```swift
var ages = ["Maya": 28]
ages["Leo"] = 31

print(ages["Leo", default: 0])  // 31
```
<!-- {: data-highlight='ages["Leo"] ='} -->

**Writes a value.** Assigning a key adds it or replaces its stored value. See [Dictionary](https://developer.apple.com/documentation/swift/dictionary).

### Remove a key
<!-- {: .-snippet} -->

```swift
var ages = ["Maya": 28, "Leo": 31]
ages["Leo"] = nil

print(ages["Leo", default: 0])  // 0
```
<!-- {: data-highlight="= nil"} -->

**Deletes by assignment.** Setting a key to `nil` removes the entry. See [Dictionary](https://developer.apple.com/documentation/swift/dictionary).
