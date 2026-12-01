---
title: Rsync
subtitle: File sync utility
logo: { set: icon-park-outline, name: sync }
intro: |
  A quick reference for rsync commands and flags covering syncing directories, filtering files, compression, backups, and updates.
links:
  - title: rsync(1) manual
    url: https://download.samba.org/pub/rsync/rsync.1
category: Networking
weight: -1
created_at: 2013-03-26
updated: 2026-12-01
last_verified_with: "rsync 3.5.2."
last_verified_at: 2026-12-01
tier: t3
---

### Trailing slashes
<!-- {: .-prime} -->

![Copying src/ puts a.txt and nested/b.txt directly in dest; copying src adds a nested src folder](/assets/illustrations/rsync-trailing-slash.svg "The slash decides whether dest holds the files or an extra src folder.")
<!-- {: .-figure } -->

#### Resulting trees

| Command | Resulting tree |
| --- | --- |
| `rsync -a src/ dest/` | `dest/a.txt`, `dest/nested/b.txt` |
| `rsync -a src dest/` | `dest/src/a.txt`, `dest/src/nested/b.txt` |
| `rsync -a src/ dest` | Same tree as `src/ dest/` |
<!-- {: .-headers} -->

A trailing slash on `src` copies its contents; without it, `src` becomes a child of `dest`. For directory copies, a slash on `dest` changes nothing. With `--delete`, `src/` prunes `dest`; `src` prunes `dest/src`.

See: [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE) — a trailing slash on the source avoids creating an additional directory level at the destination.

### OSX

```bash
--exclude '.Trashes'
--exclude '.Spotlight-V100'
--exclude '.fseventsd'
```

See: [rsync(1) --exclude](https://download.samba.org/pub/rsync/rsync.1#opt--exclude)

### Transfer options

| Flag | Description |
| --- | --- |
| `-z, --compress` | Compress file data |
| `-n, --dry-run` | Show what would transfer |
| `--partial` | Keep partial files |
| `--bwlimit=RATE` | Limit socket I/O bandwidth |
<!-- {: .-headers} -->

See: [rsync(1) --compress](https://download.samba.org/pub/rsync/rsync.1#opt--compress)

### Display options

| Flag | Description |
| --- | --- |
| `-q, --quiet` | Suppress output |
| `-v, --verbose` | Show transferred files |
| `--stats` | Print transfer statistics |
| `-h, --human-readable` | Human-readable numbers |
| `--progress` | Show transfer progress |
| `-P` | Same as `--partial --progress` |
<!-- {: .-headers} -->

See: [rsync(1) --verbose](https://download.samba.org/pub/rsync/rsync.1#opt--verbose)

### Skipping options

| Flag | Description |
| --- | --- |
| `-u, --update` | Skip files newer on dest |
| `-c, --checksum` | Compare checksums instead of mod-time and size |
<!-- {: .-headers} -->

See: [rsync(1) --update](https://download.samba.org/pub/rsync/rsync.1#opt--update)

### Backup options

| Flag | Description |
| --- | --- |
| `-b, --backup` | Back up files with a suffix |
| `--suffix=SUFFIX` | Suffix; defaults to `~` without `--backup-dir` |
| `--backup-dir=DIR` | Write backups to a directory |
<!-- {: .-headers} -->

See: [rsync(1) --backup](https://download.samba.org/pub/rsync/rsync.1#opt--backup)

### Include options

#### Patterns

| Flag | Description |
| --- | --- |
| `--exclude=PATTERN` | Exclude matching paths |
| `--include=PATTERN` | Include matching paths |
<!-- {: .-headers} -->

#### From files

| Flag | Description |
| --- | --- |
| `--exclude-from=FILE` | Read exclude patterns from a file |
| `--include-from=FILE` | Read include patterns from a file |
| `--files-from=FILE` | Read a filename list from a file |
<!-- {: .-headers} -->

#### CVS excludes

| Flag | Description |
| --- | --- |
| `-C, --cvs-exclude` | Exclude from local and global `.cvsignore` |
<!-- {: .-headers} -->

See: [rsync(1) --include](https://download.samba.org/pub/rsync/rsync.1#opt--include)

### Archive options

#### Archive mode

| Flag | Description |
| --- | --- |
| `-a, --archive` | Archive mode (`-rlptgoD`) |
<!-- {: .-headers} -->

#### Individual flags

| Flag | Description |
| --- | --- |
| `-r, --recursive` | Recurse into directories |
| `-l, --links` | Copy symlinks as links |
| `-p, --perms` | Preserve permissions |
| `-t, --times` | Preserve times |
| `-g, --group` | Preserve group |
| `-o, --owner` | Preserve owner |
| `-D` | Same as `--devices --specials` |
<!-- {: .-headers} -->

#### Deletion

| Flag | Description |
| --- | --- |
| `--delete` | Delete extra files in `dest` |
<!-- {: .-headers} -->

See: [rsync(1) --archive](https://download.samba.org/pub/rsync/rsync.1#opt--archive)
