---
title: How to delete extraneous files with rsync
link_title: rsync delete extraneous files
subtitle: Mirror a source directory
logo: { set: icon-park-outline, name: delete }
category: Networking
layout: snippet
parent: /rsync
description: "Run `rsync -a --delete src/ dest/` to make `dest` mirror `src`; with `src` (no slash), only `dest/src` is pruned."
last_verified_with: "rsync 3.5.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: rsync(1) manual
    url: https://download.samba.org/pub/rsync/rsync.1
---

## Deleting
<!-- {: .-snippets} -->

### Prune the destination
<!-- {: .-snippet} -->

```bash
# mirror src into dest, deleting extras
rsync -a --delete src/ dest/
```
<!-- {: data-highlight="--delete src/"} -->

#### Before

```text
dest/stale.txt
dest/nested/old.txt
```

#### After

```text
dest/a.txt
dest/nested/b.txt
```

**Deletes extras in dest.** The source slash makes `dest` the deletion target. See [rsync(1) --delete](https://download.samba.org/pub/rsync/rsync.1#opt--delete).

### Prune a copied directory
<!-- {: .-snippet} -->

```bash
# mirror src into dest/src, deleting extras
rsync -a --delete src dest/
```
<!-- {: data-highlight="--delete src dest/"} -->

#### Before

```text
dest/stale.txt
dest/src/old.txt
```

#### After

```text
dest/stale.txt
dest/src/a.txt
dest/src/nested/b.txt
```

**Prunes only dest/src.** Without a source slash, files in `dest` survive. See [rsync(1) --delete](https://download.samba.org/pub/rsync/rsync.1#opt--delete).
