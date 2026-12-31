---
title: How to prove a loop invariant in Rattle
link_title: Rattle loop invariant
subtitle: Loop invariants and measures
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: certificate }
description: "State a loop invariant in `proofs/Invariants.antt`, use `now.x-iterator` for a `for` loop, and add a decreasing `loop-i-measure` for a `while`."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-27
links:
  - title: Loop reference
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-loop
  - title: Rattle skill
    url: https://github.com/anthropics/rattle/blob/main/skills/rattle/SKILL.md
---

## Prove loops
<!-- {: .-snippets} -->

### Write the function
<!-- {: .-snippet} -->

```rattle
#[total]
pub fn small(items: &[u32], limit: u32)
    -> Vec<u32>
    ensures {
        result ≡ specs.below limit items.now
    }
{
    let mut kept = Vec::new();
    for &x in items {
        if x < limit {
            kept.push(x);
        }
    }
    kept
}
```
<!-- {: data-highlight="for &x in items"} -->

**Loop over the slice.** `for &x in items` borrows the list to read; the spec says the result is every element under `limit`. See [Guide: contracts](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts).

### Define the spec
<!-- {: .-snippet} -->

```antt
abbrev pub below : ℕ → List ℕ → List ℕ
below _ [] = []
below lim (x ∷ rest) =
  cond (ltb x lim) [ x ] [] ++ below lim rest
```
<!-- {: data-highlight="abbrev pub below"} -->

**Write a recursive spec.** Import `ℕ` (`Prim.Native.Nat`), `ltb` (`native.Bool`), `cond` (`std.Bool`), and `List` (`std.List`); an AnTT `abbrev` lets tactics unfold it. See [Lemmas reference](https://github.com/anthropics/rattle/blob/main/skills/rattle/references/lemmas.md).

### State the invariant
<!-- {: .-snippet} -->

#### proofs/Invariants.antt

```antt
from RattleGenerated.Prelude use ThisTarget
mod invariants ⦃this_target : ThisTarget⦄ where

from Rattle.sift.crate.given use small-given
from Rattle.sift.specs use below

abbrev pub small {𝓁} : small-given {𝓁, _}
small = record {
  loop-x = λ now.
    now.kept ++ below now.limit now.x-iterator
      ≡ below now.limit now.items.now;
}
```
<!-- {: data-highlight="loop-x"} -->

**File the loop under `small`.** `proofs/Invariants.antt` keeps one record per function; `loop-x` holds the `for x in` invariant and `now.x-iterator` is what remains. See [Rattle skill](https://github.com/anthropics/rattle/blob/main/skills/rattle/SKILL.md#invariants).

### Add a measure
<!-- {: .-snippet} -->

#### proofs/Invariants.antt

```antt
from RattleGenerated.Prelude use ThisTarget
mod invariants ⦃this_target : ThisTarget⦄ where

from Rattle.sift.crate.given use find-given
from Prim.Native.Nat use ℕ
from native.List use get_elem?, length

abbrev pub find {𝓁} : find-given {𝓁, _}
find = record {
  loop-i = λ now. (j : ℕ) → j < now.i
    → get_elem? now.items.now j ≢ Some now.key;
  loop-i-measure = λ now.
    length now.items - now.i;
}
```
<!-- {: data-highlight="loop-i-measure"} -->

**`while` needs a decreasing measure.** `find` scans `items`; total `while` and `loop` need `LOOP-measure`; `for` rarely does. Label loops (`'scan: while`) to name them. See [Loop reference](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-loop).

### Check the goal
<!-- {: .-snippet} -->

```sh
bazel run //sift:sift.dev
```
<!-- {: data-highlight="sift.dev"} -->

**Use `.dev` while proving.** It rechecks only what changed and prints open goals; a normal `bazel build` is needed for a verdict. See [Rattle skill](https://github.com/anthropics/rattle/blob/main/skills/rattle/SKILL.md#the-loop).
