---
title: eza
subtitle: Modern ls replacement
logo: { set: icon-park-outline, name: folder }
category: Linux
tier: t2
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
last_verified_with: "eza 0.23.5."
fragments:
  - "eza"
  - "eza -l"
  - "--icons"
  - "--git"
  - "-T"
  - "--level=2"
  - "-a"
  - "-s size"
  - "-s modified"
  - "-I '*.log'"
  - "-lh"
  - "--time-style"
  - "-D"
  - "-1"
  - "--hyperlink"
  - "--total-size"
keywords: [ls replacement, tree view, git status, icons, ls]
intro: |
  [eza](https://eza.rocks/) is a modern replacement for `ls` with colour, icons, Git status, and a tree view in one binary.
links:
  - title: eza homepage
    url: https://eza.rocks/
  - title: eza manual (eza.1.md)
    url: https://github.com/eza-community/eza/blob/main/man/eza.1.md
  - title: GitHub repository
    url: https://github.com/eza-community/eza
  - title: Install instructions
    url: https://github.com/eza-community/eza/blob/main/INSTALL.md
---

## Everyday listing

### List files
<!-- {: .-prime} -->

```bash
eza
```
<!-- {: data-highlight="eza"} -->

#### Output

```text
Cargo.toml  debug.log  docs  readme-link  README.md  src
```

Colour appears on a terminal and drops out when piped. Add `--icons` for file-type glyphs.


See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)

### Long format

![Permissions, size, owner, date and two-letter Git status columns line up before each filename](/assets/illustrations/eza-long-format.svg "One row per file, with staged and unstaged Git letters before the name.")
<!-- {: .-figure } -->

```bash
eza -l --icons --git
```
<!-- {: data-highlight="-l"} -->

#### Output

```text
.rw-r--r-- 10 rsc 12 Dec 22:18 N- Cargo.toml
.rw-r--r-- 11 rsc 12 Dec 22:18 NM README.md
```

One row per file with permissions, size, owner, and date. `--git` adds staged and unstaged status; icons need a Nerd Font.


See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

### Icons in the grid

![A three-by-three grid where folders, documents, code, images, links and scripts are told apart by their icons](/assets/illustrations/eza-icons-grid.svg "Icons let you scan the grid by file type before reading names.")
<!-- {: .-figure } -->

```bash
eza --icons
```
<!-- {: data-highlight="--icons"} -->

File-type glyphs in the default grid, so directories, code, and images read at a glance. Needs a Nerd Font; add `--icons=always` when piped.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)

## Trees and hidden files

### Tree view

```bash
eza -T
eza -T --level=2 src/
```
<!-- {: data-highlight="-T"} -->

#### Output

```text
src
└── a
    ├── b
    └── file.txt
```

`-T` recurses as a tree instead of listing each directory separately. `--level` caps the depth, so big repos stay scannable.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)

### Show hidden files

```bash
eza -a
eza -l --icons --git -a
```
<!-- {: data-highlight="-a"} -->

#### Output

```text
.git        Cargo.toml  docs         README.md
.gitignore  debug.log   readme-link  src
```


`-a` adds dotfiles such as `.gitignore`. Run it twice (`-aa`) to also show `.` and `..`.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

## Replace ls

### Use eza as ls

#### Bash and zsh

```sh
alias ls='eza -l --icons --git'
alias la='eza -la --icons --git'
alias lt='eza -T --level=2 --icons'
```

#### Fish

```fish
alias ls 'eza -l --icons --git'
alias la 'eza -la --icons --git'
alias lt 'eza -T --level=2 --icons'
```

Keep `ls` itself working for scripts: eza accepts most `ls` flags but is not flag-compatible.

