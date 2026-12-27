---
title: How to write Rattle contracts
link_title: Rattle contracts
subtitle: Requires and ensures
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: certificate }
description: "Add `requires { … }` and `ensures { … }` clauses to a Rattle function, then define the vocabulary they use as `abbrev pub` in `specs/Lib.antt`."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-27
links:
  - title: Contracts guide
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts
  - title: Clause reference
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#each-clause
---

## Write contracts
<!-- {: .-snippets} -->

### Promise a result
<!-- {: .-snippet} -->

```rattle
#[total]
pub fn max(x: u8, y: u8) -> u8
    ensures { result ≡ specs.larger x y }
{
    if x < y { y } else { x }
}
```
<!-- {: data-highlight="ensures { result ≡ specs.larger x y }"} -->

**State the guarantee.** `result` names the return value; `#[total]` adds termination and no panics. Without a mark a function may panic or run forever. See [Contracts](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts).

### Define the spec
<!-- {: .-snippet} -->

```antt
from Prim.Native.Nat use ℕ
from native.Bool use ltb
from std.Bool use cond

abbrev pub larger : ℕ → ℕ → ℕ
larger x y = cond (ltb x y) y x
```
<!-- {: data-highlight="abbrev pub larger"} -->

**Write the vocabulary in AnTT.** Clauses call `specs.larger` from `specs/Lib.antt`; AnTT applies functions by spaces, not parentheses. See [Guide: contracts](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts).

### Require an input
<!-- {: .-snippet} -->

```rattle
#[total]
pub fn first(xs: &[u8]) -> u8
    requires { length xs.now > 0 }
{
    xs[0]
}
```
<!-- {: data-highlight="requires { length xs.now > 0 }"} -->

**Put preconditions on callers.** The index `xs[0]` creates a bounds goal; `requires` makes the caller prove it, and nothing checks it at run time. See [Clause reference](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#each-clause).

### Model a mutation
<!-- {: .-snippet} -->

```rattle
pub fn push(&mut self, v: T)
    ensures { self.new ≡ self.old ++ [ v ] }
```
<!-- {: data-highlight="self.new ≡ self.old ++ [ v ]"} -->

**Describe before and after.** A `&` is `x.now`; a `&mut` is `x.old` before and `x.new` after; a list appends with `++`. See [Clauses example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/by_hand/clauses/src/lib.rt).

### Name clauses
<!-- {: .-snippet} -->

```rattle
pub fn halves(n: u8) -> (u8, u8)
    requires small { n < 100 }
    ensures sum { result.0 + result.1 ≡ n }
    ensures ordered { result.0 ≤ result.1 }
{
    (n / 2, n - n / 2)
}
```
<!-- {: data-highlight="requires small; ensures sum; ensures ordered"} -->

**Name clauses to cite them.** Proofs refer to goals and facts by name; `≡` is equality, `×` is and, `⊎` is or, `→` implies. See [Each clause](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#each-clause).
