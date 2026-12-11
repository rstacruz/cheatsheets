---
title: How to prove 1 = 1 in Lean 4
link_title: Prove 1 = 1 in Lean
subtitle: Smallest Lean proof
description: 'Use `theorem one_eq_one : 1 = 1 := by rfl` to prove a reflexive equality; `decide` and `simp` also close the same goal.'
layout: snippet
parent: /lean
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Lean 4.35.0."
links:
  - title: Propositions and Proofs
    url: https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/
  - title: Lean cheatsheet
    url: /lean
---

## Proving 1 = 1
<!-- {: .-snippets} -->

### Close with rfl
<!-- {: .-snippet} -->

```text
theorem one_eq_one : 1 = 1 := by
  rfl
```
<!-- {: data-highlight="rfl"} -->

**Proves an equality to itself.** `rfl` closes any goal shaped like `a = a`. See [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/).

### Let Lean decide
<!-- {: .-snippet} -->

```text
example : 1 = 1 := by
  decide
```
<!-- {: data-highlight="decide"} -->

**Computes the answer.** `decide` evaluates a computable goal and closes it when the answer is true. See [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/).

### Simplify the goal
<!-- {: .-snippet} -->

```text
example : 1 = 1 := by
  simp
```
<!-- {: data-highlight="simp"} -->

**Rewrites until it closes.** `simp` normalises both sides and finishes the goal. See [The Simplifier](https://lean-lang.org/doc/reference/latest/The-Simplifier/).
