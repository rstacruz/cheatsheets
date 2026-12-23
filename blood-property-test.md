---
title: How to write a property-based test in Blood
link_title: Property tests in Blood
subtitle: Generated test inputs
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Add `(seed: u64, mut random: std.Tape)` and draw inputs with `random.pick(1000)`; a failure shrinks to a small case and prints a replay token."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: Testing guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md
  - title: Verify package
    url: https://github.com/anomalyco/blood/tree/dev/pkg/verify
---

## Test generated inputs
<!-- {: .-snippets} -->

### Add a property test
<!-- {: .-snippet} -->

#### page_count_tests.blood

```blood
fn page_count(rows: u64) -> u64 {
    (rows + 24) / 25
}

test "fits" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert page_count(rows) * 25 >= rows
}
```
<!-- {: data-highlight="random.pick(1000)"} -->

**Runs multiple seeds.** `random.pick(1000)` draws a `u64` below 1000; `blood test` runs the seeded test over several seeds. See [Testing guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md).

### Shrink a failure
<!-- {: .-snippet} -->

#### shrink_tests.blood

```blood
fn page_count(rows: u64) -> u64 { rows / 25 }

test "fits" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert page_count(rows) * 25 >= rows
}
```

**Shrinks the failing input.** A failed assertion shrinks the case to a small input and prints a replay token. See [Testing guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md).
