---
title: How to read a text file in Swift
link_title: Read a file in Swift
subtitle: Foundation file APIs
logo: { src: /assets/logos/swift.svg }
category: C-like
layout: snippet
parent: /swift
description: 'Use `try String(contentsOfFile: "notes.txt", encoding: .utf8)` to read a Swift text file, then handle failure with `do/catch`.'
last_verified_with: "Swift 6.4.2."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
fragments:
  - "Foundation"
  - "contentsOfFile:"
  - "encoding: .utf8"
  - "String("
  - "notes.txt"
  - "do {"
  - "try"
  - "catch {"
  - "try?"
  - "URL("
  - "contentsOf:"
  - "print(text)"
  - "let url"
  - "Read failed"
links:
  - title: Foundation
    url: https://developer.apple.com/documentation/foundation/
  - title: Error Handling
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/errorhandling/
  - title: Swift cheatsheet
    url: ./swift
---

## Reading text
<!-- {: .-snippets} -->

### Read a whole file
<!-- {: .-snippet} -->

```swift
import Foundation

let text = try String(
  contentsOfFile: "notes.txt",
  encoding: .utf8
)

print(text)
```
<!-- {: data-highlight="contentsOfFile:"} -->

**Loads all text.** `String(contentsOfFile:encoding:)` reads the file into memory. See [Foundation](https://developer.apple.com/documentation/foundation/).

### Handle errors
<!-- {: .-snippet} -->

```swift
import Foundation

do {
  let text = try String(
    contentsOfFile: "notes.txt",
    encoding: .utf8
  )
  print(text)
} catch {
  print("Read failed: \(error)")
}
```
<!-- {: data-highlight="try; catch"} -->

**Catches read failures.** A missing file throws, so `catch` handles it. See [Error Handling](https://docs.swift.org/latest/documentation/the-swift-programming-language/errorhandling/).

### Read from a URL
<!-- {: .-snippet} -->

```swift
import Foundation

let url = URL(fileURLWithPath: "notes.txt")

if let text = try? String(
  contentsOf: url, encoding: .utf8
) {
  print(text)
}
```
<!-- {: data-highlight="contentsOf:"} -->

**Uses URL-based APIs.** `try?` turns a failed read into `nil`. See [Foundation](https://developer.apple.com/documentation/foundation/).
