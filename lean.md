---
title: Lean
subtitle: Interactive theorem prover
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
last_verified_with: "Lean 4.35.0."
tier: t2
fragments:
  - "def twice"
  - "#check"
  - "#eval"
  - "#print"
  - "theorem"
  - ":= by"
  - "rfl"
  - "simp"
  - "omega"
  - "induction"
  - "cases"
  - "exact"
  - "lake new"
  - "lake build"
  - "cache get"
  - "import Mathlib"
keywords: [Lean 4, Lean theorem prover, Lean tactics, lake new, Mathlib]
intro: |
  [Lean](https://lean-lang.org/) is a functional programming language and interactive theorem prover. This reference covers installation, everyday commands, proofs, and Mathlib projects.
links:
  - title: Lean documentation
    url: https://lean-lang.org/documentation/
  - title: Theorem Proving in Lean 4
    url: https://lean-lang.org/theorem_proving_in_lean4/
  - title: Functional Programming in Lean
    url: https://lean-lang.org/functional_programming_in_lean/
  - title: Natural Number Game
    url: https://adam.math.hhu.de/
---

## Getting started

### Install

```bash
curl https://elan.lean-lang.org/elan-init.sh -sSf | sh
source "$HOME/.elan/env"
```

The [Lean 4 extension](https://marketplace.visualstudio.com/items?itemName=leanprover.lean4) sets up Lean inside VS Code. For a terminal setup, install `elan`; it adds `lean` and `lake` to your PATH.

See: [Install Lean](https://lean-lang.org/install/)

### Create a project

```bash
lake new my-proof
# creates lakefile.toml, lean-toolchain, Main.lean

cd my-proof
lake build
```

Open the project folder in VS Code, not a single file, so the editor can find the toolchain.

See: [Installing Lean](https://lean-lang.org/install/manual)

## Essentials

### State a theorem

![The Lean Infoview beside a theorem, showing one goal: 1 = 1](/assets/illustrations/lean-infoview.svg "The Infoview shows what is left to prove at the cursor.")
<!-- {: .-figure } -->

```text
theorem one_eq_one : 1 = 1 := by
  rfl
```
<!-- {: data-highlight="theorem"} -->

`theorem` takes a name and a claim. `by` starts a tactic proof, and `rfl` proves any goal shaped like `a = a`. With the cursor inside the proof, the Infoview shows `⊢ 1 = 1`.

See: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)

### Check a type

```text
#check Nat.add
-- Nat.add : Nat → Nat → Nat

#check (2 + 2)
-- 2 + 2 : Nat
```
<!-- {: data-highlight="#check"} -->

`#check` prints a term and its type without evaluating it. Hover the same term in VS Code for the same information.

See: [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/)

### Evaluate an expression

```text
#eval 2 + 2
-- 4

#eval (List.range 5).sum
-- 10
```
<!-- {: data-highlight="#eval"} -->

`#eval` runs an expression and prints its result, including `IO` actions. It is the quickest way to test a function.

See: [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/)

### Print a definition

```text
def twice (n : Nat) : Nat := n + n

#print twice
-- def twice : Nat → Nat :=
-- fun n => n + n
```
<!-- {: data-highlight="#print"} -->

`#print` shows the type and body of a definition, which is useful when notation hides what Lean really built.

See: [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/)

### Simplify a goal

```text
theorem add_zero (n : Nat) : n + 0 = n := by
  simp
```
<!-- {: data-highlight="simp"} -->

`simp` rewrites the goal with the standard simp lemmas and closes it when no goals remain. `simp?` reports which lemmas it used.

See: [The Simplifier](https://lean-lang.org/doc/reference/latest/The-Simplifier/)

### Build and run

```bash
lake build
lake exe my-proof
```
<!-- {: data-highlight="lake build; lake exe"} -->

`lake build` builds the default target and everything it imports. `lake exe my-proof` runs that executable, which prints `Hello, world!` in a new project.

See: [Lake](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/)

## Definitions
<!-- {: .-three-column} -->

### Define a function

```text
def twice (n : Nat) : Nat := n + n

#eval twice 3
-- 6
```
<!-- {: data-highlight="def"} -->

`def` introduces a function. Read `n : Nat` as "`n` has type `Nat`"; the expression after `:=` is the result.

See: [Getting to Know Lean](https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/)

### Pattern match

```text
def isZero : Nat → Bool
  | 0 => true
  | _ + 1 => false
```
<!-- {: data-highlight="| 0 => true; | _ + 1 => false"} -->

Each `|` line is an equation. Lean tries the equations from top to bottom, so put the specific case first.

See: [Getting to Know Lean](https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/)

### Define a structure

```text
structure Point where
  x : Int
  y : Int
deriving Repr

#eval ({ x := 1, y := 2 } : Point)
-- { x := 1, y := 2 }
```
<!-- {: data-highlight="structure"} -->

A structure groups named fields. `deriving Repr` lets `#eval` print the value while you learn.

See: [Structures and Records](https://lean-lang.org/theorem_proving_in_lean4/Structures-and-Records/)

## Proofs

### Rewrite a goal

```text
example (a b : Nat) (h : a = b) :
    a + 1 = b + 1 := by
  rw [h]
```
<!-- {: data-highlight="rw [h]"} -->

`rw [h]` replaces every `a` with `b` using the hypothesis `h`, then closes the goal when both sides match.

See: [Quantifiers and Equality](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/)

### Prove by induction

```text
theorem len_append (xs ys : List Nat) :
    (xs ++ ys).length =
      xs.length + ys.length := by
  induction xs with
  | nil => simp
  | cons x xs ih =>
    simp [ih]
    omega
```
<!-- {: data-highlight="induction"} -->

`induction xs with` splits the proof into a `nil` case and a `cons` case. In the `cons` case, `ih` is the claim for the smaller list `xs`.

See: [Induction and Recursion](https://lean-lang.org/theorem_proving_in_lean4/Induction-and-Recursion/)

### Do arithmetic

```text
example (n : Nat) : n + 2 = 2 + n := by
  omega
```
<!-- {: data-highlight="omega"} -->

`omega` decides linear arithmetic over `Nat` and `Int`, including goals that `simp` leaves behind.

See: [Tactic reference](https://lean-lang.org/doc/reference/latest/Tactic-Proofs/Tactic-Reference/#omega)

### Prove a conjunction

```text
example (p q : Prop) (hp : p) (hq : q) :
    p ∧ q := by
  constructor
  · exact hp
  · exact hq
```
<!-- {: data-highlight="constructor"} -->

`constructor` splits the goal into its parts; `exact` closes each part with a hypothesis. The `·` bullets keep each subgoal separate.

See: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)

### Unpack a hypothesis

```text
example (p q : Prop) (h : p ∧ q) : q := by
  cases h with
  | intro hp hq => exact hq
```
<!-- {: data-highlight="cases h with"} -->

`cases` splits a hypothesis into the parts it contains, and `exact` closes the goal with the part you need.

See: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)

## Mathlib
<!-- {: .-one-column} -->

### Create a Mathlib project

```bash
lake +leanprover-community/mathlib4:lean-toolchain \
  new my-proof math
```
<!-- {: data-highlight="math"} -->

The trailing `math` adds Mathlib as a dependency. The toolchain follows Mathlib's own `lean-toolchain`, so the versions match.

See: [Lean projects](https://leanprover-community.github.io/install/project.html)

### Download the cache

```bash
cd my-proof
lake update
lake exe cache get
```
<!-- {: data-highlight="cache get"} -->

`lake update` resolves dependencies. `lake exe cache get` downloads precompiled Mathlib proofs, so the first build takes minutes instead of hours.

See: [Lean projects](https://leanprover-community.github.io/install/project.html)

### Import Mathlib

```text
import Mathlib

example : 2 + 2 = 4 := by
  norm_num
```
<!-- {: data-highlight="import Mathlib"} -->

`import Mathlib` loads the whole library. `norm_num` proves numeric goals; real projects import narrower modules so builds stay fast.

See: [Mathlib documentation](https://leanprover-community.github.io/mathlib4_docs/)

### Update Mathlib

```bash
lake update
```
<!-- {: data-highlight="lake update"} -->

After you copy Mathlib's `lean-toolchain` into your project, `lake update` fetches the matching Lean, Mathlib, and cache.

See: [Lean projects](https://leanprover-community.github.io/install/project.html)
