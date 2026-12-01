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

```text
rsync -a src/ dest/     rsync -a src dest/
dest/a.txt              dest/src/a.txt
dest/nested/b.txt       dest/src/nested/b.txt
```
<!-- {: data-highlight="src/; src dest/"} -->

A trailing slash on `src` copies its contents; without it, `src` becomes a child of `dest`. For directory copies, a slash on `dest` changes nothing. With `--delete`, `src/` prunes `dest`; `src` prunes `dest/src`.

See: [rsync(1) USAGE](https://download.samba.org/pub/rsync/rsync.1#USAGE) — a trailing slash on the source avoids creating an additional directory level at the destination.

### OSX

```bash
--exclude '.Trashes'
--exclude '.Spotlight-V100'
--exclude '.fseventsd'
```
<!-- {: data-highlight="--exclude"} -->

See: [rsync(1) --exclude](https://download.samba.org/pub/rsync/rsync.1#opt--exclude)

### Transfer options

```bash
-z, --compress
-n, --dry-run
    --partial   # allows resuming of aborted syncs
    --bwlimit=RATE    # limit socket I/O bandwidth
```
<!-- {: data-highlight="--compress; --dry-run; --partial; --bwlimit=RATE"} -->

See: [rsync(1) --compress](https://download.samba.org/pub/rsync/rsync.1#opt--compress)

### Display options

```bash
-q, --quiet
-v, --verbose
    --stats
-h, --human-readable
    --progress
-P                     # same as --partial --progress
```
<!-- {: data-highlight="--quiet; --verbose; --stats; --progress"} -->

See: [rsync(1) --verbose](https://download.samba.org/pub/rsync/rsync.1#opt--verbose)

### Skipping options

```bash
-u, --update     # skip files newer on dest
-c, --checksum   # skip based on checksum, not mod-time & size
```
<!-- {: data-highlight="--update; --checksum"} -->

See: [rsync(1) --update](https://download.samba.org/pub/rsync/rsync.1#opt--update)

### Backup options

```bash
-b, --backup           # backup with suffix
    --suffix=SUFFIX    # default ~ without --backup-dir
    --backup-dir=DIR
```
<!-- {: data-highlight="--backup; --suffix=SUFFIX"} -->

See: [rsync(1) --backup](https://download.samba.org/pub/rsync/rsync.1#opt--backup)

### Include options

#### Patterns

```bash
--exclude=PATTERN
--include=PATTERN
```
<!-- {: data-highlight="--exclude=PATTERN; --include=PATTERN"} -->

#### From files

```bash
--exclude-from=FILE
--include-from=FILE
--files-from=FILE    # read list of filenames from FILE
```
<!-- {: data-highlight="--exclude-from=FILE; --include-from=FILE; --files-from=FILE"} -->

#### CVS excludes

```bash
-C, --cvs-exclude    # exclude from local/global .cvsignore
```
<!-- {: data-highlight="--cvs-exclude"} -->

See: [rsync(1) --include](https://download.samba.org/pub/rsync/rsync.1#opt--include)

### Archive options

#### Archive mode

```bash
-a, --archive    # archive (-rlptgoD)
```
<!-- {: data-highlight="--archive"} -->

#### Individual flags

```bash
-r, --recursive
-l, --links      # copy symlinks as links
-p, --perms      # preserve permissions
-t, --times      # preserve times
-g, --group      # preserve group
-o, --owner      # preserve owner
-D               # same as --devices --specials
```
<!-- {: data-highlight="--recursive; --links; --perms; --times"} -->

#### Deletion

```bash
--delete         # delete extra files
```
<!-- {: data-highlight="--delete"} -->

See: [rsync(1) --archive](https://download.samba.org/pub/rsync/rsync.1#opt--archive)
