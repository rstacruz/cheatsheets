---
title: How to use mise shims
link_title: Use mise shims
subtitle: Stable paths for editors
logo: { src: /assets/logos/mise.svg, mono: true }
category: Package managers
layout: snippet
description: 'Run `mise activate zsh --shims` or export `PATH="$HOME/.local/share/mise/shims:$PATH"` so editors find tools; `mise reshim` rebuilds shims after installs.'
tier: t1
last_verified_with: 'mise 2026.10.17 APIs.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "zsh --shims"
  - "mise/shims"
  - "PATH="
  - "mise reshim"
  - "--force"
  - "mise which node"
  - "which node"
  - "shims mode"
  - "mise activate"
  - "mise exec"
  - "node -v"
  - "[env]"
  - "reshim --force"
links:
  - title: mise cheatsheet
    url: ./mise
  - title: Shims
    url: https://mise.jdx.dev/dev-tools/shims.html
  - title: mise activate
    url: https://mise.jdx.dev/cli/activate.html
  - title: mise reshim
    url: https://mise.jdx.dev/cli/reshim.html
---

## Shims
<!-- {: .-snippets} -->

### Put shims on PATH
<!-- {: .-snippet} -->

```bash
eval "$(mise activate zsh --shims)"
export PATH="$HOME/.local/share/mise/shims:$PATH"
```
<!-- {: data-highlight="--shims"} -->

**Gives tools a fixed path.** Editors and GUI apps find the version selected for the current directory; your shell still needs `mise activate` for `[env]`. See [add shims to PATH](https://mise.jdx.dev/dev-tools/shims.html#how-to-add-mise-shims-to-path).

### Rebuild shims
<!-- {: .-snippet} -->

```bash
mise reshim         # after external installs
mise reshim --force # rebuild owned shims
mise which node     # real path, not shim
```
<!-- {: data-highlight="mise reshim"} -->

**Rebuilds after installs.** Run `reshim` when another package manager adds a CLI inside a tool install; `mise which` shows the executable a shim resolves to. See [mise reshim](https://mise.jdx.dev/cli/reshim.html).

### Shims or activation
<!-- {: .-snippet} -->

```bash
eval "$(mise activate zsh)"  # tools + env
which node           # shim path in shims mode
mise exec -- node -v # one command, no hook
```
<!-- {: data-highlight="mise activate"} -->

**Chooses an entry point.** Activation is for the shell you type into; shims serve programs that never see it; `mise exec` handles one command in CI. See [shims vs PATH](https://mise.jdx.dev/dev-tools/shims.html#shims-vs-path).
