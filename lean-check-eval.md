---
title: How to inspect Lean 4 code with #check and #eval
link_title: Inspect Lean code
subtitle: Types, values, bodies
description: "Run `#check Nat.add` to print a term's type, `#eval 2 + 2` to evaluate an expression, and `#print twice` to show the body of a definition."
layout: snippet
parent: /lean
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Lean 4.35.0."
links:
  - title: Interacting with Lean
    url: https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/
  - title: Lean cheatsheet
    url: /lean
---

## Inspecting code
<!-- {: .-snippets} -->

### Check a type
<!-- {: .-snippet} -->

```text
#check Nat.add
-- Nat.add : Nat → Nat → Nat

#check (2 + 2)
-- 2 + 2 : Nat
```
<!-- {: data-highlight="#check"} -->

**Prints a term's type.** `#check` does not run the term; hover it in VS Code for the same detail. See [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/).

### Evaluate a value
<!-- {: .-snippet} -->

```text
def twice (n : Nat) : Nat := n + n

#eval twice 3
-- 6
```
<!-- {: data-highlight="#eval"} -->

**Runs the expression.** `#eval` prints the result, including `IO` actions, and is the quickest way to test a function. See [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/).

### Print a definition
<!-- {: .-snippet} -->

```text
def twice (n : Nat) : Nat := n + n

#print twice
-- def twice : Nat → Nat :=
-- fun n => n + n
```
<!-- {: data-highlight="#print"} -->

**Shows the definition.** `#print` reveals the type and body that notation hides, which helps when a proof talks about a definition. See [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/).
