---
title: How to build Rattle and run hello world
link_title: Build Rattle
subtitle: Build and run
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: certificate }
description: "Run `./bootstrap.sh` from `rattle/` to build the compiler in 4–6 hours, then `echo hello | bazel run //tests/programs/cat` to prove and run the sample."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-27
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

**Required before Bazel.** Build `build/rattle` once; the Bazel rules copy it. The self-host takes 4–6 hours and compares two O3 builds. See [Building from source](https://github.com/anthropics/rattle/blob/main/rattle/README.md#building-from-source).

### Check requirements
<!-- {: .-snippet} -->

```text
x86-64 Linux, AVX2, 16 GiB RAM
network access, gcc, Bazelisk, rustup
build needs 32 GiB RAM and 10 GB disk
```

**Prepare an x86-64 Linux host.** Also needs Bash 4.4+, GNU coreutils 8.31+, and the `x86-model` folder beside `rattle/`. See [Get started](https://github.com/anthropics/rattle#getting-started).

### Run hello
<!-- {: .-snippet} -->

```sh
echo hello | bazel run //tests/programs/cat
```
<!-- {: data-highlight="bazel run"} -->

**Prove and run `cat`.** From `rattle/` after bootstrap, this proves the program that copies stdin to stdout, then runs it; piping `hello` prints `hello`. See [README](https://github.com/anthropics/rattle/blob/main/rattle/README.md#getting-started).

### Run the tests
<!-- {: .-snippet} -->

```sh
bazel test //tests/runner/stack:stack_test
```
<!-- {: data-highlight="bazel test"} -->

**Run one crate's tests.** From `rattle/`, the `rattle_test` rule proves each test in its own process; the stack example reports `4 passed, 0 failed`. See [Running tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md).
