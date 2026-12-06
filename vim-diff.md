---
title: Vimdiff
subtitle: Vim diff comparison mode
logo: { set: icon-park-outline, name: difference-set }
category: Vim
created_at: 2018-12-06
updated: 2026-12-06
weight: -10
intro: |
  Vimdiff opens two to eight versions of a file in side-by-side Vim windows, with changes highlighted and unchanged regions folded.
links:
  - title: Diff mode
    url: https://vimhelp.org/diff.txt.html
  - title: Vim documentation
    url: https://vimhelp.org/
tier: t3
last_verified_at: 2026-12-06
last_verified_with: "Vim 9.2."
---

## Getting started

### Start a diff

| Command | Description |
| --- | --- |
| `vimdiff a.txt b.txt` | Open both files side by side |
| `vim -d a.txt b.txt` | Same as `vimdiff` |
| `vimdiff -o a.txt b.txt` | Split horizontally instead |
| --- | --- |
| `:diffs[plit] b.txt` | Diff the current file against another |
| `:vert diffsplit b.txt` | Force a vertical split |
| `:diffthis` | Add the current window to the diff |

A diff holds up to eight files. Use `:diffthis` to join windows you opened yourself.

See: [Starting diff mode](https://vimhelp.org/diff.txt.html#start-vimdiff), [:diffsplit](https://vimhelp.org/diff.txt.html#%3Adiffsplit)

### Jump between changes
<!-- {: .-prime} -->

![Changed hunks are tinted and unchanged lines folded away in two side-by-side Vim windows](/assets/illustrations/vimdiff-hunks.svg "Tinted rows are the changes; fold lines hide the unchanged rest.")
<!-- {: .-figure } -->

| Shortcut | Description |
| --- | --- |
| `]c` | Next change |
| `[c` | Previous change |

<!-- {: .-shortcuts} -->

A count jumps several changes: `3]c` jumps three ahead.

See: [Jump to differences](https://vimhelp.org/diff.txt.html#jumpto-diffs)

### Copy changes

![Two diff panes with diff obtain pulling a hunk in and diff put pushing it out](/assets/illustrations/vimdiff-copy.svg "Diff obtain takes the other window's hunk; diff put sends this window's hunk across.")
<!-- {: .-figure } -->

| Shortcut | Description |
| --- | --- |
| `do` | Obtain the other window's change |
| `dp` | Put this window's change to the other |
| `2do` | Obtain from buffer 2 |
| `3dp` | Put to buffer 3 |

<!-- {: .-shortcuts} -->

With three or more files, the count picks a buffer; `:diffget 3` and `:diffput 3` do the same.

See: [Copying diffs](https://vimhelp.org/diff.txt.html#copy-diffs)

## Folds

### Open and close

| Shortcut | Description |
| --- | --- |
| `zo` _/_ `zO` | Open one / all under the cursor |
| `zc` _/_ `zC` | Close one / all under the cursor |
| `za` _/_ `zA` | Toggle one / all under the cursor |

<!-- {: .-shortcuts} -->

See: [Fold commands](https://vimhelp.org/fold.txt.html#fold-commands)

### Fold levels

| Shortcut | Description |
| --- | --- |
| `zm` | Fold one level more |
| `zr` | Fold one level less |
| --- | --- |
| `zM` | Close all folds |
| `zR` | Open all folds |

<!-- {: .-shortcuts} -->

`zm` and `zr` move `foldlevel` by one; `zM` and `zR` take it to the ends.

See: [Fold commands](https://vimhelp.org/fold.txt.html#fold-commands)

### Show and reset

| Shortcut | Description |
| --- | --- |
| `zv` | Open folds until the cursor line shows |
| `zi` | Turn folding on or off |
| --- | --- |
| `zx` | Reset folds and show the cursor line |
| `zX` | Reset folds without revealing the cursor |

<!-- {: .-shortcuts} -->

`zx` and `zX` discard manual opens and closes, then reapply `foldlevel`.

See: [Fold commands](https://vimhelp.org/fold.txt.html#fold-commands)

## Manage the session

### Update and stop

| Command | Description |
| --- | --- |
| `:diffupdate` | Re-scan the buffers for changes |
| `:diffupdate!` | Also check for files changed on disk |
| --- | --- |
| `:diffoff` | Stop diffing this window |
| `:diffoff!` | Stop diffing every window in the tab |

Vim tracks whole-line insertions and deletions as you edit; changes within a line need `:diffupdate`.

See: [:diffupdate](https://vimhelp.org/diff.txt.html#%3Adiffupdate), [:diffoff](https://vimhelp.org/diff.txt.html#%3Adiffoff)

### Diff options

```vim
set diffopt+=iwhite
```
<!-- {: data-highlight="diffopt+=iwhite"} -->

#### Options

| Item | Effect |
| --- | --- |
| `iwhite` | Ignore changes in amount of whitespace |
| `context:3` | Show three unchanged lines around a change |
| `algorithm:histogram` | Use the histogram diff algorithm |
| `vertical` | Use vertical splits for `:diffsplit` |

See: [diffopt](https://vimhelp.org/options.txt.html#%27diffopt%27)

## Also see

- [Vim cheatsheet](./vim)
- [Vim documentation](https://vimhelp.org/)
- [Vim source code](https://github.com/vim/vim)
