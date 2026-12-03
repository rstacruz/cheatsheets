---
title: How to use superfile as a file picker
link_title: Use superfile as a picker
subtitle: Choose paths for a command
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "Start `spf --chooser-file \"$tmp\"`, choose a file, and read its full path from the file; `e` writes the marked selection instead."
last_verified_with: "superfile 1.6.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: File picker
    url: https://superfile.dev/guides/shell-integration/#file-picker
  - title: superfile cheatsheet
    url: /superfile
---

## Picking files
<!-- {: .-snippets} -->

### Pick one file
<!-- {: .-snippet} -->

```sh
tmp="$(mktemp)"
spf --chooser-file "$tmp"
cat "$tmp"
```
<!-- {: data-highlight="--chooser-file"} -->

**Writes the path and quits.** `enter` on a file writes it; `q` writes nothing. See [File picker](https://superfile.dev/guides/shell-integration/#file-picker).

### Pick marked files
<!-- {: .-snippet} -->

```text
v        # selection mode
enter    # mark or unmark
e        # marked paths or cursor item
```
<!-- {: data-highlight="e"} -->

**Writes one path per line.** Paths keep panel order and have no trailing newline; without a selection, `e` writes the cursor item, including folders. `E` writes the current folder. See [File picker](https://superfile.dev/guides/shell-integration/#file-picker).
