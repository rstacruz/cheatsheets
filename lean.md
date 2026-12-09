---
title: Lean
subtitle: Interactive theorem prover
category: Others
logo: { src: /assets/logos/lean.svg }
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
  - "Prop"
  - "Eq.refl"
  - "inductive"
  - "intro"
  - "calc"
  - "lake new"
  - "lake build"
  - "import Mathlib"
keywords: [Lean 4, Lean theorem prover, Lean tactics, Prop, lake new, Mathlib]
intro: |
  [Lean](https://lean-lang.org/) is a functional programming language and interactive theorem prover. This reference covers installation, definitions, proofs, inspection commands, and Mathlib projects.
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

### Build and run

```bash
lake build
lake exe my-proof
```
<!-- {: data-highlight="lake build; lake exe"} -->

`lake build` builds the default target and everything it imports. `lake exe my-proof` runs that executable, which prints `Hello, world!` in a new project.

See: [Lake](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/)

## Essentials

### Define with def

![Syntax breakdown of a definition, underlining the name, input type, result type, and body](/assets/illustrations/lean-def-anatomy.svg)
<!-- {: .-figure } -->

#### A function

```text
def twice (n : Nat) : Nat := n + n
```
<!-- {: data-highlight="def"} -->

#### A value

```text
def answer : Nat := 42
```
<!-- {: data-highlight="def"} -->

`def` binds a name to a value or a function. The part before `:=` is the type; `:=` introduces the body. `n : Nat` reads "`n` has type `Nat`".

See: [Getting to Know Lean](https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/)

### State a theorem

![Syntax breakdown of a theorem: theorem is the keyword, one_eq_one is the name, 1 = 1 is the claim, and by rfl is the proof](/assets/illustrations/lean-theorem-anatomy.svg)
<!-- {: .-figure } -->

#### A named theorem

```text
theorem one_eq_one : 1 = 1 := by rfl
```
<!-- {: data-highlight="theorem"} -->

#### An anonymous example

```text
example : 1 = 1 := by rfl
```
<!-- {: data-highlight="example"} -->

`theorem` names a claim; `example` proves one without a name. `by` starts a proof, and each step works on the goal. `rfl` closes goals of the form `a = a`.

See: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)

### Read the Infoview

![The Lean Infoview beside a theorem, showing one goal: 1 = 1](/assets/illustrations/lean-infoview.svg)
<!-- {: .-figure } -->

```text
1 goal
⊢ 1 = 1
```
<!-- {: data-highlight="⊢"} -->

The Infoview is the panel beside the file. It shows what you know and what you still need to prove at the cursor. The sideways T (`⊢`) marks the goal: everything after it is what is left to prove.

See: [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/)

## Inspect code
<!-- {: .-three-column} -->

### Check a type

#### A function

```text
#check Nat.add
-- Nat.add : Nat → Nat → Nat
```
<!-- {: data-highlight="#check"} -->

#### A proposition

```text
#check (1 = 1)
-- 1 = 1 : Prop
```
<!-- {: data-highlight="#check"} -->

`#check` prints a term and its type without evaluating it. Hover the same term in VS Code for the same information.

See: [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/)

### Evaluate an expression

#### Arithmetic

```text
#eval 2 + 2
-- 4
```
<!-- {: data-highlight="#eval"} -->

#### A list

```text
#eval (List.range 5).sum
-- 10
```
<!-- {: data-highlight="#eval"} -->

`#eval` runs an expression and prints its result, including `IO` actions. It is the quickest way to test a function.

See: [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/)

### Print a definition

#### A function

```text
def twice (n : Nat) : Nat := n + n
```

#### Its definition

```text
#print twice
-- def twice : Nat → Nat :=
-- fun n => n + n
```
<!-- {: data-highlight="#print"} -->

`#print` shows the type and body of a definition, which is useful when notation hides what Lean really built.

