---
title: How to build a Blood program to WebAssembly
link_title: Build to WebAssembly
subtitle: Compile for wasm32
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Build the `app.main` entry with `blood build app.main --target wasm32-unknown-unknown -o app.wasm`; `wasm-ld` must be on `PATH`."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: FFI and WebAssembly
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/ffi.md
  - title: Blood repository
    url: https://github.com/anomalyco/blood
---

## Compile for wasm32
<!-- {: .-snippets} -->

### Write a main
<!-- {: .-snippet} -->

```blood
namespace app

pub fn main() -> u8 {
    let total: u64 = 0
    for i in 1..=10 { total += i }
    if total == 55 { 0 } else { 1 }
}
```
<!-- {: data-highlight="main()"} -->

**Returns a wasm-friendly entry.** `main` takes no parameters and returns `()` or a `u8` exit status; `package.blood` names the `<package>.<function>` entry. See [FFI and WebAssembly](https://github.com/anomalyco/blood/blob/dev/docs/guide/ffi.md).

### Build the module
<!-- {: .-snippet} -->

```sh
blood build app.main \
  --target wasm32-unknown-unknown \
  -o app.wasm
```
<!-- {: data-highlight="blood build app.main"} -->

#### Output

```text
ok: built app.main -> app.wasm
```

**Emits a WebAssembly module.** `--target wasm32-unknown-unknown` builds a self-contained module; `wasm-ld` must be on `PATH`. See [FFI and WebAssembly](https://github.com/anomalyco/blood/blob/dev/docs/guide/ffi.md).
