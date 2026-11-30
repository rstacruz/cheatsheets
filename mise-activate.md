---
title: How to activate mise in your shell
link_title: Activate mise in your shell
subtitle: Bash, zsh and fish setup
logo: { src: /assets/logos/mise.svg, mono: true }
category: Package managers
layout: snippet
parent: /mise
description: 'Add `eval "$(mise activate zsh)"` to your interactive startup file; use `mise activate --shims` or `mise doctor` when activation is not working.'
tier: t1
last_verified_with: 'mise 2026.10.17 APIs.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "activate zsh"
  - "activate bash"
  - "activate fish"
  - "eval \"$(mise"
  - "| source"
  - "--shims"
  - "mise doctor"
  - "PATH"
  - "mise deactivate"
  - "~/.zshrc"
  - "~/.bashrc"
  - "config.fish"
  - "hook-env"
  - "--trace"
links:
  - title: mise cheatsheet
    url: ./mise
  - title: mise activate
    url: https://mise.jdx.dev/cli/activate.html
  - title: Shell setup
    url: https://mise.jdx.dev/shell-setup.html
  - title: Troubleshooting
    url: https://mise.jdx.dev/troubleshooting.html
---

## Shell setup
<!-- {: .-snippets} -->

### Add an activation line
<!-- {: .-snippet} -->

```bash
eval "$(mise activate zsh)"  # ~/.zshrc
eval "$(mise activate bash)" # ~/.bashrc
mise activate fish | source  # config.fish
eval "$(~/.local/bin/mise activate zsh)" # PATH
```
<!-- {: data-highlight="mise activate"} -->

**Activates on every prompt.** Add one line to your interactive startup file; use the absolute path when mise is off `PATH`, and move activation last if system tools win. See [shell setup](https://mise.jdx.dev/shell-setup.html).

### Use shims instead
<!-- {: .-snippet} -->

```bash
eval "$(mise activate zsh --shims)"
mise activate fish --shims | source
```
<!-- {: data-highlight="--shims"} -->

**Adds shims to PATH.** IDEs and scripts get the tool selected for the current directory, but project `[env]` is not exported into your shell. See [shims](https://mise.jdx.dev/dev-tools/shims.html#how-to-add-mise-shims-to-path).

### Diagnose a broken shell
<!-- {: .-snippet} -->

```bash
mise doctor           # activation and PATH
mise hook-env --trace # inspect the hook
mise deactivate       # undo in this shell
```
<!-- {: data-highlight="mise doctor"} -->

**Finds setup problems.** `doctor` reports `activated`, `shims_on_path`, and suggested fixes; the hook trace shows what each prompt changes. See [troubleshooting](https://mise.jdx.dev/troubleshooting.html).
