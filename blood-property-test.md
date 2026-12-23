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
<!-- {: data-highlight="(seed: u64, mut random: std.Tape)"} -->

**Checks a rule over inputs.** Each `seed` starts a deterministic stream (`std.Tape`); `random.pick(1000)` generates values below 1000, and `blood test` sweeps seeds. See [Testing guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md).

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

#### Output

```text
fits (depth 0, Direct) vm
  original: bt1_4_fits_0_535
  shrink: 14/192 probes
  reduced: bt1_4_fits_0_1
```

#### Replay

```sh
blood test \
  --replay bt1_4_fits_0_535 \
  --engine vm
```

**Shrinks the failing input.** A failing case reduces to a smaller input and prints a `--replay` command; `--engine vm` runs Blood's interpreter. See [Testing guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/testing.md).
