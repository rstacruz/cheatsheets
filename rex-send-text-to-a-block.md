---
title: How to send text to a Rex block
link_title: Send text to a Rex block
subtitle: Type into another block
description: 'Use `rex send --submit -b agent "fix it"` to type into a Rex block and press Enter in one step, or `rex send-key` for keys.'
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

## Sending input
<!-- {: .-snippets} -->

### Type and submit in one step
<!-- {: .-snippet} -->

```bash
rex send --submit -b agent \
  "Fix the spacing in tabs.png"
```
<!-- {: data-highlight="--submit"} -->

**Pastes, then presses Enter.** `--submit` sends the text and Enter as one piece of input, so nothing interleaves. See [shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting#typing-into-a-terminal).

### Type without pressing Enter
<!-- {: .-snippet} -->

```bash
rex send -b build 'make test'
rex send-key -b build enter
```
<!-- {: data-highlight="rex send"} -->

**Nothing runs yet.** Plain `rex send` types exactly what it's given, newline or not, so nothing runs until `send-key enter` follows. See [shell scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting#typing-into-a-terminal).

### Interrupt with a named key
<!-- {: .-snippet} -->

```bash
rex send-key -b logs ctrl+c
```
<!-- {: data-highlight="rex send-key"} -->

**Presses keys by name.** `rex send-key` uses the same key names as bindings, so `ctrl+c` interrupts whatever is running. See [CLI commands](https://www.superlogical.com/rex/docs/reference/cli).
