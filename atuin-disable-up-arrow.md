---
title: How to disable the Up arrow in Atuin
link_title: Disable Atuin Up arrow
subtitle: Leave Up to your shell
layout: snippet
parent: /atuin
category: Shell
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Atuin 18.28.0."
description: 'Run `atuin setup --only --no-up-arrow`, or set `bind_up_arrow = false` in ~/.atuin/config.toml and restart your shell.'
links:
  - title: Key Binding guide
    url: https://docs.atuin.sh/latest/configuration/key-binding/
---

## Disabling the Up arrow
<!-- {: .-snippets} -->

### Turn off the binding
<!-- {: .-snippet} -->

```bash
atuin setup --only --no-up-arrow
```
<!-- {: data-highlight="--no-up-arrow"} -->

**Leaves Up alone.** `--only` changes just this flag and nothing else; `Ctrl-R` keeps opening search. See [Key Binding](https://docs.atuin.sh/latest/configuration/key-binding/).

### Set it in config
<!-- {: .-snippet} -->

```toml
bind_up_arrow = false
```
<!-- {: data-highlight="bind_up_arrow"} -->

**Same result, by hand.** The setting is read when `atuin init` runs, so restart your shell after editing `~/.atuin/config.toml`. See [Config](https://docs.atuin.sh/latest/configuration/config/).

### Disable every binding
<!-- {: .-snippet} -->

```bash
export ATUIN_NOBIND=true
eval "$(atuin init zsh)"
```
<!-- {: data-highlight="ATUIN_NOBIND"} -->

**Binds no keys at all.** Put the export before the init line (zsh shown; use your shell); Atuin then only records history, and you open search with `atuin search -i`. See [Key Binding](https://docs.atuin.sh/latest/configuration/key-binding/#disable-up-arrow).
