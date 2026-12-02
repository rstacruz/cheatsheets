---
title: How to run a CLI package without installing it
link_title: Run CLI packages with bunx
subtitle: One-off package binaries
description: 'Run `bunx cowsay "Hello world!"` to fetch a package into Bun''s cache and execute its binary without adding it to package.json.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: bunx
    url: https://bun.com/docs/pm/bunx
  - title: Bun cheatsheet
    url: /bun
---

## Run a package
<!-- {: .-snippets} -->

### Run a binary
<!-- {: .-snippet} -->

```bash
bunx cowsay "Hello world!"
```
<!-- {: data-highlight="bunx"} -->

**Runs a package binary.** Bun uses a local install when present; otherwise it downloads into its global cache. See [bunx](https://bun.com/docs/pm/bunx).

### Use Bun as the runtime
<!-- {: .-snippet} -->

```bash
bunx --bun cowsay hi
```
<!-- {: data-highlight="--bun"} -->

**Forces the Bun runtime.** Bun normally respects a package's `node` shebang; `--bun` before the binary overrides it. See [bunx](https://bun.com/docs/pm/bunx#shebangs).

### Select a package
<!-- {: .-snippet} -->

```bash
bunx -p typescript sh -c "tsc --version"
```
<!-- {: data-highlight="-p"} -->

**Names the package explicitly.** Use `-p` when the binary name differs from the package name; later arguments go to the binary. See [bunx](https://bun.com/docs/pm/bunx#package-flag).

### Pin a version
<!-- {: .-snippet} -->

```bash
bunx uglify-js@3.14.0 app.js
```
<!-- {: data-highlight="@3.14.0"} -->

**Runs that exact release.** A version suffix skips the local package and fetches the requested version from npm. See [bunx](https://bun.com/docs/pm/bunx).

### Skip the download
<!-- {: .-snippet} -->

```bash
bunx --no-install cowsay hi
```
<!-- {: data-highlight="--no-install"} -->

**Uses cached binaries only.** With `--no-install`, a missing binary exits instead of fetching the package. See [bunx](https://bun.com/docs/pm/bunx#flags).
