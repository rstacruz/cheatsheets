---
title: How to prove a theorem by induction in Lean 4
link_title: Prove by induction
subtitle: Base case and step
description: 'Use `induction xs with | nil => ... | cons x xs ih => ...`; the `ih` hypothesis is the claim for the smaller value.'
layout: snippet
parent: /lean
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Lean 4.35.0."
links:
  - title: Induction and Recursion
    url: https://lean-lang.org/theorem_proving_in_lean4/Induction-and-Recursion/
  - title: Lean cheatsheet
    url: /lean
---

## Proving by induction
<!-- {: .-snippets} -->

### Prove over a list
<!-- {: .-snippet} -->

```text
def total : List Nat → Nat
  | [] => 0
  | x :: xs => x + total xs

theorem total_append (xs ys : List Nat) :
    total (xs ++ ys) =
      total xs + total ys := by
  induction xs with
  | nil => simp [total]
  | cons x xs ih =>
    simp [total, ih]
    omega
```
<!-- {: data-highlight="induction xs with"} -->

**Proves the base and step.** `nil` is the base case; in `cons`, `ih` is the claim for `xs`. See [Induction and Recursion](https://lean-lang.org/theorem_proving_in_lean4/Induction-and-Recursion/).

### Prove over a number
<!-- {: .-snippet} -->

```text
def double : Nat → Nat
  | 0 => 0
  | n + 1 => double n + 2

theorem double_eq (n : Nat) :
    double n = 2 * n := by
  induction n with
  | zero => rfl
  | succ n ih =>
    simp [double, ih]
    omega
```
<!-- {: data-highlight="| succ n ih =>"} -->

**Uses the induction hypothesis.** The `succ` case assumes `ih`, the claim for `n`, and proves it for `n + 1`. See [Induction and Recursion](https://lean-lang.org/theorem_proving_in_lean4/Induction-and-Recursion/).
