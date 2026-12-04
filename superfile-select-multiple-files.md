---
title: How to select multiple files in superfile
link_title: Select multiple files
subtitle: Bulk operations in selection mode
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "Press `v` to enter selection mode, mark files with `enter`, then run `ctrl+c`, `ctrl+d`, or `ctrl+a` on the whole selection."
last_verified_with: "superfile 1.6.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: File operations
    url: https://superfile.dev/guides/file-operations/
  - title: superfile cheatsheet
    url: /superfile
---

## Selecting files
<!-- {: .-snippets} -->

### Enter selection mode
<!-- {: .-snippet} -->

```text
v        # toggle selection mode
enter    # mark or unmark the item
J        # mark and move down
A        # mark everything
```
<!-- {: data-highlight="v"} -->

**Switches to selection mode.** The footer shows the current mode; `J` and `K` mark items while moving. See [File operations](https://superfile.dev/guides/file-operations/).

### Act on the selection
<!-- {: .-snippet} -->

```text
ctrl+c   # copy
ctrl+d   # move to trash
ctrl+a   # compress to zip
```
<!-- {: data-highlight="ctrl+c; ctrl+d; ctrl+a"} -->

**Acts on every marked item.** Rename and parent-directory keys only work in normal mode (Browser in the footer). See [File operations](https://superfile.dev/guides/file-operations/).
