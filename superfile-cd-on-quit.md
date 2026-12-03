---
title: How to make superfile change the shell directory on exit
link_title: superfile cd on quit
subtitle: Follow the last folder
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "Set `cd_on_quit = true` and wrap `spf` in a shell function that sources the lastdir file so the shell follows the folder you left."
last_verified_with: "superfile 1.6.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: cd on quit
    url: https://superfile.dev/guides/shell-integration/#cd-on-quit
  - title: superfile cheatsheet
    url: /superfile
---

## Changing directory on exit
<!-- {: .-snippets} -->

### Enable cd on quit
<!-- {: .-snippet} -->

#### ~/.config/superfile/config.toml

```toml
cd_on_quit = true
```
<!-- {: data-highlight="cd_on_quit"} -->

**Enables cd on quit.** On exit, superfile writes a `cd` command to the lastdir file; the shell function in the next card sources it. See [cd on quit](https://superfile.dev/guides/shell-integration/#cd-on-quit).

### Add the bash function
<!-- {: .-snippet} -->

```sh
spf() {
  if SPF_LAST_DIR="$(
    command spf path-list --lastdir-file
  )"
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

**Sources the last directory.** Add it to `~/.bashrc` or `~/.zshrc`, then reload the file. See [cd on quit](https://superfile.dev/guides/shell-integration/#cd-on-quit).

### Fish version
<!-- {: .-snippet} -->

```fish
function spf
  set spf_last_dir (
    command spf path-list --lastdir-file
  )
  command spf $argv
  if test -f "$spf_last_dir"
    source "$spf_last_dir"
    rm -f "$spf_last_dir"
  end
end
```
<!-- {: data-highlight="function spf"} -->

**Wraps the same lookup.** Add it to `~/.config/fish/config.fish`; the PowerShell version is in the docs. See [cd on quit](https://superfile.dev/guides/shell-integration/#cd-on-quit).
