---
title: How to write and run Rattle tests
link_title: Rattle tests
subtitle: "Proved #[test] functions"
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: certificate }
description: "Write `#[test]` functions, run them with a `rattle_test` rule, use `#[should_panic]` for failures, and add `requires io` and `always io` for IO tests."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-27
links:
  - title: Running tests
    url: https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md
  - title: Stack test rule
    url: https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/stack/BUILD.bazel
---

## Run tests
<!-- {: .-snippets} -->

### Write a test
<!-- {: .-snippet} -->

```rattle
#[test]
fn adds() {
    assert_eq!(1 + 2, 3);
}
```
<!-- {: data-highlight="#[test]"} -->

**Tests are proved too.** Each test runs in its own process; a false `assert!` fails at runtime, while a false `ensures` fails the build. See [Running tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md).

### Add the test rule
<!-- {: .-snippet} -->

```python
load("@rattle//bazel:rules.bzl", "rattle_test")

rattle_test(
    name = "stack_test",
    size = "small",
    crate = ":stack",
)
```
<!-- {: data-highlight="rattle_test("} -->

**Run a crate's tests.** Use `rattle_test` with `crate = ":stack"`; test-only dependencies go in that crate's `test_deps`, and `#[cfg(test)]` marks test helpers. See [Stack tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/stack/BUILD.bazel).

### Expect a panic
<!-- {: .-snippet} -->

```rattle
#[test]
#[should_panic]
fn panics() {
    panic!("boom");
}
```
<!-- {: data-highlight="#[should_panic]"} -->

**Expect a failure.** `#[should_panic]` passes only if the test panics; add `expected = "text"` in an unconfined crate. `#[ignore]` proves without running. See [Running tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md).

### Test IO
<!-- {: .-snippet} -->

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

**Declare IO in the test.** Calling IO code states `requires io` and `always io`; `rattle_test` proves the precondition. Unconfined crates return `u8` instead. See [IO tests](https://github.com/anthropics/rattle/blob/main/rattle/tests/runner/README.md#tests-that-do-io).
