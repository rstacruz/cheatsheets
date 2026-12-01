---
title: How to use a trailing slash on the rsync destination
link_title: rsync destination slash
subtitle: No effect for directories
logo: { set: icon-park-outline, name: folder-open }
category: Networking
layout: snippet
parent: /rsync
description: "Run `rsync -a src/ dest` to copy source contents; for directory copies, a destination slash produces the same tree."
last_verified_with: "rsync 3.5.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: rsync(1) manual
    url: https://download.samba.org/pub/rsync/rsync.1
---

## Destinations
<!-- {: .-snippets} -->

### With a slash
<!-- {: .-snippet} -->

```bash
# copy src contents into dest
rsync -a src/ dest/
```
<!-- {: data-highlight="dest/"} -->

#### Result

```text
dest/a.txt
dest/nested/b.txt
```

**Keeps the same tree.** For directory copies, a slash on `dest` is optional. See [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE).

### Without a slash
<!-- {: .-snippet} -->

```bash
# copy src contents into dest
rsync -a src/ dest
```
<!-- {: data-highlight="src/ dest"} -->

#### Result

```text
dest/a.txt
dest/nested/b.txt
```

**Matches the slashed form.** Files land directly in `dest`. See [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE).

### Copy a single file
<!-- {: .-snippet} -->

```bash
# copy one file into a named directory
rsync -a src/a.txt dest/
```
<!-- {: data-highlight="src/a.txt dest/"} -->

#### Result

```text
dest/a.txt
```

**Creates the directory.** When `dest` is missing, the slash makes it a directory; without it, `dest` becomes a file. See [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE).
