---
title: How to simplify goals with simp in Lean 4
link_title: Simplify goals with simp
subtitle: Rewrite until solved
description: 'Call `simp` to rewrite a goal with the standard lemmas, or pass local facts such as `simp [h]` to add them to the rewrite set.'
layout: snippet
parent: /lean
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Lean 4.35.0."
links:
  - title: The Simplifier
    url: https://lean-lang.org/doc/reference/latest/The-Simplifier/
  - title: Lean cheatsheet
    url: /lean
---

## Simplifying goals
<!-- {: .-snippets} -->

### Close a goal
<!-- {: .-snippet} -->

```text
theorem add_zero (n : Nat) :
    n + 0 = n := by
  simp
```
<!-- {: data-highlight="simp"} -->

**Rewrites and closes.** `simp` applies the standard simp lemmas until the goal is solved. See [The Simplifier](https://lean-lang.org/doc/reference/latest/The-Simplifier/).

### Add a local fact
<!-- {: .-snippet} -->

```text
example (n : Nat) (h : n = 5) :
    n + 0 = 5 := by
  simp [h]
```
<!-- {: data-highlight="simp [h]"} -->

**Adds a rewrite rule.** `simp [h]` uses `h` alongside the default lemmas. See [The Simplifier](https://lean-lang.org/doc/reference/latest/The-Simplifier/).

### Simplify a hypothesis
<!-- {: .-snippet} -->

```text
example (n : Nat) (h : n + 0 = 3) :
    n = 3 := by
  simp at h
  exact h
```
<!-- {: data-highlight="simp at h"} -->

**Rewrites a hypothesis.** `simp at h` simplifies `h` in place; `exact` then closes the goal with it. See [The Simplifier](https://lean-lang.org/doc/reference/latest/The-Simplifier/).
