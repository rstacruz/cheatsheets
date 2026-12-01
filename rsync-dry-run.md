---
title: How to preview an rsync copy with a dry run
link_title: rsync dry run
subtitle: Preview changes before copying
logo: { set: icon-park-outline, name: preview-open }
category: Networking
layout: snippet
parent: /rsync
description: "Run `rsync -avn src/ dest/` to list files that would be copied, including nested files, without writing anything."
last_verified_with: "rsync 3.5.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: rsync(1) manual
    url: https://download.samba.org/pub/rsync/rsync.1
---

## Previewing
<!-- {: .-snippets} -->

### Preview a copy
<!-- {: .-snippet} -->

```bash
# list files that would be copied
rsync -avn src/ dest/
```
<!-- {: data-highlight="-avn"} -->

#### Input

```text
src/a.txt
src/nested/b.txt
dest/stale.txt
```

#### Output

```text
sending incremental file list
a.txt
nested/
nested/b.txt
```

**Previews the transfer.** `-n` lists would-be changes without writing files. See [rsync(1) --dry-run](https://download.samba.org/pub/rsync/rsync.1#opt--dry-run).

### Preview deletions
<!-- {: .-snippet} -->

```bash
# list files that would be deleted
rsync -avn --delete src/ dest/
```
<!-- {: data-highlight="-avn --delete"} -->

#### Input

```text
src/a.txt
src/nested/b.txt
dest/stale.txt
```

#### Output

```text
sending incremental file list
deleting stale.txt
a.txt
nested/
nested/b.txt
```

**Previews deletions.** `deleting` lines show what `--delete` would remove. See [rsync(1) --dry-run](https://download.samba.org/pub/rsync/rsync.1#opt--dry-run).
