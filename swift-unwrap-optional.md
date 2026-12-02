---
title: How to unwrap an optional in Swift
link_title: Unwrap a Swift optional
subtitle: Safe optional handling
logo: { src: /assets/logos/swift.svg }
category: C-like
layout: snippet
parent: /swift
description: 'Use `if let text = text` to unwrap a Swift optional, `?.` to chain access, and `??` to supply a default.'
last_verified_with: "Swift 6.4.2."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
fragments:
  - "if let text"
  - "guard let text"
  - "String?"
  - "Int(text)"
  - "??"
  - "?."
  - "n + 1"
  - "print("
  - "let text"
  - "fallback"
  - "text.count"
  - "func printLength"
  - "return"
  - "let n"
links:
  - title: The Basics
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/
  - title: Optional Chaining
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/optionalchaining/
  - title: Swift cheatsheet
    url: ./swift
---

## Optionals
<!-- {: .-snippets} -->

### Unwrap with if let
<!-- {: .-snippet} -->

```swift
let text: String? = "42"

if let text = text,
   let n = Int(text) {
  print(n + 1)
}
```
<!-- {: data-highlight="if let"} -->

**Unwraps safely.** Optional binding runs the body only when every bound value is non-`nil`. See [The Basics](https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/).

### Exit early with guard
<!-- {: .-snippet} -->

```swift
func printLength(_ text: String?) {
  guard let text else { return }
  print(text.count)
}

printLength(nil)
```
<!-- {: data-highlight="guard let"} -->

**Exits early.** `guard` leaves the unwrapped value in scope for the rest of the function. See [The Basics](https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/).

### Supply a default
<!-- {: .-snippet} -->

```swift
let text: String? = nil

print(text ?? "fallback")
```
<!-- {: data-highlight="??"} -->

**Supplies a default.** `??` unwraps a non-`nil` value and otherwise uses its right side. See [The Basics](https://docs.swift.org/latest/documentation/the-swift-programming-language/thebasics/).

### Chain through optionals
<!-- {: .-snippet} -->

```swift
let text: String? = "Swift"

print(text?.count ?? 0)
```
<!-- {: data-highlight="?."} -->

**Chains access.** `?.` returns `nil` when the left side is `nil`, so `??` can finish the expression. See [Optional Chaining](https://docs.swift.org/latest/documentation/the-swift-programming-language/optionalchaining/).
