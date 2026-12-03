---
title: How to zip and unzip files in superfile
link_title: Zip and unzip in superfile
subtitle: Compress and extract archives
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "Press `ctrl+a` to zip the cursor item or selection, and `ctrl+e` to extract an archive into a folder beside it."
last_verified_with: "superfile 1.6.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Compress and extract
    url: https://superfile.dev/guides/file-operations/#compress-and-extract
  - title: superfile cheatsheet
    url: /superfile
---

## Compressing and extracting
<!-- {: .-snippets} -->

### Compress
<!-- {: .-snippet} -->

```text
ctrl+a   # zip the item or selection
```
<!-- {: data-highlight="ctrl+a"} -->

**Creates a `.zip` file.** `photo.jpg` becomes `photo.zip`, and selected items share one archive. See [Compress and extract](https://superfile.dev/guides/file-operations/#compress-and-extract).

### Extract
<!-- {: .-snippet} -->

```text
ctrl+e   # extract under the cursor
```
<!-- {: data-highlight="ctrl+e"} -->

**Creates a folder.** `photos.tar.gz` extracts into `photos/`; `.tar.bz2`, `.tgz`, `.xz`, and `.zst` are not supported. See [Compress and extract](https://superfile.dev/guides/file-operations/#compress-and-extract).
