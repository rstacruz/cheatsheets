---
title: How to use async await in Swift
link_title: Use async await in Swift
subtitle: Suspending and concurrent tasks
logo: { src: /assets/logos/swift.svg }
category: C-like
layout: snippet
parent: /swift
description: 'Use `await load()` to call a Swift `async` function, `Task.sleep(for:)` to suspend, and `async let` to start work in parallel.'
last_verified_with: "Swift 6.4.2."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
fragments:
  - "async"
  - "await"
  - "func load()"
  - "Task {"
  - "print(await"
  - "Task.sleep(for:"
  - ".milliseconds("
  - ".seconds("
  - "async let"
  - "ready"
  - "done"
  - "let first"
  - "let second"
links:
  - title: Concurrency
    url: https://docs.swift.org/latest/documentation/the-swift-programming-language/concurrency/
  - title: Task
    url: https://developer.apple.com/documentation/swift/task
  - title: Swift cheatsheet
    url: ./swift
---

## Async tasks
<!-- {: .-snippets} -->

### Await a suspending call
<!-- {: .-snippet} -->

```swift
func load() async -> String {
  try? await Task.sleep(for: .milliseconds(1))
  return "ready"
}

Task {
  print(await load())
}
```
<!-- {: data-highlight="async; await"} -->

**Suspends cleanly.** `async` marks work that may pause; `await` yields at the call site. See [Concurrency](https://docs.swift.org/latest/documentation/the-swift-programming-language/concurrency/).

### Start work in parallel
<!-- {: .-snippet} -->

```swift
func load() async -> String { "ready" }

async let first = load()
async let second = load()

print(await first)
print(await second)
```
<!-- {: data-highlight="async let"} -->

**Runs tasks concurrently.** Both children start before either `await` is reached. See [Concurrency](https://docs.swift.org/latest/documentation/the-swift-programming-language/concurrency/).

### Sleep without blocking
<!-- {: .-snippet} -->

```swift
Task {
  try? await Task.sleep(for: .seconds(1))
  print("done")
}
```
<!-- {: data-highlight="Task.sleep(for:"} -->

**Suspends a task.** `Task.sleep(for:)` accepts a `Duration` instead of blocking a thread. See [Concurrency](https://docs.swift.org/latest/documentation/the-swift-programming-language/concurrency/).