See: [examples](https://github.com/eza-community/eza/blob/main/man/eza.1.md#examples)


### Alias eza for defaults

```bash
alias eza='eza --icons --group-directories-first'
```

Flags you type later override the alias (rightmost wins), so `eza -l` still works. `EZA_STRICT=1` turns conflicting flags into errors, for wrapper scripts.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#eza_strict)

## Columns and sizes
<!-- {: .-three-column} -->

### Header and totals

```bash
eza -l --header
eza -lh --total-size
eza -lh --bytes
```
<!-- {: data-highlight="--header; --total-size"} -->

#### Output

```text
Permissions Size User Date Modified Name
.rw-r--r--     2 rsc  12 Dec 23:54  a.txt
.rw-r--r--     2 rsc  12 Dec 23:54  b.rs
```


`-h` (`--header`) labels each column. `--total-size` shows a directory's recursive size instead of `-`; `-B` prints raw bytes.


See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

### Extra columns

```bash
eza -l -i -H -g
eza -lo -n
```

<!-- {: data-highlight="-i; -H; -g"} -->


`-i` adds the inode, `-H` the hard-link count, and `-g` the group. `-o` shows octal permissions; `-n` swaps names for numeric IDs.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

### Hide columns

```bash
eza -l --no-permissions \
  --no-user --no-time --no-filesize
```

<!-- {: data-highlight="--no-permissions; --no-user; --no-time"} -->

#### Output

```text
10 12 Dec 22:18 Cargo.toml
 9 12 Dec 22:18 debug.log
```



`--no-permissions`, `--no-filesize`, `--no-user`, and `--no-time` each drop one column. Handy in narrow panes.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

## Dates and times
<!-- {: .-three-column} -->

### Time styles

```bash
eza -l --time-style=relative
eza -l --time-style=long-iso
eza -l --time-style=full-iso
```

<!-- {: data-highlight="--time-style=relative"} -->

#### Output

```text
.rw-r--r-- 10 rsc 1 hour Cargo.toml
.rw-r--r--  9 rsc 1 hour debug.log
drwxr-xr-x  - rsc 1 hour docs
```


`relative` prints `now`, `5 minutes`, `2 weeks`. Styles: `default`, `iso`, `long-iso`, `full-iso`, `relative`, or custom `+FORMAT`.


See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

### Pick the timestamp

```bash
eza -l -t accessed
eza -l -m -U
eza -l -u --changed
```

<!-- {: data-highlight="-t accessed"} -->


`-t` picks one field (`modified`, `changed`, `accessed`, `created`). `-m`, `-u`, `--changed`, and `-U` add columns side by side instead.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

## Git status
<!-- {: .-three-column} -->

### Per-file status


```bash
eza -l --git
```
<!-- {: data-highlight="--git"} -->

#### Status codes

| Code | Meaning |
| ---- | ------- |
| `M`  | Modified |
| `N`  | New file |
| `D`  | Deleted |
| `I`  | Ignored |
| `U`  | Conflicted |
| `-`  | Unchanged |
<!-- {: .-headers} -->

First character is staged, second unstaged; `-` means unchanged in that column. Directories take the status of their contents. Renames report as `N`.



See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

### Per-repository status

```bash
eza -l --git-repos ~/src
eza -l --git-repos-no-status ~/src
```
<!-- {: data-highlight="--git-repos"} -->

#### Output

```text
drwxr-xr-x - rsc 12 Dec 23:54 | main a
drwxr-xr-x - rsc 12 Dec 23:54 + -    b
```



`--git-repos` prints `|` for clean, `+` for dirty, and `~` for unknown. The no-status form skips the check and is much faster.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options)

### Skip Git-ignored files


```bash
eza --git-ignore
eza -T --git-ignore --level=2
```
<!-- {: data-highlight="--git-ignore"} -->

#### Output

```text
Cargo.toml  readme-link  src
docs        README.md
```


`--git-ignore` drops files named in `.gitignore`. It needs a `[+git]` build, like the other Git flags.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

## Tree and recursion
<!-- {: .-three-column} -->

### Limit the depth

```bash
eza -T --level=2
eza -lT --level=2 src/
```
<!-- {: data-highlight="--level=2"} -->

#### Output

```text
drwxr-xr-x - rsc 12 Dec 23:54 src
drwxr-xr-x - rsc 12 Dec 23:54 └── a
drwxr-xr-x - rsc 12 Dec 23:54     ├── b
.rw-r--r-- 2 rsc 12 Dec 23:54     └── f
```


`-L` is the short form. Combine with `-l` for a long tree (`-lT`) with metadata on every entry.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

### Follow symlinks

