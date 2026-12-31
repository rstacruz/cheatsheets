---
title: Rattle
seo_title: Rattle cheatsheet — contracts, proofs, AnTT
description: "Rattle contracts, proofs, AnTT, Rust dialect, tests, and verified x86 builds. Reference."
subtitle: Rust-like verified language
logo: { set: icon-park-outline, name: certificate }
category: C-like
created_at: 2026-12-24
updated: 2026-12-27
last_verified_at: 2026-12-27
last_verified_with: "Rattle research preview."
tier: t1
fragments:
  - "requires { P }"
  - "ensures { Q }"
  - "#[total]"
  - "specs.larger x y"
  - "prove! { … }"
  - "grind_qf"
  - "loop-i-measure"
  - "bazel run … .dev"
  - "rattle build"
  - "--unproved"
  - "#[test]"
  - "rattle_test"
  - "dialect(Rust)"
  - "with_level"
  - "&pin mut T"
  - "Simd<T, N>"
  - "asm fn same"
keywords:
  - rattle programming language
  - rattle lang
  - anthropic rattle
  - formal verification
  - contracts
  - antt
  - proof assistant
  - rust
intro: |
  [Rattle](https://github.com/anthropics/rattle) is Anthropic's Rust-like language with contracts and proofs checked by AnTT. It proves programs down to the bytes of an x86-64 Linux executable.
links:
  - title: GitHub repository
    url: https://github.com/anthropics/rattle
  - title: Language guide
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md
  - title: Reference
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md
  - title: Threat model
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md
---

## Getting started

### First project

#### src/main.rt

```rattle
#[total]
fn main() -> u8
    ensures { result ≡ 0 }
{
    0
}
```
<!-- {: data-highlight="main()"} -->

#### BUILD.bazel

```python
load("@rattle//bazel:rules.bzl", "rattle_binary")

rattle_binary(
    name = "program",
    deps = ["@rattle//library/std"],
)
```
<!-- {: data-highlight="rattle_binary("} -->

#### Read main.rt

| Piece | Meaning |
| --- | --- |
| `#[total]` | Ends without panicking |
| `ensures { result ≡ 0 }` | Promise: `result` (the return value) is 0 |
| `≡` | Equality in AnTT, Rattle's proof language |
<!-- {: .-headers} -->

Root is `src/main.rt` or `src/lib.rt`. Outside the repo, declare `bazel_dep(name = "rattle")` and `local_path_override` in `MODULE.bazel`; use `//library/std` inside.

See: [Crate setup](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#setting-up-a-crate), [outside example](https://github.com/anthropics/rattle/blob/main/rattle/tests/outside)

### Daily commands

| Command | What it does |
| --- | --- |
| `bazel run //PACKAGE:NAME.dev` | Recheck what changed; no verdict |
| `bazel build //PACKAGE:NAME` | Prove the crate and build it |
| `bazel test //PACKAGE:NAME_test` | Run the crate's `#[test]` functions |
| `bazel run //PACKAGE:NAME.tests.dev` | Recheck tests without a verdict |
| `build/rattle build --unproved` | Build without proofs |
<!-- {: .-headers} -->

`.dev` runs print open goals and facts to paste; `-- --only PREFIX` narrows them to some functions. A normal build fails unless every proof checks.

See: [Working on a crate](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#setting-up-a-crate)

### Try an example

```sh
bazel build //examples/exprc/cli
echo '1 2 add 7 mul neg' \
  | bazel-bin/examples/exprc/cli/cli > program
chmod +x program && ./program  # prints -21
```
<!-- {: data-highlight="./program"} -->

**Runs a verified compiler.** `exprc` turns an expression into an x86 Linux executable; its contract says the emitted bytes print what the interpreter returns.

See: [Verified compiler example](https://github.com/anthropics/rattle/blob/main/rattle/examples/exprc/README.md)

### Build from source

```sh
(cd ../antt && rustup target add x86_64-unknown-linux-musl)
./bootstrap.sh
```
<!-- {: data-highlight="./bootstrap.sh"} -->

**Required for Bazel.** The `bazel` rules run `build/rattle`; run `./bootstrap.sh` once first. All `bazel` commands run from `rattle/`.

#### Requirements

- **Base:** x86-64 Linux, AVX2, 16 GiB RAM, 10 GB disk, network, `gcc`, Bazelisk as `bazel`.
- **Bootstrap:** 32 GiB RAM, `rustup`, Bash 4.4+, GNU coreutils 8.31+, sibling `../antt` and `../x86-model`.
- **Run from `rattle/`:** `./bootstrap.sh` takes 4–6 hours; rebuild with `./bootstrap.sh build/rattle`.

See: [README](https://github.com/anthropics/rattle/blob/main/rattle/README.md)

## Rust dialect

### Start without proofs

```rattle
#![dialect(Rust)]

fn normalize(word: &str) -> String {
    word.chars()
        .filter(|c| c.is_alphabetic())
        .collect::<String>()
        .to_lowercase()
}
```
<!-- {: data-highlight="#![dialect(Rust)]"} -->

**Rust syntax, memory safety.** Overflow, bad indices and shifts panic; floats may be NaN; declared types drop implicitly. No contract is needed for a safety proof.

See: [Rust dialect](https://github.com/anthropics/rattle/blob/main/rattle/tests/dialect/README.md)

### Plain Rattle vs dialect

| Behaviour | Rust dialect | Plain Rattle |
| --- | --- | --- |
| Overflow, index, shift | Panics | Proof goal |
| Float arithmetic | May be NaN | Must not be NaN |
| Declared types | Dropped like Rust | Linear (used once) unless `Drop` or `Copy` |
| Contracts | Not in `.rs`; allowed in `.rt` | `requires` / `ensures` |
<!-- {: .-headers} -->

`#![dialect(Rust)]` or a `.rs` extension opts a module in. A `.rs` cannot hold contracts; rename to `.rt` and add `#![dialect(Rust)]`.

See: [Rust dialect rules](https://github.com/anthropics/rattle/blob/main/rattle/tests/dialect/README.md)

### Add one contract

![A program in clamp.rs is memory-safe only; renamed clamp.rt with dialect(Rust) and an ensures clause, it keeps memory safety and adds a proved contract.](/assets/illustrations/rattle-dialect-step.svg "The checked-operator dialect stays; the .rt file adds the contract.")
<!-- {: .-figure } -->

```rattle
#![dialect(Rust)]

pub fn clamp(x: u8) -> u8
    ensures { result ≤ x }
{
    if x < 10 { x } else { 10 }
}
```
<!-- {: data-highlight="ensures { result ≤ x }"} -->

**Mix dialect and proof.** A contract is an `ensures` promise; `.rt` adds contracts while keeping Rust's checked operators, and the build proves both promise and memory safety.

See: [Contracts](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts)

### Rust habits that fail

```rattle
struct Token(u8);

fn make() -> u8 {
    let t = Token(1); // error: no Drop; can't leave scope
    0
}
```
<!-- {: data-highlight="let t = Token(1);"} -->

#### Other habits

| Rust habit | Rattle instead |
| --- | --- |
| Let a struct fall out of scope | `#[derive(Drop)]` or `Copy` |
| Assume `a + b` and `xs[i]` work | Prove no overflow and in bounds |
| Call `println!` in verified code | `#[unconfined]` (may do IO) or an IO contract |
| Add clauses on an impl method | Put a proof-only `ghost` member on the trait |
| Write `Some K` in a clause pattern | Write `types.K` (a constant); a bare name binds |
| Chain iterators and closures | Prefer `for` loops and `&mut` |
<!-- {: .-headers} -->

Closures that capture `&mut`, `dyn`, `Cell`, and match guards are also hard to prove; isolate them or use plain loops and generic types.

See: [Rust habits](https://github.com/anthropics/rattle/blob/main/skills/rattle/SKILL.md#rust-habits-that-fail)

### Move from Rust

![A clamp.rs file proves memory safety only; renamed clamp.rt with dialect(Rust) and #[total], it also proves no panics and termination.](/assets/illustrations/rattle-move-from-rust.svg "Rename to .rt and add #[total] to move beyond memory safety.")
<!-- {: .-figure } -->

- Keep `.rs` files as they are; Rattle proves them memory safe with no contract.
- Rename a file to `.rt` with `#![dialect(Rust)]` before adding contracts or marks like `#[total]`.
- Import `std::lang::rust::native` when a proof needs an `Eq` or `Ord` impl that obeys its laws (such as transitivity).
- A `.rs` crate root is unconfined (may exit or do any IO) and cannot hold contracts or `#[total]`.
- Plain Rattle code needs `T: Drop` to drop a generic `T`.

See: [Dialect comparison](https://github.com/anthropics/rattle/blob/main/rattle/tests/dialect/README.md)

## Contracts

### Guarantee a result

```rattle
#[total]
pub fn max(x: u8, y: u8) -> u8
    ensures { result ≡ specs.larger x y }
{
    if x < y { y } else { x }
}
```
<!-- {: data-highlight="ensures { result ≡ specs.larger x y }"} -->

**State the promise.** `result` is the return value, `≡` is equality, and `specs.larger` is defined next. `#[total]` says it ends without panicking.

See: [Contracts](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts)

### Define specs in AnTT

#### specs/Lib.antt

```antt
from Prim.Native.Nat use ℕ
from native.Bool use ltb
from std.Bool use cond

abbrev pub larger : ℕ → ℕ → ℕ
larger x y = cond (ltb x y) y x
```
<!-- {: data-highlight="abbrev pub larger"} -->

#### Reading the code

| Piece | Meaning |
| --- | --- |
| `from … use …` | Import names from a library |
| `ℕ` | Natural numbers |
| `ltb x y` | `x < y` |
| `cond b y x` | `if b then y else x` |
| `abbrev pub larger : ℕ → ℕ → ℕ` | Public spec; proofs can unfold it |
| `specs/Lib.antt` | Exports the names clauses call as `specs.NAME` |
| `specs.larger x y` | How a Rattle clause calls `larger` |
| --- | --- |
| `≡`, `≢` | Equal, not equal |
| `×`, `⊎` | And, or |
| `→` | Function type; implies in clauses |
| `(i : ℕ) → P` | For every natural number `i`, `P` |
| `⊤`, `⊥` | True, false |
<!-- {: .-headers} -->

**AnTT is Rattle's proof language.** It never runs; `.rt` clauses call `specs/Lib.antt` exports as `specs.larger` and import others with `ghost { from … use … };`.

See: [Guide: contracts](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts)

### Named clauses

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

**Callers prove `requires`; the function proves `ensures`.** Naming a clause lets proofs cite it, and callers use an `ensures` without unfolding the body.

See: [Reference: clauses](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#each-clause)

### References in clauses

```rattle
pub fn push(&mut self, v: T)
    ensures { self.new ≡ self.old ++ [ v ] }
```
<!-- {: data-highlight="self.new ≡ self.old ++ [ v ]"} -->

**Read state as snapshots.** A `&` parameter is `x.now`; a `&mut` is `x.old` before and `x.new` after. A `Vec` is a list, so `++` appends.

See: [Guide: references](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#contracts)

### Ghost inputs

```rattle
pub fn bounded(value: u8) -> u8
    ghost limit: { ℕ }
    requires { value < limit }
    ensures { result < limit }
{
    value
}
```
<!-- {: data-highlight="ghost limit: { ℕ }"} -->

**Ghost parameters are for proofs only.** They never run; a caller's `proofs/Invariants.antt` supplies the value, and the caller must prove the `requires` for it.

See: [Reference: each clause](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#each-clause)

### Invariants and models

```rattle
use std::marker::Model;

#[derive(Drop)]
pub struct Even {
    n: u8,
    ghost even: { n % 2 ≡ 0 },
}

impl Model for Even {
    ghost Value = { ℕ };
    ghost Even = { λ n. n };
}

impl Even {
    #[total]
    pub fn new() -> Even
        ensures { result ≡ 0 }
    {
        Even { n: 0 }
    }
}
```
<!-- {: data-highlight="ghost even: { n % 2 ≡ 0 }; ghost Value = { ℕ }"} -->

#### Reading the code

- `ghost` fields exist only in proofs.
- `ghost Value = { ℕ }` says contracts see an `Even` as a natural number.
- `ghost Even = { λ n. n }` defines that number from the field `n`; `λ n. n` is like `|n| n`.

**Prove invariants at construction.** Making an `Even` proves `even`; holding one assumes it. `Model` supplies the numeric view.

See: [Guide: invariants](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#invariants-and-models)

### Marks: total, panic, and IO

![Total promises an end, no panic, and no IO; never_panics promises no panic and no IO but may loop; unmarked code may panic or loop; unconfined may also do IO — and every one stays memory-safe. Unmarked code in a plain .rt crate also does no IO.](/assets/illustrations/rattle-marks.svg "All marks keep memory safety; in a plain .rt crate, unmarked code also does no IO.")
<!-- {: .-figure } -->

#### Words used here

| Word | Meaning |
| --- | --- |
| `panic` | Aborts the process immediately; it cannot be caught |
| `IO` | System calls such as `println!`, files, network, or exit |
| `ends` | Returns instead of looping forever |
| `memory-safe` | No out-of-bounds access, use-after-free, or undefined behavior |
<!-- {: .-headers} -->

#### Crate defaults and opt-outs

| Mark | Meaning |
| --- | --- |
| `#![total]`, `#![never_panics]` | Crate default for unmarked functions |
| `.rs` root or `#![dialect(Rust)]` | Crate defaults to unconfined (may do IO or exit) |
| `#[partial]` | Cancels a crate's `#![total]` |
| `total_if { P }` | Ends when `P` holds |
| `panics_only_if { P }` | If it panics, `P` holds |
| `canceled { Q }` | If an async future is dropped, `Q` holds |
<!-- {: .-headers} -->

**Pick the guarantee.** `#[total]` ends and never panics; `#[never_panics]` may loop. In plain `.rt` crates, unmarked code is memory-safe, no IO; `#[unconfined]` may do IO or exit.

See: [Reference: clauses](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#contracts)

## Proofs

### Proofs at a glance

![An open goal for max's returns clause: facts x < y and result ≡ y, goal result ≡ specs.larger x y. The tactic grind_qf closes the goal, leaving no goals.](/assets/illustrations/rattle-goal.svg "A goal is a proof obligation; a tactic is a proof step. Here elim picked max's x < y branch, and the tactic grind_qf closed the goal from the facts.")
<!-- {: .-figure } -->

#### How a proof works

- **Goal:** a proof obligation: given these facts, prove this proposition. It comes from `ensures`, an operator, or a loop invariant; the compiler names it (for example `returns`) and lists what you know, then what is left to prove.
- **Facts:** what is known at that point; `λ known.` (like `|known|`) receives them, such as `known.if-x-y.branch` (which way an `if` went).
- **Tactic:** a proof step that fills or splits a goal. `grind_qf` is a tactic: it closes a goal when the facts alone prove it by equalities, arithmetic, and case splits; `elim` splits on branches; `auto` tries goals you leave unanswered.
- **Proof:** a `record` (like an object with one field per goal); `?` leaves a hole and prints the goal for you.

#### Where files live

| Name | Holds |
| --- | --- |
| `specs/Lib.antt` | Definitions contracts use |
| `proofs/Lib.antt` | Goal proofs and default tactic |
| `Rattle.<crate>.crate.needs` | Generated goal types proofs fill |
| `Rattle.<crate>.crate.given` | Generated caller facts and invariants |
| `proofs/Invariants.antt` | Loop invariants and measures |
| `proofs/Impls.antt` | Laws for written `PartialEq` / `Ord` |
| `lemmas/` | Proofs other crates may import |
<!-- {: .-headers} -->

**Generated names are normal.** A clause names `specs.NAME`; `types` holds type definitions; `crate.needs` and `crate.given` are generated goal and fact modules.

See: [Reference: crate layout](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-crate)

### Answer one goal

#### proofs/Lib.antt

```antt
from RattleGenerated.Prelude use ThisTarget
mod proofs ⦃this_target : ThisTarget⦄ where

use Rattle.a.crate.needs as needs
from std.Logic use inl, inr

pub max {𝓁} : needs.max-needs {𝓁}
max = record { returns = λ known.
  elim known.if-x-y.branch [
    inl way ↦ grind_qf |
    inr way ↦ grind_qf ] }
```
<!-- {: data-highlight="grind_qf"} -->

#### Reading the code

| Piece | Meaning |
| --- | --- |
| `needs.max-needs` | Generated type with one field per goal (`returns`) |
| `record { returns = … }` | Proof value: fills every goal field |
| `λ known.` | Closure receiving the known facts |
| `known.if-x-y.branch` | Which way `max`'s `if` went |
| `elim` with `inl` / `inr` | Tactic: matches the two branches |
| `grind_qf` | Tactic: closes equalities and arithmetic from facts alone |
| --- | --- |
| `Rattle.a.crate.needs` | Generated goal module; `a` is the crate name |
| `ThisTarget`, `{𝓁}` | Generated boilerplate; copy them |
<!-- {: .-headers} -->

**Tactics split and close the goal.** `returns` is the goal field; `elim` splits it by branch, and `grind_qf` closes each arm from the facts.

See: [Guide: proofs](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#proofs)

### Default tactic

#### proofs/Lib.antt

```antt
from RattleGenerated.Prelude use ThisTarget
mod proofs ⦃this_target : ThisTarget⦄ where

pub from Rattle.core.specs.Lemmas.Auto use auto as default_tactic
```
<!-- {: data-highlight="default_tactic"} -->

**Let `auto` close routine goals.** It tries every goal you have not answered; replace it with a ruleset to add list, bit, or float lemmas.

See: [Guide: proofs](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#proofs)

### Inline facts with prove!

```rattle
let (left, right) = (a / 2, b / 2);
prove! { left + right < 256 };
left + right
```
<!-- {: data-highlight="prove! { left + right < 256 }"} -->

**State a shared fact once.** `prove!` adds a goal named `prove`; later goals use it as `known.prove`. It never runs.

See: [Guide: prove!](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#proofs)

### Rulesets and lemmas

```antt
from Rattle.core.specs.Lemmas.Auto use auto
from std.List use append-nil, append_assoc

pub ruleset default_tactic = (auto, append-nil, append_assoc)
```
<!-- {: data-highlight="append-nil; append_assoc"} -->

**Add lemmas to the tactic.** `grind_qf` uses facts and arithmetic alone; `grind` also uses listed lemmas but does no induction, so prove recursive ones by cases.

See: [Lemma reference](https://github.com/anthropics/rattle/blob/main/skills/rattle/references/lemmas.md)

### Open goals and holes

![A .dev run prints an open goal and its facts; when all goals close, a normal bazel build passes; if goals remain, edit and rerun.](/assets/illustrations/rattle-proof-loop.svg ".dev reports open goals; a normal build gives the verdict.")
<!-- {: .-figure } -->

- `?` leaves a hole; the build prints the goal and the facts to paste.
- `{! e !}` is a probe: it checks whether `e` fits and reports why not.
- `.dev` gives no verdict; a normal `bazel build` does.
- Long output can be filtered with `grep -E '^error|^    goal'`.
- Never weaken a contract or add `proved = False` just to get a pass.

Open goals are normal: first make the invariant and contracts strong enough, then add lemmas or answer the goal directly.

See: [Errors and open goals](https://github.com/anthropics/rattle/blob/main/skills/rattle/references/errors.md)

## Loop proofs

### Loop functions

#### src/lib.rt

```rattle
ghost { from native.List use get_elem? as item_at };

#[total]
pub fn small(items: &[u32], limit: u32) -> Vec<u32>
    ensures { result ≡ specs.below limit items.now }
{
    let mut kept = Vec::new();
    for &x in items {
        if x < limit {
            kept.push(x);
        }
    }
    kept
}

#[total]
pub fn find(items: &[u32], key: u32) -> Option<usize>
    ensures hit {
        (i : ℕ) → result ≡ Some i
            → item_at items.now i ≡ Some key
    }
    ensures miss {
        result ≡ None
            → (i : ℕ) → item_at items.now i ≢ Some key
    }
{
    let mut i = 0;
    while i < items.len() {
        if items[i] == key {
            return Some(i);
        }
        i += 1;
    }
    None
}
```
<!-- {: data-highlight="pub fn small; pub fn find"} -->

**See the code.** `small` collects items under `limit`; `specs.below limit items.now` is that filtered list. `find` returns the first matching index; `item_at` is `get_elem?`.

See: [Guide: loops](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-loop)

### Loop invariants

![Before a pass kept is [2] and x-iterator is [1, 4], with [2] ++ below 4 [1, 4] = [2, 1]; after 1 is pushed, kept is [2, 1] and x-iterator is [4], with [2, 1] ++ below 4 [4] = [2, 1].](/assets/illustrations/rattle-loop-invariant.svg "loop-x in proofs/Invariants.antt holds on every pass; moving 1 from x-iterator to kept preserves the equality.")
<!-- {: .-figure } -->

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

#### Parts

| Part | Role |
| --- | --- |
| `small` | Proof record for `small` |
| `loop-x` | Invariant field for `for x in` |
| `now.x-iterator` | Elements the loop has left |
| `small-given` | Generated loop facts and parameters |
| `abbrev pub` | Lets tactics unfold the record |
<!-- {: .-headers} -->

**Invariants are fields of a proof record.** `λ now.` receives the loop state: `now.kept`, remaining `now.x-iterator`, and parameters `now.limit` and `now.items.now`.

See: [Guide: loops](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-loop)

### Measures and labels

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

#### Fields

| Field | Meaning |
| --- | --- |
| `loop-i` | Earlier indices all miss `key` |
| `loop-i-measure` | Elements left to scan; decreases |
<!-- {: .-headers} -->

**Total loops need a measure.** Measures see `&` parameters directly (`now.items`); invariants use `.now`. `for` usually needs none; `'scan: while` names `scan`/`scan-measure`.

See: [Reference: loop measures](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-loop)

## Language and types

### Structs and enums

```rattle
#[derive(Drop, Clone, Debug)]
pub struct Point { x: i64, y: i64 }

#[derive(Drop)]
pub enum Shape {
    Circle(u64),
    Rect { w: u64, h: u64 },
    Empty,
}
```
<!-- {: data-highlight="pub struct Point; pub enum Shape"} -->

**Familiar data types.** Structs, enums, generics, traits, matching, closures, and `async` look like Rust; `pub` exports, and `#[derive(Drop)]` lets values leave scope.

See: [Language guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#the-language)

### Ownership and loans

| Form | In a clause | Meaning |
| --- | --- | --- |
| `x: T` | value | Owned value |
| `x: &T` | `x.now` | Shared loan; many readers |
| `x: &mut T` | `x.old`, `x.new` | One writer; before and after |
| `x: &pin mut T` | `x.old`, `x.new` | Pinned mutable loan |
| `Box<T>` | `T` | Owned heap value |
<!-- {: .-headers} -->

The borrow checker follows loans path by path, so a returned borrow in one branch does not block another. Raw pointers need a proof by hand.

See: [Guide: ownership](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#the-language)

### Linear, Drop, Copy

```rattle
#[derive(Drop)]
pub struct Pause {
    is_over: bool,
}
```
<!-- {: data-highlight="#[derive(Drop)]"} -->

**Linear is the default.** Linear values must be consumed once; `Drop` types leave scope and run destructors; `Copy` duplicates by `memcpy`. Panics abort with `SIGILL`, no unwinding.

See: [Reference: linear types](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-type-is-linear-unless-it-has-drop)

### Named impls

- `impl Ord for Point as ByX` adds a named order beside the default.
- Call `ByX::cmp`, `max::<ByX>(a, b)`, or import `ByX`.
- A bound plus `#[keyed_by(Ord)]` makes a type hold its chosen impl.
- A written `PartialEq` or `Ord` states its laws in `specs/Impls.antt` and proves them in `proofs/Impls.antt`.

Named impls let one type have several orders; a type used with one needs both the bound and the keyed-by attribute.

See: [Named impls](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/orders/README.md)

## Operators and hardware

### Operators need proofs

#### Good: prove the bound

```rattle
#[total]
pub fn add(a: u8, b: u8) -> u8
    requires { a + b ≤ 255 }
{
    a + b
}
```
<!-- {: data-highlight="requires { a + b ≤ 255 }"} -->

#### Bad: open goal

```rattle
#[total]
pub fn add(a: u8, b: u8) -> u8 {
    a + b
}
```
<!-- {: data-highlight="a + b"} -->

#### What each operator needs

| Expression | You prove |
| --- | --- |
| `a + b`, `a - b`, `a * b`, `-a` | No overflow |
| `a / b`, `a % b` | `b` is nonzero and the quotient fits |
| `a << n`, `a >> n` | Shift is in range |
| `a[i]`, `&a[i..j]` | Index or range is in bounds |
| `n as u8` | The value fits |
| `f32` / `f64` operator | Result is not NaN |
<!-- {: .-headers} -->

**No run-time checks.** `requires` makes callers prove the bound; bad `a + b` may overflow and leaves an open goal. `wrapping_add` wraps; `MaybeNan<f64>` allows NaN.

See: [Guide: operators need proofs](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#operators-need-proofs)

### Wrapping and NaN

#### Wrapping

```rattle
let next = count.wrapping_add(1);
```
<!-- {: data-highlight="wrapping_add"} -->

#### MaybeNan

```rattle
use core::num::MaybeNan;

let a = MaybeNan::new(a);
let b = MaybeNan::new(b);
let c = MaybeNan::new(c);
let d = b * b - MaybeNan::new(4.0) * a * c;
```
<!-- {: data-highlight="MaybeNan::new"} -->

**Escape the proof goals explicitly.** `wrapping_add` wraps modulo the integer width; `MaybeNan<f64>` permits a NaN and removes the non-NaN goal from its operators.

See: [MaybeNan example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/quadratic/roots/src/lib.rt)

### SIMD vectors

| Type | Meaning |
| --- | --- |
| `Simd<T, N>` | `N` lanes; power of two up to 64 |
| `Mask` | Result of a lane comparison |
| `simd_swizzle!` | Shuffle or swizzle lanes |
<!-- {: .-headers} -->

Integer lanes wrap; float lanes may be NaN without a goal. Integer division by zero panics in a lane. Contracts see a list of lanes.

See: [Guide: SIMD](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#simd)

### Inline assembly

```rattle
#[total]
asm fn same(x: u8) -> u8
    ensures { result ≡ x }
    for "x86-64-v3" { specs.copy }
{
    x
}
```
<!-- {: data-highlight="asm fn same"} -->

**Verified machine code.** An `asm fn` is checked against its contract and processor effects. It is never inlined; unproved builds run its reference body.

See: [Assembly guide](https://github.com/anthropics/rattle/blob/main/rattle/logic/assembly/README.md)

## Threads and async

### Join threads

```rattle
use std::thread;

let (left, right) = thread::join(
    || 20u8 + 1,
    || 40u8 + 2,
);
```
<!-- {: data-highlight="thread::join"} -->

**Join returns both values.** `thread::join` runs two closures and returns both results; closures may borrow. Dropping a `JoinHandle` detaches.

See: [Guide: threads](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#threads)

### Leveled locks

| Piece | Rule |
| --- | --- |
| `Mutex<T>` | Safe, but may deadlock |
| `Mutex<T, Leveled>` | Carries a numeric lock level |
| `Mutex::with_level(value)` | Wraps a value; level is a ghost argument |
| `guard.unlock()` | Releases the lock |
| `Relaxed` atomics | Treated as acquire or release |
| `#[total] main` | Required to prove deadlock freedom |
<!-- {: .-headers} -->

Take leveled locks from highest level to lowest and release every guard. While one is held, calls must be total; only a total `main` proves deadlock freedom.

See: [Counter example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/counter/src/main.rt)

### Async and pinning

```rattle
pub async fn bump(n: &mut u8)
    requires { n.old < 255 }
    ensures { n.new ≡ n.old + 1 }
    canceled { n.new ≡ n.old }
{
    *n += 1;
}
```
<!-- {: data-highlight="canceled"} -->

**Cancellation is a contract.** Futures are polled through `&pin mut`; a linear value cannot live across `.await`. `canceled` says what holds when a future drops early.

See: [Clauses example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/by_hand/clauses/src/lib.rt)

### Async blocks

```rattle
let half = 21u8;
run(async move
    requires { half + half < 2 ^ 8 }
    ensures { result ≡ half + half }
{
    nothing().await;
    half + half
})
```
<!-- {: data-highlight="async move"} -->

**Blocks share the clauses.** An `async` block carries `requires`, `ensures`, and `canceled` like an `async fn`; it captures like a closure and polls through `&pin mut`.

See: [Async blocks example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/blocks/src/main.rt)

## Testing

### Write tests

```rattle
#[test]
fn adds() {
    assert_eq!(1 + 2, 3);
}
```
<!-- {: data-highlight="#[test]"} -->

**Tests are proved too.** A `#[test]` passes if it returns; a false `assert!` fails at runtime. Each runs in its own process.

See: [Running tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md)

### Add a test rule

```python
load("@rattle//bazel:rules.bzl", "rattle_test")

rattle_test(
    name = "stack_test",
    size = "small",
    crate = ":stack",
)
```
<!-- {: data-highlight="rattle_test("} -->

**Run a crate's tests.** The `crate` attribute names the `rattle_library` or `rattle_binary` target; test-only dependencies go in that crate's `test_deps`. `#[cfg(test)]` marks helpers used only by tests.

See: [Stack tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/stack/BUILD.bazel)

### Expect a panic

```rattle
#[test]
#[should_panic]
fn panics() {
    panic!("boom");
}
```
<!-- {: data-highlight="#[should_panic]"} -->

**Expect a panic.** `#[should_panic]` passes only if the test panics; add `expected = "text"` in an unconfined crate. `#[ignore]` proves without running.

See: [Running tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md)

### Tests that do IO

```rattle
use std::io;

#[test]
fn writes_it_all()
    requires io { [] ≡ io.old }
    always io { ⊤ }
{
    let result = io::write(1, b"hi");
    assert!(matches!(result, Ok(2)));
}
```
<!-- {: data-highlight="always io { ⊤ }"} -->

#### Read it

| Clause | Meaning |
| --- | --- |
| `requires io { [] ≡ io.old }` | Test starts with no IO calls |
| `always io { ⊤ }` | Any IO allowed; `⊤` is true |

`rattle_test` proves `requires io`. Return `u8` (0 on success) in an unconfined crate, where `assert!` prints.

See: [Tests that do IO](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md#tests-that-do-io)

## IO and main

### Entry point statuses

| Return type | Effect |
| --- | --- |
| `()` | Exits with 0 |
| `u8` | Exits with that status |
| `ExitCode` | Standard exit code |
| `Result<T, E>` | May print the error; needs unconfined |
| `!` | Never returns |
<!-- {: .-headers} -->

A `main` with no parameters is the entry point even in a library. A total `main` cannot do IO, so its only output is its exit status.

See: [Reference: main](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#a-crate)

### Print and exit

```rattle
#[unconfined]
fn main() {
    println!("hello");
}
```
<!-- {: data-highlight="#[unconfined]"} -->

**Printing gives up `main`'s contract.** `println!` needs `#[unconfined]`, and an unconfined `main` claims nothing about IO or status. Put the contract on a called function.

See: [Guide: what is missing](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#what-is-missing)

### IO contracts

```rattle
use std::io::{self, Errno};

pub fn greet() -> Result<usize, Errno>
    requires io { io.old ≡ [] }
    always io { specs.Own (λ calls. length calls ≤ 1) io.log }
    ensures io { length io.new ≡ 1 }
{
    io::write(1, b"hi")
}
```
<!-- {: data-highlight="requires io { io.old ≡ [] }; ensures io { length io.new ≡ 1 }"} -->

**Contracts can describe system calls.** `requires io` constrains prior calls; `always io` holds after each call; `ensures io` holds on return. `Own` is the call-log predicate.

See: [IO clauses example](https://github.com/anthropics/rattle/blob/main/rattle/tests/programs/cat/src/main.rt)

### Standard library

| Crate | Contents |
| --- | --- |
| `core` | Core types and intrinsics; no heap |
| `alloc` | Heap types such as `Box` and `Vec` |
| `std` | IO, files, networking, threads, synchronization |
<!-- {: .-headers} -->

No package manager, no `Command`, and only some raw syscalls. Most of the library is proved safe, but few modules have functional contracts.

See: [Standard library](https://github.com/anthropics/rattle/blob/main/rattle/library/std/README.md)

## Builds and performance

### Rule attributes

| Attribute | Effect |
| --- | --- |
| `deps`, `test_deps` | Crate dependencies / test-only deps |
| `proved = False` | Skip proofs for this target |
| `o3 = True` | Optimized release build |
| `whole_program = True` | With `o3`, optimize the whole program |
| `unproved = [...]` | Modules whose proofs are skipped |
| `axioms = [...]` | Allow listed AnTT axioms |
| `const_eval = True` | Enable library `const fn` calls and layout in constants |
<!-- {: .-headers} -->

`rattle_library` and `rattle_binary` share these attributes; `rattle_test` takes `crate` and forwards proof attributes to its harnesses. A proved crate cannot depend on one with `proved = False`.

See: [Bazel rules](https://github.com/anthropics/rattle/blob/main/rattle/bazel/rules.bzl)

### Optimized and unproved

```python
rattle_binary(
    name = "bank.o3",
    deps = ["@rattle//library/std"],
    o3 = True,
    whole_program = True,
)
```
<!-- {: data-highlight="whole_program = True"} -->

**Speed after the proof.** `o3` and `whole_program` produce the fastest code; `build/rattle build --unproved` skips proofs. Unproved builds guarantee nothing, even for safe code.

See: [Building without proofs](https://github.com/anthropics/rattle/blob/main/rattle/README.md#building-without-proofs)

### Rebuild flags

| Flag | Effect |
| --- | --- |
| `--unproved` | Skip all proofs |
| `--incremental` | Rebuild after Enter |
| `--watch` | Rebuild on file change |
<!-- {: .-headers} -->

`--incremental` and `--watch` keep a `build/rattle build` process alive and reuse work; pass the crate and library arguments shown in the README.

See: [Building without proofs](https://github.com/anthropics/rattle/blob/main/rattle/README.md#building-without-proofs)

### Verified examples

| Example | What it proves |
| --- | --- |
| `exprc` | A compiler that emits an x86 executable printing the interpreted value |
| `zlib` | Compressor and decompressor against a 500-line RFC specification |
| `ray_tracer` | A renderer against the rendering equation, down to floats and SIMD |
| `chunks` | Parallel work over slice chunks with `thread::join` |
<!-- {: .-headers} -->

The examples are ordinary crates with `specs/` and `proofs/`; start with `exprc`, then read `zlib` for optimization and `ray_tracer` for real-number reasoning.

See: [Examples](https://github.com/anthropics/rattle/tree/main/rattle/examples)

### Performance workflow

1. Write the spec, code, and contracts; add a default tactic.
2. Run `.dev` after each edit; use a normal build for the verdict.
3. Time a second target with `proved = False`, `o3 = True`, and `whole_program = True`.
4. Write the plain version first, then measure algorithm, allocation, branches, SIMD, threads, and assembly in that order.
5. Plant bugs at the end and confirm the proof fails.

A proof is easier to keep when the design holds still; settle the specification and measure before spending time on proofs.

See: [Large programs guide](https://github.com/anthropics/rattle/blob/main/skills/rattle/references/large.md)

## Limits and trust

### What a proof guarantees

| Claim | Detail |
| --- | --- |
| No undefined behavior | For every input and thread schedule, without foreign code |
| `main`'s contract | Holds if the build succeeds; `total` also rules out panics and nontermination |
| Resource aborts | Still possible: stack, heap, threads, or a type that is too large |
| Timing and memory | No claims about time, memory use, or side channels |
<!-- {: .-headers} -->

These claims assume the trusted base is correct. A verified program can still abort or (unless total) run forever, so run it to know it makes progress.

See: [Threat model](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)

### Trusted base

- AnTT's kernel, elaborator, and cache.
- The front end that lowers Rattle source to MIR.
- MIR semantics, the program logic, and standard-library contracts.
- The models of x86-64 and Linux; tested, not proven to match hardware.
- The `rattle` executable and bootstrap, Bazel, and its caches.
- Foreign functions: each contract is taken as an axiom.

The borrow checker and proof generator are not trusted; AnTT checks their output. A false axiom or foreign contract voids every guarantee, including memory safety.

See: [Threat model](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)

### Known limitations

- Research preview: not security audited, not maintained, and not accepting contributions.
- x86-64 Linux only, with AVX2; no other targets yet.
- No package manager, procedural macros, build scripts, or process spawning.
- No `static mut`, `union`, `repr(packed)`, `asm!`, or `include_bytes!`.
- Incomplete standard library, and most methods lack functional contracts.
- Front-end bugs can silently compile another program than you wrote.
- Foreign code and axioms add trust assumptions; a false one voids the verdict.
- The compiler's own test suite runs unproved programs; sandbox it.

Read the threat model and limitations before trusting a verdict for anything important.

See: [Limitations](https://github.com/anthropics/rattle/blob/main/rattle/README.md#limitations)
