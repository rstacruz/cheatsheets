---
title: How to wait for a Rex block to finish
link_title: Wait for a Rex block
subtitle: Block until a command exits
description: 'Use `rex wait tests` to block until a labelled Rex block exits and return its exit status, or add `--for 10m` to time out.'
logo: { set: icon-park-outline, name: layout-one }
category: Terminal
layout: snippet
parent: /rex
last_verified_with: "rex 1.0.2-preview.3."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Shell scripting
    url: https://www.superlogical.com/rex/docs/automate/shell-scripting
---

## Waiting for a block
<!-- {: .-snippets} -->

### Wait by label
<!-- {: .-snippet} -->

```bash
rex wait tests; echo $?
```
<!-- {: data-highlight="rex wait"} -->

#### Output

```text
Error: exit status 2
2
```

**Returns the child's status.** `rex wait` blocks until the program exits, then exits with that status. `echo $?` prints the second line. See [shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting#running-a-command-and-waiting).

### Wait in the same command
<!-- {: .-snippet} -->

```bash
rex run --wait -- make test
```
<!-- {: data-highlight="rex run --wait"} -->

**Creates and waits.** The new block starts, `rex` prints its ID, then exits with the command's own status. See [shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting#running-a-command-and-waiting).

### Give up after a timeout
<!-- {: .-snippet} -->

```bash
rex wait --for 10m tests \
  || echo "failed or timed out"
```
<!-- {: data-highlight="--for 10m"} -->

**Times out with status 1.** `--for` bounds the wait; a timeout is indistinguishable from failure unless you check rex's timeout message. See [CLI commands](https://www.superlogical.com/rex/docs/reference/cli).
