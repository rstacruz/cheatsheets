---
title: How to update mise
link_title: Update mise and tools
subtitle: Binary, tools and auto-updates
logo: { src: /assets/logos/mise.svg, mono: true }
category: Package managers
layout: snippet
parent: /mise
description: 'Run `mise self-update` for the binary, `mise upgrade` for tools, and `mise upgrade --bump node` past a range; `self_update.auto` enables auto-updates.'
tier: t1
last_verified_with: 'mise 2026.10.17 APIs.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "mise self-update"
  - "mise upgrade"
  - "--bump"
  - "upgrade node"
  - "mise.toml"
  - "-y"
  - "settings set"
  - "self_update.auto"
  - "mise settings"
  - "brew upgrade"
  - "apt upgrade"
  - "upgrade --bump"
  - "--dry-run"
links:
  - title: mise cheatsheet
    url: ./mise
  - title: mise self-update
    url: https://mise.jdx.dev/cli/self-update.html
  - title: mise upgrade
    url: https://mise.jdx.dev/cli/upgrade.html
  - title: Updating mise
    url: https://mise.jdx.dev/installing-mise.html#updating
---

## Updates
<!-- {: .-snippets} -->

### Update the binary
<!-- {: .-snippet} -->

```bash
mise self-update     # eligible release
mise self-update -y  # skip prompt
```
<!-- {: data-highlight="mise self-update"} -->

**Updates the mise binary.** The command fetches the newest eligible release and verifies it; `-y` skips confirmation. See [mise self-update](https://mise.jdx.dev/cli/self-update.html).

### Upgrade tools
<!-- {: .-snippet} -->

```bash
mise upgrade            # within range
mise upgrade node       # one tool
mise upgrade --bump node # rewrite config
mise upgrade --dry-run  # preview
```
<!-- {: data-highlight="mise upgrade"} -->

**Upgrades configured tools.** `mise upgrade` keeps the range in `mise.toml`; `--bump` moves past it and rewrites the request. See [mise upgrade](https://mise.jdx.dev/cli/upgrade.html).

### Auto-update and packages
<!-- {: .-snippet} -->

```bash
mise settings set self_update.auto true
brew upgrade mise  # Homebrew
sudo apt upgrade mise # apt
```
<!-- {: data-highlight="mise settings set; brew upgrade; apt upgrade"} -->

**Keeps mise current.** `self_update.auto` updates installer-built binaries; Homebrew and apt installs upgrade through their package manager. See [settings](https://mise.jdx.dev/configuration/settings.html#self_update.auto), [updating mise](https://mise.jdx.dev/installing-mise.html#updating).
