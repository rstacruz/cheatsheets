---
title: How to copy a file path in superfile
link_title: Copy a superfile path
subtitle: Paths to the clipboard
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "Press `ctrl+p` to copy the cursor item or selection, or `c` for the current folder; Linux also needs `wl-copy`, `xclip`, or `xsel`."
last_verified_with: "superfile 1.6.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Copy paths
    url: https://superfile.dev/guides/file-operations/#copy-paths
  - title: Dependencies
    url: https://superfile.dev/reference/dependencies/
---

## Copying paths
<!-- {: .-snippets} -->

### Copy paths
<!-- {: .-snippet} -->

```text
ctrl+p   # cursor item or selection
c        # current folder
```
<!-- {: data-highlight="ctrl+p; c"} -->

**Sends paths to the clipboard.** With selection mode on, `ctrl+p` copies every marked item. See [Copy paths](https://superfile.dev/guides/file-operations/#copy-paths).

### Install a clipboard tool
<!-- {: .-snippet} -->

#### Wayland

```bash
# Arch Linux
sudo pacman -S wl-clipboard
```

#### X11

```bash
# Arch Linux
sudo pacman -S xclip
```

**Provides the clipboard backend.** superfile looks for `wl-copy`, `xclip`, or `xsel`; without one, copying paths fails. See [Dependencies](https://superfile.dev/reference/dependencies/).
