---
title: How to install a LangBot plugin
link_title: Install a LangBot plugin
subtitle: Marketplace, upload, GitHub
logo: { set: icon-park-outline, name: robot-one }
category: Agents
layout: snippet
parent: /langbot
description: 'Install a LangBot plugin from the marketplace, a `.lbpkg` upload, or a GitHub Release, then enable it on the bot under Plugins and commands.'
last_verified_with: "LangBot 4.12.2, lbctl 0.6.12."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
fragments:
  - "plugin list"
  - "plugin install"
  - ".lbpkg"
  - "marketplace"
  - "plugin.yaml"
  - "Upload Local"
  - "asset_url"
  - "owner"
  - "release_tag"
  - "github"
  - "local"
  - "commands"
intro: |
  LangBot plugins add tools, commands, and event hooks from the extension marketplace. This sheet covers the three install sources and enabling a plugin.
links:
  - title: Plugins guide
    url: https://langbot.app/docs/en/plugin/plugin-intro
  - title: Extension marketplace
    url: https://space.langbot.app/market
---

## Installing plugins
<!-- {: .-snippets} -->

### From the marketplace
<!-- {: .-snippet} -->

#### Marketplace

```bash
lbctl plugin install marketplace \
  --file plugin.yaml --wait
```
<!-- {: data-highlight="marketplace"} -->

#### WebUI

```text
Plugins → Plugin Marketplace → Install
```
<!-- {: data-highlight="Plugin Marketplace"} -->

**Installs the latest compatible release.** The marketplace only lists versions compatible with your LangBot version, preferring stable releases. See [Plugins](https://langbot.app/docs/en/plugin/plugin-intro#installing-plugins).

### From a local upload
<!-- {: .-snippet} -->

```text
Plugins → Upload Local → select plugin.lbpkg
```
<!-- {: data-highlight="Upload Local"} -->

**Installs a shared `.lbpkg` file.** An incompatible LangBot version range triggers a warning and needs explicit confirmation before install proceeds. See [Plugins](https://langbot.app/docs/en/plugin/plugin-intro#installing-plugins).

### From GitHub Releases
<!-- {: .-snippet} -->

```bash
lbctl plugin install github \
  --file plugin.yaml --wait
```
<!-- {: data-highlight="lbctl plugin install"} -->

**Installs a GitHub release.** The file names `owner`, `repo`, `release_tag`, and an `asset_url` (or release/asset IDs); the CLI submits the same request as the WebUI. See [LangBot CLI](https://github.com/langbot-app/langbot-cli#plugin-and-skill).

### Enable on the bot
<!-- {: .-snippet} -->

```text
Bot → Plugins & commands
Enable all plugins — or pick plugins manually
```
<!-- {: data-highlight="Enable all plugins"} -->

**Activates plugin commands and hooks.** Installing alone changes nothing; new bots enable all plugins, and each route can use its own selection. See [Bots](https://langbot.app/docs/en/usage/platforms/readme#event-routing-plugins-and-message-policy).

### Configure and update
<!-- {: .-snippet} -->

```bash
lbctl plugin config get <author> <name>
lbctl plugin upgrade <author> <name> --wait
```
<!-- {: data-highlight="lbctl plugin config; lbctl plugin upgrade"} -->

**Tunes a plugin after install.** Read its config with `lbctl plugin config get`, fill the config page prompts, then update — only marketplace installs offer in-place updates. See [Plugins](https://langbot.app/docs/en/plugin/plugin-intro#plugin-management).
