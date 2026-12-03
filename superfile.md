---
title: superfile
subtitle: Terminal file manager
logo: { src: /assets/logos/superfile.svg }
category: Terminal
tier: t2
fragments:
  - "spf"
  - "superfile"
  - "ctrl+n"
  - "ctrl+r"
  - "ctrl+c"
  - "ctrl+v"
  - "ctrl+d"
  - "ctrl+a"
  - "ctrl+e"
  - "tab"
  - "shift+left"
  - "n"
  - "N"
  - "v"
  - "A"
  - "z"
  - "/"
  - "spf pl"
keywords: [superfile, spf, terminal file manager, superfile keybindings, superfile config]
intro: |
  [superfile](https://superfile.dev/) is a terminal file manager with panes, previews, and a sidebar, configured with TOML.
links:
  - title: Documentation
    url: https://superfile.dev/
  - title: Hotkey list
    url: https://superfile.dev/list/hotkey-list/
  - title: GitHub repository
    url: https://github.com/yorukot/superfile
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "superfile 1.6.1."
---

## Getting started

### Install

```bash
# Linux and macOS
bash -c "$(curl -sLo- https://superfile.dev/install.sh)"
```

```bash
# Arch Linux
sudo pacman -S superfile
```

```bash
# Homebrew
brew install superfile
```

```bash
# Nix
nix profile install github:yorukot/superfile#superfile
```

A Nerd Font is recommended; set `nerdfont = false` if the interface looks broken. The script installs to `/usr/local/bin`, or to `~/.local/bin` when it cannot use sudo.

See: [Installation](https://superfile.dev/getting-started/installation/)

### Start

```bash
spf                      # current directory
spf ~/projects /tmp      # one panel per path
spf ~/notes/todo.md      # parent folder, cursor on todo.md
spf --version
```

`q` or `esc` quits. `Q` quits and changes the shell directory once the [cd-on-quit setup](#cd-on-quit) is in place. Without a path, `default_directory` decides where the panel opens.

See: [Command line](https://superfile.dev/reference/cli/)

### Config files

```bash
spf pl                         # print every path
spf -c ./config.toml           # another config file
spf --hotkey-file ./keys.toml  # another hotkey file
spf --fix-config-file          # add missing settings
spf --fix-hotkeys              # add missing hotkeys
```
<!-- {: data-highlight="spf pl"} -->

#### Files

| File | Purpose |
| --- | --- |
| `~/.config/superfile/config.toml` | Settings |
| `~/.config/superfile/hotkeys.toml` | Keybindings |
| `~/.config/superfile/theme/` | Theme files |

`--fix-config-file` and `--fix-hotkeys` back up the old file, then rewrite it without comments. macOS and Windows use different directories; `spf pl` prints the paths in effect.

See: [Config file path](https://superfile.dev/configure/config-file-path/)

### cd on quit

#### ~/.config/superfile/config.toml

```toml
cd_on_quit = true
```
<!-- {: data-highlight="cd_on_quit"} -->

#### Shell function

```sh
spf() {
  if SPF_LAST_DIR="$(command spf path-list --lastdir-file)"
  then
    export SPF_LAST_DIR
  else
    SPF_LAST_DIR=''
  fi

  command spf "$@"

  [ ! -f "$SPF_LAST_DIR" ] || {
    . "$SPF_LAST_DIR"
    rm -f -- "$SPF_LAST_DIR"
  }
}
```
<!-- {: data-highlight="spf path-list --lastdir-file"} -->

Reload your shell rc after adding the function. `Q` quits and cds once even when `cd_on_quit` is false. Fish and PowerShell versions are in the docs.

See: [cd on quit](https://superfile.dev/guides/shell-integration/#cd-on-quit)

## Navigation

### Cursor

| Key | Action |
| --- | --- |
| `k` / `j` | Up / down |
| `pgup` / `pgdown` | Page up / page down |
| `enter` / `l` / `right` | Open or enter |
| `h` / `left` / `backspace` | Parent folder |
<!-- {: .-shortcuts} -->

Arrow keys work too. Going back up puts the cursor on the folder you left.

See: [Navigation](https://superfile.dev/guides/navigation/)

### Panels

#### File panels

| Key | Action |
| --- | --- |
| `n` | New panel at home |
| `N` | Split current folder |
| `w` | Close panel |
| `tab` / `L` | Next panel |
| `shift+left` / `H` | Previous panel |
| `f` | Toggle preview |
| `F` | Toggle footer |
<!-- {: .-shortcuts} -->

#### Focus

| Key | Action |
| --- | --- |
| `s` | Sidebar |
| `m` | Metadata |
| `p` | Processes |
<!-- {: .-shortcuts} -->

Press `s`, `m`, or `p` again to return to the file panel. Panels keep their own folder, filter, selection, and sort; up to 10 fit, depending on terminal width.

See: [Panels](https://superfile.dev/guides/navigation/#panels)

### Sorting

| Sort | Order |
| --- | --- |
| **Name** | Folders first, A–Z |
| **Size** | Folders by item count, files by size |
| **Date modified** | Newest first, folders mixed |
| **Type** | Folders first, then extension |
| **Natural** | Numbers compare as numbers |

`o` opens the menu and `R` reverses the order. `default_sort_type` sets the default: `0` name, `1` size, `2` date, `3` type, `4` natural.

See: [Sort](https://superfile.dev/guides/navigation/#sort)

### Search

| Query | Matches |
| --- | --- |
| `'abc` | Contains `abc` |
| `^abc` | Starts with `abc` |
| `abc$` | Ends with `abc` |
| `!abc` | Does not contain `abc` |

`/` filters the current folder with fuzzy, smart-case matching. `enter` keeps the filter and `esc` clears it. Dotfiles stay hidden until you press `.`.

See: [Search](https://superfile.dev/guides/navigation/#search)

### Sidebar

| Key | Action |
| --- | --- |
| `s` | Focus the sidebar |
| `enter` | Open entry in panel |
| `/` | Filter entries |
| `P` | Pin or unpin folder |
| `ctrl+r` | Rename a pin |
<!-- {: .-shortcuts} -->

`P` pins the folder you are in, not the item under the cursor. `sidebar_sections` chooses and orders `home`, `pinned`, and `disks`; `sidebar_width = 0` hides the sidebar.

See: [Sidebar](https://superfile.dev/guides/sidebar/)

### Zoxide

#### ~/.config/superfile/config.toml

```toml
zoxide_support = true
```
<!-- {: data-highlight="zoxide_support"} -->

Press `z`, type keywords, then `enter`. Arrow keys move through results, while `j` and `k` are typed. Requires zoxide on `PATH`.

See: [Zoxide](https://superfile.dev/guides/navigation/#zoxide)

## Files

### Select

| Key | Action |
| --- | --- |
| `v` | Toggle selection mode |
| `enter` / `l` | Select or deselect |
| `J` / `K` | Select down / up |
| `A` | Select all |
<!-- {: .-shortcuts} -->

Selection mode works like Vim's visual mode. Copy, cut, delete, compress, and copy path use the selection; rename and parent-directory keys only work in normal mode (the footer says Browser); `c` and `/` also stay in normal mode.

See: [File operations](https://superfile.dev/guides/file-operations/)

### Copy and paste

| Key | Action |
| --- | --- |
| `ctrl+c` | Copy |
| `ctrl+x` | Cut |
| `ctrl+v` / `ctrl+w` | Paste |
| `ctrl+p` | Copy cursor or selected paths |
| `c` | Copy current folder path |
<!-- {: .-shortcuts} -->

A copy stays on the clipboard after pasting; a cut clears it. A clash on paste makes `name(1).ext` for copies, while a cut replaces a file or merges a folder. `ctrl+p` and `c` need `wl-copy`, `xclip`, or `xsel` on Linux.

See: [Copy, cut, and paste](https://superfile.dev/guides/file-operations/#copy-cut-and-paste)

### Create and rename

| Key | Action |
| --- | --- |
| `ctrl+n` | Create file or folder |
| `ctrl+r` | Rename |
<!-- {: .-shortcuts} -->

End a new name with `/` to make a folder; `docs/notes/todo.txt` creates the missing folders. A taken name becomes `name(1).ext` on create; on rename, `enter` overwrites.

See: [Create and rename](https://superfile.dev/guides/file-operations/#create-and-rename)

### Delete

| Key | Action |
| --- | --- |
| `ctrl+d` / `delete` | Move to trash |
| `D` | Delete permanently |
<!-- {: .-shortcuts} -->

Both actions ask for confirmation. Without a usable trash, the dialog says the item will be deleted permanently. superfile cannot restore the trash.

See: [Delete](https://superfile.dev/guides/file-operations/#delete)

### Compress and extract

| Key | Action |
| --- | --- |
| `ctrl+a` | Compress to `.zip` |
| `ctrl+e` | Extract archive |
<!-- {: .-shortcuts} -->

`photo.jpg` becomes `photo.zip`, and selected items share one archive. Extraction creates a folder: `photos.tar.gz` becomes `photos/`. Reads `.zip`, `.tar`, `.gz`, `.tar.gz`, `.bz`, `.7z`, `.rar`, and `.iso`; not `.tar.bz2`, `.tgz`, `.xz`, or `.zst`.

See: [Compress and extract](https://superfile.dev/guides/file-operations/#compress-and-extract)

### Open and edit

| Key | Action |
| --- | --- |
| `enter` | Open with default app |
| `e` | Open in editor |
| `E` | Open folder in dir editor |
<!-- {: .-shortcuts} -->

`editor` sets the editor (`EDITOR` is the fallback), `dir_editor` sets the directory editor, and `[open_with]` maps extensions to GUI programs. Terminal editors such as `nvim` belong on `e`.

See: [Open files](https://superfile.dev/guides/file-operations/#open-files)

## Preview and metadata

### Preview

| Needs | Preview |
| --- | --- |
| **Nothing** | **Text and code**, **Images** |
| `pdftoppm` | **PDF** |
| `gs` | **PostScript** |
| `ffmpeg` | **Video** |
<!-- {: .-headers} -->

`f` toggles the panel. Images use the Kitty protocol in kitty, Ghostty, WezTerm, iTerm2, Konsole, and Warp. Elsewhere they render as half blocks and need `file_panel_bg` set to a full `#RRGGBB` color. SVG and ICO are not supported.

See: [File preview](https://superfile.dev/getting-started/image-preview/)

### Metadata

| Field | Shows |
| --- | --- |
| `Name`, `Size`, `Date modified` | Basic file information |
| `Permissions`, `Owner`, `Group` | Access information |
| `Architecture` | ELF, PE, or Mach-O type |
| `Attributes` | `lsattr`, `chflags`, or RHSAD |
| `MD5Checksum` | With `enable_md5_checksum` |

Press `m` to focus the panel. A folder's size shows `(focus)` until then; focusing sums every file and can be slow. `metadata = true` adds exiftool fields, and `enable_md5_checksum = true` hashes each file. Restart after changing either.

See: [Metadata](https://superfile.dev/guides/metadata/)

## Prompt

### Shell mode

```text
: git status
```
<!-- {: data-highlight=": git status"} -->

Runs in the focused folder with `/bin/sh` and shows the output and exit status. It has no input, so interactive commands such as `sudo` do not work; long output is cut off.

See: [Prompt](https://superfile.dev/guides/prompt/#shell-mode)

### SPF mode

```text
> cd ~/projects
> split
> open "My Documents"
```
<!-- {: data-highlight="cd ~/projects; split; open"} -->

`split`, `open <PATH>`, and `cd <PATH>` create or change panels. `${VAR}` and `$(cmd)` expand, `$VAR` does not; quote paths with spaces.

See: [SPF mode](https://superfile.dev/guides/prompt/#spf-mode)

## Customize

### Config

#### ~/.config/superfile/config.toml

```toml
editor = "code --wait"
default_directory = "~/projects"
default_sort_type = 4
```
<!-- {: data-highlight="editor; default_directory; default_sort_type"} -->

Only the keys you set override the defaults. `spf --fix-config-file` adds missing keys after a backup, but drops comments; the default config lists every key.

See: [superfile config](https://superfile.dev/configure/superfile-config/)

### Hotkeys

#### ~/.config/superfile/hotkeys.toml

```toml
copy_items = ['ctrl+c', '']
cut_items = ['ctrl+x', '']
paste_items = ['ctrl+v', 'ctrl+w']
delete_items = ['ctrl+d', 'delete']
```
<!-- {: data-highlight="copy_items; cut_items; paste_items; delete_items"} -->

Each action takes a list of keys; write printable characters as-is and other keys by name (`enter`, `esc`, `pgup`, `f1`), with modifiers ordered `ctrl`, `alt`, `shift`; `''` is only a placeholder. The docs include a vim-like preset.

See: [Custom hotkeys](https://superfile.dev/configure/custom-hotkeys/)

### Themes

#### ~/.config/superfile/config.toml

```toml
theme = "gruvbox"
```
<!-- {: data-highlight="theme"} -->

Built-in themes live in `~/.config/superfile/theme`; add your own `<name>.toml` there and set `theme` to its name. Built-in theme files are overwritten on update, and a missing theme falls back to `catppuccin-mocha`.

See: [Custom theme](https://superfile.dev/configure/custom-theme/)

### Plugins

#### ~/.config/superfile/config.toml

```toml
metadata = true
zoxide_support = true
```

`metadata` needs exiftool, `zoxide_support` needs zoxide, and `enable_md5_checksum` needs nothing. Changing a plugin setting takes a restart.

See: [Plugin list](https://superfile.dev/list/plugin-list/)