See: [Interacting with Lean](https://lean-lang.org/doc/reference/latest/Interacting-with-Lean/)

## Definitions
<!-- {: .-three-column} -->

### Pattern match

```text
def isZero : Nat → Bool
  | 0 => true
  | _ + 1 => false
```
<!-- {: data-highlight="| 0 => true; | _ + 1 => false"} -->

Each `|` line is an equation. Lean tries them from top to bottom; `_ + 1` matches any `Nat` above zero, so `0` must come first.

See: [Getting to Know Lean](https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/)

### Define a structure

#### The type

```text
structure Point where
  x : Int
  y : Int
deriving Repr
```
<!-- {: data-highlight="structure"} -->

#### A value

```text
#eval ({ x := 1, y := 2 } : Point)
-- { x := 1, y := 2 }
```

A structure groups named fields. `deriving Repr` lets `#eval` print the value while you learn.

See: [Structures and Records](https://lean-lang.org/theorem_proving_in_lean4/Structures-and-Records/)

### Define an inductive type

#### The type

```text
inductive Color where
  | red
  | green
  | blue
deriving Repr
```
<!-- {: data-highlight="inductive"} -->

#### A value

```text
#eval Color.red
-- Color.red
```

An inductive type lists its constructors; each constructor is a value of the type. `deriving Repr` prints them.

See: [Inductive Types](https://lean-lang.org/theorem_proving_in_lean4/Inductive-Types/)

## Proofs

### Proofs are values

![Syntax breakdown of the proof line, underlining p as a proposition, hp as a proof, and hp as the returned proof](/assets/illustrations/lean-proofs-are-values.svg)
<!-- {: .-figure } -->

#### A proof is a value

```text
example (p : Prop) (hp : p) : p := hp
```
<!-- {: data-highlight="Prop"} -->

#### A proof term

```text
theorem one_eq_one' : 1 = 1 := Eq.refl 1
```
<!-- {: data-highlight="Eq.refl"} -->

A proposition is a type; a proof is a value of that type. Here `hp : p` is a proof of `p`, and returning it proves `p`. `Eq.refl 1` is the term that `rfl` builds.

See: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)

### Rewrite a goal

![The hypothesis h : a = b says a and b are two names for the same number; rw [h] rewrites the goal a + 1 = b + 1 to b + 1 = b + 1, whose two sides are identical](/assets/illustrations/lean-rewrite.svg)
<!-- {: .-figure } -->

#### Replace a with b

```text
example (a b : Nat) (h : a = b) :
    a + 1 = b + 1 := by
  rw [h]
```
<!-- {: data-highlight="rw [h]"} -->

#### Replace b with a

```text
example (a b : Nat) (h : a = b) :
    a + 1 = b + 1 := by
  rw [← h]
```
<!-- {: data-highlight="rw [← h]"} -->

`h : a = b` says `a` and `b` are the same number. `rw [h]` rewrites left to right, replacing `a` with `b`; `rw [← h]` rewrites right to left. Both give identical sides, so `rfl` closes it.

See: [Quantifiers and Equality](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/)

### Rewrite a hypothesis

![The hypothesis h2 : x + 1 = 4 becomes h2 : y + 1 = 4 after rw [h] at h2, while the goal y + 1 = 4 stays the same](/assets/illustrations/lean-rewrite-at.svg)
<!-- {: .-figure } -->

```text
example (x y : Nat) (h : x = y) (h2 : x + 1 = 4) :
    y + 1 = 4 := by
  rw [h] at h2
  exact h2
```
<!-- {: data-highlight="rw [h] at h2"} -->

`rw [h] at h2` rewrites inside `h2` instead of the goal: `x + 1 = 4` becomes `y + 1 = 4`, which matches the goal. `exact h2` then closes it.

See: [Quantifiers and Equality](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/)

### Simplify a goal

![The goal n + 0 = n becomes no goals after simp](/assets/illustrations/lean-simp.svg "simp rewrites until the goal closes.")
<!-- {: .-figure } -->

```text
theorem add_zero (n : Nat) : n + 0 = n := by
  simp
```
<!-- {: data-highlight="simp"} -->

`simp` rewrites the goal with the standard simp lemmas and closes it when no goals remain. `simp?` reports which lemmas it used.

See: [The Simplifier](https://lean-lang.org/doc/reference/latest/The-Simplifier/)

### Prove by induction

![The goal splits into a nil case and a cons case with ih, the claim for xs](/assets/illustrations/lean-induction.svg "One goal becomes a base case and a step with an induction hypothesis.")
<!-- {: .-figure } -->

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

## Proof patterns

### Prove an implication

![The goal p → r gains hp : p after intro hp, and the goal becomes r](/assets/illustrations/lean-intro.svg "intro moves the left side of an arrow into the context.")
<!-- {: .-figure } -->

```text
example (p q r : Prop) (h1 : p → q)
    (h2 : q → r) : p → r := by
  intro hp
  exact h2 (h1 hp)
```
<!-- {: data-highlight="intro"} -->

`intro` moves the left side of an implication into a hypothesis; `exact` applies the chain of implications to it.

See: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)

### Unpack a hypothesis

![The hypothesis h : p ∧ q becomes hp : p and hq : q after cases h with](/assets/illustrations/lean-unpack.svg "cases h with splits a hypothesis into its parts.")
<!-- {: .-figure } -->

```text
example (p q : Prop) (h : p ∧ q) : q := by
  cases h with
  | intro hp hq => exact hq
```
<!-- {: data-highlight="cases h with"} -->

`cases` splits a hypothesis into the parts it contains, and `exact` closes the goal with the part you need.

See: [Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)

### Prove a conjunction

![The goal p ∧ q splits into two goals p and q after constructor](/assets/illustrations/lean-conjunction.svg "constructor splits a conjunction into one goal per side.")
<!-- {: .-figure } -->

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

### Calculate steps

![A chain a = b, then b = c, therefore a = c](/assets/illustrations/lean-calc.svg "Each step is justified by its own proof.")
<!-- {: .-figure } -->

```text
example (a b c : Nat) (h1 : a = b)
    (h2 : b = c) : a = c := by
  calc
    a = b := h1
    _ = c := h2
```
<!-- {: data-highlight="calc"} -->

`calc` chains equalities, each step justified by its own proof. The `_` continues from the previous left-hand side.

See: [Quantifiers and Equality](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/)

## Mathlib

### Create a Mathlib project

```bash
lake +leanprover-community/mathlib4:lean-toolchain \
  new my-proof math
```
<!-- {: data-highlight="math"} -->

The trailing `math` adds Mathlib as a dependency. The toolchain follows Mathlib's own `lean-toolchain`, so the versions match.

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

### Download the cache

```bash
cd my-proof
lake update
lake exe cache get
```
<!-- {: data-highlight="cache get"} -->

`lake update` resolves dependencies. `lake exe cache get` downloads precompiled Mathlib proofs, so the first build takes minutes instead of hours.

See: [Lean projects](https://leanprover-community.github.io/install/project.html)

### Update Mathlib

```bash
lake update
```
<!-- {: data-highlight="lake update"} -->

After you change `lean-toolchain`, `lake update` re-resolves Lean and Mathlib to the matching versions.

See: [Lean projects](https://leanprover-community.github.io/install/project.html)
