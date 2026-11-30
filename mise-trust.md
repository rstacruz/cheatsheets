---
title: How to trust a mise config
link_title: Trust a mise config
subtitle: Control which configs run code
logo: { src: /assets/logos/mise.svg, mono: true }
category: Package managers
layout: snippet
description: 'Run `mise trust` for the nearest config, `mise trust --all` for a directory; `trusted_config_paths` and git worktrees decide what stays trusted.'
tier: t1
last_verified_with: 'mise 2026.10.17 APIs.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "mise trust"
  - "--all"
  - "--show"
  - "whole tree"
  - "--ignore"
  - "mise untrust"
  - "trusted_config"
  - "paranoid"
  - "mise.toml"
  - "config root"
  - "MISE_PARANOID"
  - "[settings]"
  - "worktrees"
links:
  - title: mise cheatsheet
    url: ./mise
  - title: mise trust
    url: https://mise.jdx.dev/cli/trust.html
  - title: Configuration trust
    url: https://mise.jdx.dev/security.html#configuration-trust
  - title: Paranoid mode
    url: https://mise.jdx.dev/paranoid.html
---

## Trust
<!-- {: .-snippets} -->

### Trust a config
<!-- {: .-snippet} -->

```bash
mise trust                     # nearest config
mise trust ~/src/app/mise.toml # config root
mise trust --show              # current status
```
<!-- {: data-highlight="mise trust"} -->

**Trusts code-bearing configs.** In normal mode, tool-only files need no trust and commands such as `mise run` trust the active config automatically. See [mise trust](https://mise.jdx.dev/cli/trust.html).

### Trust a directory
<!-- {: .-snippet} -->

```bash
mise trust --all       # dir and subdirs
mise trust --ignore    # skip this config
mise untrust mise.toml # undo trust
```
<!-- {: data-highlight="--all"} -->

**Trusts a whole tree.** `--all` covers the current directory, its parents, and subdirectories; `--ignore` and `untrust` refuse or revoke trust. See [mise trust](https://mise.jdx.dev/cli/trust.html).

### Trust by path
<!-- {: .-snippet} -->

#### Global config

```toml
[settings]
trusted_config_paths = ["~/work/trusted"]
```
<!-- {: data-highlight="trusted_config_paths"} -->

#### Paranoid mode

```bash
MISE_PARANOID=1 mise trust mise.toml
```

**Pre-approves known paths.** `trusted_config_paths` only works in global config; paranoid mode requires content-bound trust for other files. Outside paranoid mode, trust in the main checkout also covers the same path in git worktrees. See [configuration trust](https://mise.jdx.dev/security.html#configuration-trust).