```bash
eza -T --follow-symlinks
eza -lX link.txt
```
<!-- {: data-highlight="--follow-symlinks"} -->


`--follow-symlinks` recurses into linked directories. `-X` dereferences links when showing metadata, so a link row describes its target.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)

### Recurse without a tree

```bash
eza -R src/
```
<!-- {: data-highlight="-R"} -->

#### Output

```text
a

src/a:
b
file.txt

src/a/b:
deep.txt
```



`-R` lists each directory's contents flat, in `ls -R` style. Prefer `-T` when the nesting itself is the point.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)

## Sorting

### Sort by a field

```bash
eza -l -s size -r
eza -l -s modified -r
```
<!-- {: data-highlight="-s size"} -->

#### Output

```text
.rw-r--r-- 9.0k rsc 10 Dec 21:00 big.txt
.rw-r--r--  480 rsc  5 Dec 21:00 medium.txt
.rw-r--r--    6 rsc  1 Dec 21:00 small.txt
```


#### Fields

| Field | Sorts by |
| ----- | -------- |
| `name` | File name (case-insensitive) |
| `Name` | File name (uppercase first) |
| `extension` | File extension |
| `size` | File size |
| --- | --- |
| `modified` | Modification time (`date`, `time`, `newest`) |
| `accessed`, `changed`, `created` | Other timestamps |
| `type`, `inode` | Kind, then name; inode number |
| `none` | Directory order, unsorted |
<!-- {: .-headers} -->

`-r` reverses the order, so `-s size -r` is largest first. Capital fields sort `A` before `a`; lowercase fields mix case.


See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

### Group directories

```bash
eza --group-directories-first
eza --group-directories-last
```
<!-- {: data-highlight="--group-directories-first; --group-directories-last"} -->

#### Output

```text
docs  Cargo.toml  readme-link
src   debug.log   README.md
```



Directories lead (or trail) the listing regardless of `-s`. The default mixes them in with files.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

## Filtering
<!-- {: .-three-column} -->

### Show dotfiles

```bash
eza -a
eza -aa
eza -A
```
<!-- {: data-highlight="-aa; -A"} -->

`-a` shows hidden files; twice also shows `.` and `..`. `-A` matches plain `-a` and exists for `ls -A` compatibility.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

### Only dirs or files

```bash
eza -D
eza -f
eza -D --no-symlinks
eza -D --show-symlinks
```

<!-- {: data-highlight="-D; -f"} -->

#### Output

```text
docs  src
```



`-D` lists directories only, `-f` files only. `--no-symlinks` drops links; `--show-symlinks` keeps them with `-D`/`-f`.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

### Exclude with globs

```bash
eza -I '*.log'
eza -I '*.log|build'
```
<!-- {: data-highlight="-I '*.log'"} -->

#### Output

```text
Cargo.toml  readme-link  src
docs        README.md
```


`-I` takes pipe-separated globs. Pair it with `--git-ignore` to hide both patterns and ignored files.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options)

## Display options
<!-- {: .-three-column} -->

### Icons and colour

![A terminal long listing where a folder, Rust source, Markdown, PNG and symlink each have a distinct icon and colour](/assets/illustrations/eza-icons-colour.svg "Colour and icons sort the listing by type before you read a name.")
<!-- {: .-figure } -->

```bash
eza -l --icons=always --color=always
eza -l --icons=never --color=never
```
<!-- {: data-highlight="--icons=always; --color=always"} -->


`auto` (default) drops icons and colour when piped, which breaks previews and scripts. Force `always` there; `EZA_COLORS` tunes the palette.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)

### Classify and link names

```bash
eza -1 --classify=always
eza -1F
eza --hyperlink
```

<!-- {: data-highlight="--classify=always; --hyperlink"} -->

#### Output

```text
Cargo.toml
debug.log
docs/
readme-link -> README.md
README.md
src/
```

`-F` appends `/` to directories, `*` to executables, and `|` to FIFOs; links show their targets.


See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)

### Grid and width

```bash
eza --across
eza -w 80
eza -1
```
<!-- {: data-highlight="--across; -w 80"} -->


The grid fills columns top-to-bottom; `--across` goes row by row. `-w` sets the column width, and `-1` prints one entry per line.

See: [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options)
