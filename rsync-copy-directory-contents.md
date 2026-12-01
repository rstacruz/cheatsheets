---
title: How to copy directory contents with rsync
link_title: rsync copy directory contents
subtitle: Copy files inside a folder
logo: { set: icon-park-outline, name: copy }
category: Networking
layout: snippet
parent: /rsync
description: "Run `rsync -a src/ dest/` to copy the contents of `src` into `dest`, putting `a.txt` at `dest/a.txt`."
last_verified_with: "rsync 3.5.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: rsync(1) manual
    url: https://download.samba.org/pub/rsync/rsync.1
---

## Copying
<!-- {: .-snippets} -->

### Copy the contents
<!-- {: .-snippet} -->

```bash
# copy the contents of src into dest
rsync -a src/ dest/
```
<!-- {: data-highlight="src/"} -->

#### Result

```text
dest/a.txt
dest/nested/b.txt
```

**Copies the contents.** The slash on `src` avoids an extra directory level. See [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE).

### Copy a subtree
<!-- {: .-snippet} -->

```bash
# copy nested contents into dest
rsync -a src/nested/ dest/
```
<!-- {: data-highlight="src/nested/"} -->

#### Result

```text
dest/b.txt
```

**Copies subtree contents.** The source slash still applies one level down. See [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE).
