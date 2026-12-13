---
title: How to run a labelled split command in Rex
link_title: Run a labelled Rex split
subtitle: Labelled split command
description: 'Run `rex run --label tests --split=below -- make test` to start a command in a labelled split below the focused block.'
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

## Running a labelled split
<!-- {: .-snippets} -->

### Run it below the current block
<!-- {: .-snippet} -->

```bash
rex run --label tests --split=below -- make test
```
<!-- {: data-highlight="rex run"} -->

**Runs below the focused block.** `--label tests` names the new block, so `rex wait` and `rex capture` can target it later. See [shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting#building-a-layout).

### Keep it after the command exits
<!-- {: .-snippet} -->

```bash
rex run --label tests --keep-open \
  -- make test
```
<!-- {: data-highlight="--keep-open"} -->

**Stays open after exit.** Without `--keep-open` the block closes when the command ends, taking its scrollback with it. See [CLI commands](https://www.superlogical.com/rex/docs/reference/cli).

### Resize the split
<!-- {: .-snippet} -->

```bash
rex run --split=below --ratio 30 \
  -- tail -f app.log
```
<!-- {: data-highlight="--ratio 30"} -->

**Sizes the new block.** `--ratio 30` gives the new block 30 percent of the split; the default is 50. See [CLI commands](https://www.superlogical.com/rex/docs/reference/cli).
