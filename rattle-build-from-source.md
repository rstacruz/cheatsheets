---
title: How to build Rattle and run hello world
link_title: Build Rattle
subtitle: Build and run
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: rattle }
description: "Run `./bootstrap.sh` from `rattle/` to build the compiler in 4–6 hours, then `echo hello | bazel run //tests/programs/cat` to prove and run the sample."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-24
links:
  - title: Rattle README
    url: https://github.com/anthropics/rattle/blob/main/rattle/README.md
  - title: Getting started
    url: https://github.com/anthropics/rattle#getting-started
---

## Build and run
<!-- {: .-snippets} -->

### Bootstrap the compiler
<!-- {: .-snippet} -->

```sh
(cd ../antt && rustup target add \
  x86_64-unknown-linux-musl)
./bootstrap.sh
```
<!-- {: data-highlight="./bootstrap.sh"} -->

**Build `build/rattle` once.** The five-stage self-host takes 4–6 hours on 12 cores and ends by comparing two O3 builds byte for byte. See [Building from source](https://github.com/anthropics/rattle/blob/main/rattle/README.md#building-from-source).

### Check requirements
<!-- {: .-snippet} -->

```text
x86-64 Linux, AVX2, 16 GiB RAM
network access, gcc, Bazelisk, rustup
32 GiB RAM and 10 GB disk to build
```

**Prepare an x86-64 Linux host.** The bootstrap needs Bash 4.4+, GNU coreutils 8.31+, `rustup`, network access, and the `x86-model` folder beside `rattle/`. See [Get started](https://github.com/anthropics/rattle#getting-started).

### Run hello
<!-- {: .-snippet} -->

```sh
echo hello | bazel run //tests/programs/cat
```
<!-- {: data-highlight="bazel run"} -->

**Prove and run `cat`.** From `rattle/`, this proves the program that copies stdin to stdout, then runs it; piping `hello` prints `hello`. See [README](https://github.com/anthropics/rattle/blob/main/rattle/README.md#getting-started).

### Run the tests
<!-- {: .-snippet} -->

```sh
bazel test //tests/runner/stack:stack_test
```
<!-- {: data-highlight="bazel test"} -->

**Run one crate's tests.** The `rattle_test` rule proves each test in its own process; the stack example reports `4 passed, 0 failed`. See [Running tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md).
