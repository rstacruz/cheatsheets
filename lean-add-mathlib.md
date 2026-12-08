---
title: How to add Mathlib to a Lean 4 project
link_title: Add Mathlib to Lean
subtitle: Standard math library
description: 'Create the project with `lake +leanprover-community/mathlib4:lean-toolchain new my-proof math`, then run `lake update` and `lake exe cache get`.'
layout: snippet
parent: /lean
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Lean 4.35.0."
links:
  - title: Lean projects
    url: https://leanprover-community.github.io/install/project.html
  - title: Mathlib documentation
    url: https://leanprover-community.github.io/mathlib4_docs/
  - title: Lean cheatsheet
    url: /lean
---

## Adding Mathlib
<!-- {: .-snippets} -->

### Create the project
<!-- {: .-snippet} -->

```bash
TC=leanprover-community/mathlib4:lean-toolchain
lake +$TC new my-proof math
```
<!-- {: data-highlight="lake +$TC new my-proof math"} -->

**Pins Mathlib's toolchain.** `TC` holds the toolchain spec; the trailing `math` adds Mathlib. See [Lean projects](https://leanprover-community.github.io/install/project.html).

### Download the cache
<!-- {: .-snippet} -->

```bash
cd my-proof
lake update
lake exe cache get
```
<!-- {: data-highlight="cache get"} -->

**Downloads the cache.** `lake update` resolves dependencies; `cache get` fetches precompiled Mathlib proofs. See [Lean projects](https://leanprover-community.github.io/install/project.html).

### Import Mathlib
<!-- {: .-snippet} -->

```text
import Mathlib

example : 2 + 2 = 4 := by
  norm_num
```
<!-- {: data-highlight="import Mathlib"} -->

**Loads the whole library.** `norm_num` proves numeric goals; import narrower modules in real projects so builds stay fast. See [Mathlib documentation](https://leanprover-community.github.io/mathlib4_docs/).

### Update Mathlib
<!-- {: .-snippet} -->

```bash
lake update
```
<!-- {: data-highlight="lake update"} -->

**Refreshes dependencies.** After you copy Mathlib's `lean-toolchain` into the project, `lake update` fetches the matching Lean and Mathlib. See [Lean projects](https://leanprover-community.github.io/install/project.html).
