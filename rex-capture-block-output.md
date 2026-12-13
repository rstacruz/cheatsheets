---
title: How to capture a Rex block's output
link_title: Capture Rex block output
subtitle: Read a block's screen text
description: 'Run `rex capture -b tests --trim` to read the screen and scrollback of a Rex block as text, or `--format=html` for styling.'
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

## Capturing a block
<!-- {: .-snippets} -->

### Capture a labelled block
<!-- {: .-snippet} -->

```bash
rex capture -b tests --trim
```
<!-- {: data-highlight="rex capture"} -->

**Prints screen plus scrollback.** `-b tests` picks the labelled block; `--trim` drops trailing blank lines. See [shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting#reading-a-terminal).

### Search the capture
<!-- {: .-snippet} -->

```bash
rex capture -b tests --trim \
  | grep -- '--- FAIL'
```
<!-- {: data-highlight="grep"} -->

#### Output

```text
--- FAIL: TestSyncResume (2.04s)
```

**Works in a pipeline.** Capture writes plain text to stdout, so pipes, `grep` and redirection all apply. See [shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting#reading-a-terminal).

### Keep the styling
<!-- {: .-snippet} -->

```bash
rex capture -b tests \
  --format=html > screen.html
```
<!-- {: data-highlight="--format=html"} -->

**Preserves rendering.** `--format=html` keeps colors and styling; `--format=vt` keeps the raw terminal control sequences. See [CLI commands](https://www.superlogical.com/rex/docs/reference/cli).

### Join wrapped lines
<!-- {: .-snippet} -->

```bash
rex capture -b tests --unwrap
```
<!-- {: data-highlight="--unwrap"} -->

**Undoes soft wrapping.** `--unwrap` rejoins lines the terminal wrapped at its width, which helps when parsing output. See [CLI commands](https://www.superlogical.com/rex/docs/reference/cli).
