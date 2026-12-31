---
title: How to run tasks concurrently in Blood
link_title: Concurrent tasks in Blood
subtitle: Scoped tasks and races
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "`all { 2u64 * 3, 4u64 + 5 }` joins tasks, `race { ... }` takes the first result, and `with_timeout(...)` caps a block."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: Concurrency guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md
  - title: Tasks source
    url: https://github.com/anomalyco/blood/blob/dev/std/tasks.blood
---

## Run tasks concurrently
<!-- {: .-snippets} -->

### Join with all
<!-- {: .-snippet} -->

#### all_tests.blood

```blood
test "all joins two arms" {
    provide { std.tasks.Tasks.Deterministic } {
        let (a, b) = all { 2u64 * 3, 4u64 + 5 }
        assert a + b == 15
    }
}
```
<!-- {: data-highlight="all {"} -->

**Joins every arm.** `provide` installs `std.tasks.Tasks.Deterministic`, so tests avoid real scheduling; `all` joins each arm (branch) into a tuple, cancelling siblings on failure. See [Concurrency guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md).

### Race two arms
<!-- {: .-snippet} -->

#### race_tests.blood

```blood
test "faster replica wins" {
    provide { std.tasks.Tasks.Deterministic } {
        let d1 = std.time.millis(40)
        let d2 = std.time.millis(10)
        let w = race {
            {
                std.tasks.sleep(d1)?
                "slow"
            },
            {
                std.tasks.sleep(d2)?
                "fast"
            },
        }
        assert w == "fast"
    }
}
```
<!-- {: data-highlight="race {"} -->

**First wins.** `std.tasks.Tasks.Deterministic` runs lightweight tasks (fibers) in Blood's VM (interpreter); sleeps are virtual, `?` propagates failures; `race` returns one arm and cancels others. See [Concurrency guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md).

### Set a timeout
<!-- {: .-snippet} -->

#### timeout_tests.blood

```blood
fn quick() -> u64 needs { std.tasks.Tasks } {
    try {
        with_timeout(std.time.seconds(1)) {
            std.tasks.sleep(std.time.millis(10))?
            42u64
        }
    } catch {
        std.tasks.Timeout {} => 0,
        std.tasks.Cancelled {} => 0,
    }
}

test "returns before timeout" {
    provide { std.tasks.Tasks.Deterministic } {
        assert quick() == 42
    }
}
```
<!-- {: data-highlight="with_timeout(std.time.seconds(1))"} -->

**Caps time.** `needs { std.tasks.Tasks }` declares the task service; `with_timeout` cancels and joins the block, failing `std.tasks.Timeout`; `Cancelled` comes from a parent scope. See [Concurrency guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/concurrency.md).
