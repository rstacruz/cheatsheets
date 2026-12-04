---
title: How to build a standalone executable with Bun
link_title: Build a standalone executable
subtitle: Single-file Bun binaries
description: 'Run `bun build ./cli.ts --compile --outfile=mycli` to bundle code and the Bun runtime into one executable that runs without a local Bun install.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun-v2.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: Single-file executables
    url: https://bun.com/docs/compiler/executables
  - title: Bun cheatsheet
    url: /bun
---

## Build executables
<!-- {: .-snippets} -->

### Build an executable
<!-- {: .-snippet} -->

```bash
bun build ./cli.ts --compile --outfile=mycli
```
<!-- {: data-highlight="--compile"} -->

**Builds a standalone executable.** `--compile` bundles imports and a copy of the Bun runtime into one file. See [single-file executables](https://bun.com/docs/compiler/executables).

### Run the binary
<!-- {: .-snippet} -->

```bash
./mycli
```
<!-- {: data-highlight="./mycli"} -->

**Runs without Bun installed.** The executable carries the bundled entry file and its runtime. See [single-file executables](https://bun.com/docs/compiler/executables).

### Target another platform
<!-- {: .-snippet} -->

```bash
bun build --compile \
  --target=bun-linux-x64 \
  ./cli.ts --outfile=mycli-linux
```
<!-- {: data-highlight="--target=bun-linux-x64"} -->

**Selects the target runtime.** `--target` names the platform of the output binary; `bun-linux-arm64` and `bun-darwin-arm64` are also supported. See [cross-compilation](https://bun.com/docs/compiler/executables#cross-compile-to-other-platforms).

### Prepare for production
<!-- {: .-snippet} -->

```bash
bun build --compile --minify \
  --sourcemap ./cli.ts --outfile=mycli-prod
```
<!-- {: data-highlight="--minify; --sourcemap"} -->

**Minifies with a sourcemap.** Bun recommends both flags for production executables. See [production builds](https://bun.com/docs/compiler/executables#deploying-to-production).

### Build from JavaScript
<!-- {: .-snippet} -->

```ts
await Bun.build({
  entrypoints: ["./cli.ts"],
  compile: { outfile: "./mycli-api" },
});
```
<!-- {: data-highlight="Bun.build("} -->

**Builds through the API.** `compile` with an outfile produces the same standalone binary. See [single-file executables](https://bun.com/docs/compiler/executables).
