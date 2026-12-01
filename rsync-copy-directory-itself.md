---
title: How to copy a directory into another with rsync
link_title: rsync copy directory into another
subtitle: Copy a folder into another
logo: { set: icon-park-outline, name: folder }
category: Networking
layout: snippet
parent: /rsync
description: "Run `rsync -a src dest/` to copy the `src` directory into `dest`, putting `a.txt` at `dest/src/a.txt`."
last_verified_with: "rsync 3.5.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: rsync(1) manual
    url: https://download.samba.org/pub/rsync/rsync.1
---

## Copying
<!-- {: .-snippets} -->

### Copy the directory
<!-- {: .-snippet} -->

```bash
# copy the src directory into dest
rsync -a src dest/
```
<!-- {: data-highlight="src dest/"} -->

#### Result

```text
dest/src/a.txt
dest/src/nested/b.txt
```

**Copies the directory.** Without a slash, `src` becomes a child of `dest`. See [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE).

### Copy into a new parent
<!-- {: .-snippet} -->

```bash
# copy src into a new backup parent
rsync -a src backup/
```
<!-- {: data-highlight="src backup/"} -->

#### Result

```text
backup/src/a.txt
backup/src/nested/b.txt
```

**Creates the parent.** rsync makes `backup/src` when the parent is missing. See [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE).
