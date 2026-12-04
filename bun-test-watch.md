---
title: How to rerun Bun tests on file changes
link_title: Rerun Bun tests on changes
subtitle: Watch mode and filters
description: 'Run `bun test --watch` to rerun matching tests whenever files change, then narrow runs with `bun test math` or `bun test -t addition`.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun-v2.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: Test runner
    url: https://bun.com/docs/test
  - title: Bun cheatsheet
    url: /bun
---

## Watch and filter
<!-- {: .-snippets} -->

### Watch for changes
<!-- {: .-snippet} -->

```bash
bun test --watch
```
<!-- {: data-highlight="--watch"} -->

**Restarts after every save.** Bun restarts the run after a test or source file changes. See [watch mode](https://bun.com/docs/test#watch-mode).

### Filter by file name
<!-- {: .-snippet} -->

```bash
bun test math
```
<!-- {: data-highlight="bun test math"} -->

**Matches file paths.** Positional filters run every test file whose path contains the word. See [run tests](https://bun.com/docs/test#run-tests).

### Run one file
<!-- {: .-snippet} -->

```bash
bun test ./tests/math.test.ts
```
<!-- {: data-highlight="./tests/math.test.ts"} -->

**Targets a single test file.** Starting the path with `./` tells Bun it is a path, not a filter. See [run tests](https://bun.com/docs/test#run-tests).

### Filter by test name
<!-- {: .-snippet} -->

```bash
bun test -t addition
```
<!-- {: data-highlight="-t"} -->

**Limits tests by regex.** `-t` is the short form of `--test-name-pattern`; other tests are skipped. See [run tests](https://bun.com/docs/test#run-tests).

