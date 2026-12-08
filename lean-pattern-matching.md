---
title: How to pattern match in Lean 4
link_title: Pattern match in Lean
subtitle: Equations on values
description: 'Write equations under the type, as in `def isZero : Nat → Bool` then `| 0 => true`, and Lean tries them from top to bottom.'
layout: snippet
parent: /lean
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Lean 4.35.0."
links:
  - title: Getting to Know Lean
    url: https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/
  - title: Lean cheatsheet
    url: /lean
---

## Matching values
<!-- {: .-snippets} -->

### Match numbers
<!-- {: .-snippet} -->

```text
def isZero : Nat → Bool
  | 0 => true
  | _ + 1 => false
```
<!-- {: data-highlight="| 0 => true; | _ + 1 => false"} -->

**Tries equations in order.** Put the specific case before the successor pattern so `0` matches first. See [Getting to Know Lean](https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/).

### Match a list
<!-- {: .-snippet} -->

```text
def headOrZero : List Nat → Nat
  | [] => 0
  | x :: _ => x

#eval headOrZero [3, 2]
-- 3
```
<!-- {: data-highlight="x :: _"} -->

**Matches a list shape.** `[]` is the empty list; `x :: _` binds the head and ignores the tail. See [Getting to Know Lean](https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/).

### Match inside a function
<!-- {: .-snippet} -->

```text
def describe (n : Nat) : String :=
  match n with
  | 0 => "zero"
  | 1 => "one"
  | _ => "many"

#eval describe 1
-- "one"
```
<!-- {: data-highlight="match n with"} -->

**Matches an expression.** `match` works anywhere a value is expected, not only in a function header. See [Getting to Know Lean](https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/).
