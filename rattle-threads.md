---
title: How to prove Rattle threads and locks
link_title: Rattle threads and locks
subtitle: Threads and leveled locks
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: rattle }
description: "Use `thread::join` for threads that return values and `Mutex<T, Leveled>` with a total `main` to prove lock ordering and lock freedom."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-24
links:
  - title: Counter example
    url: https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/counter/src/main.rt
  - title: Threads guide
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#threads
---

## Threads and locks
<!-- {: .-snippets} -->

### Join two threads
<!-- {: .-snippet} -->

```rattle
use std::thread;

let (left, right) = thread::join(
    || 20u8 + 1,
    || 40u8 + 2,
);
```
<!-- {: data-highlight="thread::join"} -->

**Join returns both values.** `thread::join` runs two closures and returns their results; closures may borrow. Dropping a `JoinHandle` detaches the thread. See [Threads guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#threads).

### Create a leveled lock
<!-- {: .-snippet} -->

```rattle
use std::sync::{Leveled, Mutex};

let locked = Mutex::with_level(0u64);
let mut guard = locked.lock();
*guard += 1;
guard.unlock();
```
<!-- {: data-highlight="Mutex::with_level"} -->

**Levels prove lock order.** `Leveled` mutexes carry a level; take locks highest to lowest and release each guard with `unlock()`. Plain `Mutex` may deadlock. See [Counter example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/counter/src/main.rt).

### Keep calls total
<!-- {: .-snippet} -->

```text
held lock → every call must be total
main #[total] → proves deadlock freedom
JoinHandle drop → detaches the thread
Relaxed atomic → acquire or release
```
<!-- {: data-highlight="must be total"} -->

**Know the lock rules.** A held leveled guard requires total calls; only a total `main` proves deadlock freedom. Dropping a `JoinHandle` detaches the thread. See [Reference: threads](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#threads).
