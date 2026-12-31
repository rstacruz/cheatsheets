---
title: How to prove Rattle arithmetic and indexing
link_title: Rattle arithmetic proofs
subtitle: Overflow, bounds and NaN
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: certificate }
description: "Add `requires` bounds or use `wrapping_add` and `MaybeNan` to discharge Rattle's overflow, division, index, cast, and float proof goals."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-27
links:
  - title: Operators guide
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#operators-need-proofs
  - title: Clause reference
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#operators-need-a-proof
---

## Prove operations
<!-- {: .-snippets} -->

### Require the bound
<!-- {: .-snippet} -->

```rattle
#[total]
pub fn first(xs: &[u8]) -> u8
    requires { length xs.now > 0 }
{
    xs[0]
}
```
<!-- {: data-highlight="length xs.now > 0"} -->

**Give an index a bound.** `xs[0]` creates `0 < length xs.now` as a goal; `requires` makes the caller prove it. No run-time check. See [Operators guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#operators-need-proofs).

### Wrap on purpose
<!-- {: .-snippet} -->

```rattle
let next = count.wrapping_add(1);
```
<!-- {: data-highlight="wrapping_add"} -->

**Choose wrapping explicitly.** `wrapping_add`, `wrapping_sub`, and `wrapping_mul` wrap modulo the integer width and remove the overflow goal. See [Operators](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#operators-need-a-proof).

### Divide safely
<!-- {: .-snippet} -->

```rattle
#[total]
pub fn ratio(a: u8, b: u8) -> u8
    requires { b > 0 }
{
    a / b
}
```
<!-- {: data-highlight="a / b"} -->

**Division needs a nonzero divisor.** The quotient must fit too. Add a `requires` bound or check the divisor first. Nothing checks at run time. See [Operators](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#operators-need-a-proof).

### Allow NaNs
<!-- {: .-snippet} -->

```rattle
use core::num::MaybeNan;

let a = MaybeNan::new(a);
let b = MaybeNan::new(b);
let c = MaybeNan::new(c);
let d = b * b - MaybeNan::new(4.0) * a * c;
```
<!-- {: data-highlight="MaybeNan::new"} -->

**Use `MaybeNan` for NaN.** Plain `f32` and `f64` operators need a non-NaN proof; `MaybeNan<f64>` permits NaN and has no such goal. See [MaybeNan example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/quadratic/roots/src/lib.rt).

### Check the cast
<!-- {: .-snippet} -->

```rattle
#[total]
pub fn low(n: u16) -> u8
    requires { n ≤ 255 }
{
    n as u8
}
```
<!-- {: data-highlight="n as u8"} -->

**Casts must fit the target.** `n as u8` asks for a proof that `n` fits; add a `requires` bound such as `n ≤ 255`. See [Operators](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#operators-need-a-proof).
