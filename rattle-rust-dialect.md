---
title: How to use Rattle's Rust dialect
link_title: Rattle Rust dialect
subtitle: Start without proofs
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: certificate }
description: "Add `#![dialect(Rust)]` or name a file `.rs` to get a memory-safety proof without contracts; rename it to `.rt` to add contracts such as `ensures`."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-27
links:
  - title: Rust dialect rules
    url: https://github.com/anthropics/rattle/blob/main/rattle/tests/dialect/README.md
  - title: Language guide
    url: https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md
---

## Use the Rust dialect
<!-- {: .-snippets} -->

### Opt in
<!-- {: .-snippet} -->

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

**Opt a module into Rust.** Overflow, bad indices and shifts panic; floats may be NaN; types drop implicitly. Builds prove memory safety without contracts. See [Rust dialect](https://github.com/anthropics/rattle/blob/main/rattle/tests/dialect/README.md).

### Add a contract
<!-- {: .-snippet} -->

```rattle
#![dialect(Rust)]

pub fn clamp(x: u8) -> u8
    ensures { result ≤ x }
{
    if x < 10 { x } else { 10 }
}
```
<!-- {: data-highlight="ensures { result ≤ x }"} -->

**Add contracts in `.rt`.** Keep `#![dialect(Rust)]` in a `.rt` file and add clauses or marks; a `.rs` file cannot hold a contract or `#[total]`. See [Language guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#starting-without-proofs).

### Keep panics visible
<!-- {: .-snippet} -->

```rattle
#![dialect(Rust)]

fn first(xs: &[u8]) -> u8 {
    xs[0]
}
```
<!-- {: data-highlight="xs[0]"} -->

**Panics replace proof goals.** A bad index or overflow aborts instead of creating a goal. The proof covers memory safety, not panic-freedom. See [Dialect conditions](https://github.com/anthropics/rattle/blob/main/rattle/tests/dialect/README.md#conditions).

### Choose the extension
<!-- {: .-snippet} -->

```text
src/lib.rs  Rust dialect, no contracts
src/lib.rt  #![dialect(Rust)] + contracts
```
<!-- {: data-highlight=".rs; .rt"} -->

**Rename to add clauses.** Change the extension to `.rt` and add the attribute before writing `requires`, `ensures`, or stateful clauses; `.rs` roots are unconfined. See [Rust dialect](https://github.com/anthropics/rattle/blob/main/rattle/tests/dialect/README.md).
