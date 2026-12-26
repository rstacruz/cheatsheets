---
title: How to discharge Rattle proof goals
link_title: Rattle proof goals
subtitle: Tactics and proofs
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: rattle }
description: "Set a default tactic in `proofs/Lib.antt`, read open goals from `?`, split branches with `elim`, and use `prove!` to state a shared fact once."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-24
links:
  - title: Proofs guide
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#proofs
  - title: Errors and open goals
    url: https://github.com/anthropics/rattle/blob/main/skills/rattle/references/errors.md
---

## Discharge goals
<!-- {: .-snippets} -->

### Set a default tactic
<!-- {: .-snippet} -->

```antt
from RattleGenerated.Prelude use ThisTarget
mod proofs ⦃this_target : ThisTarget⦄ where

pub from Rattle.core.specs.Lemmas.Auto use
  auto as default_tactic
```
<!-- {: data-highlight="auto as default_tactic"} -->

**Let `auto` close routine goals.** Put this in `proofs/Lib.antt`; `auto` handles lengths, integers, and bits, and tries every goal you did not answer. See [Proofs guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#proofs).

### Leave a hole
<!-- {: .-snippet} -->

```antt
pub max {𝓁} : needs.max-needs {𝓁}
max = record {
  returns = λ known. ?
}
```
<!-- {: data-highlight="returns = λ known. ?"} -->

**`?` prints the goal.** The build prints the goal and facts to paste; replace it with `grind_qf`, `omega`, or a record field. See [Errors and open goals](https://github.com/anthropics/rattle/blob/main/skills/rattle/references/errors.md).

### Answer one goal
<!-- {: .-snippet} -->

```antt
pub max {𝓁} : needs.max-needs {𝓁}
max = record { returns = λ known.
  elim known.if-x-y.branch [
    inl way ↦ grind_qf |
    inr way ↦ grind_qf ] }
```
<!-- {: data-highlight="elim known.if-x-y.branch"} -->

**Tactics split and close the goal.** `elim` matches the branch recorded in `known`; `grind_qf` closes each arm from facts, equalities, and linear arithmetic. See [Proofs guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#proofs).

### State a fact once
<!-- {: .-snippet} -->

```rattle
let (left, right) = (a / 2, b / 2);
prove! { left + right < 256 };
left + right
```
<!-- {: data-highlight="prove!"} -->

**Share a fact with `prove!`.** It creates a goal named `prove`; later goals use it as `known.prove`. It never runs. See [Proofs guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#proofs).

### Add a lemma
<!-- {: .-snippet} -->

```antt
from Rattle.core.specs.Lemmas.Auto use auto
from std.List use append_assoc

pub ruleset default_tactic = (auto, append_assoc)
```
<!-- {: data-highlight="append_assoc"} -->

**Grow the default tactic.** `grind` does no induction: prove the recursive lemma and add it to the ruleset so later goals can use it. See [Lemmas reference](https://github.com/anthropics/rattle/blob/main/skills/rattle/references/lemmas.md).
