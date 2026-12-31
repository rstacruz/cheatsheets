---
title: How to connect Claude Code or Codex to Strata
link_title: Connect Claude Code or Codex
subtitle: Point coding agents at Strata
logo: { set: icon-park-outline, name: chip }
category: Apps
layout: snippet
parent: /strata
description: 'Run `strata connect claude-code --write` or `strata connect codex --write` to point a coding agent at a running Strata server.'
last_verified_with: "Strata 0.2.29."
last_verified_at: 2026-12-09
created_at: 2026-12-09
updated: 2026-12-09
links:
  - title: Connection guide
    url: https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect
  - title: Terminal guide
    url: https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL.md
---

## Connect
<!-- {: .-snippets} -->

### Connect Claude Code
<!-- {: .-snippet} -->

```bash
strata connect claude-code --write
```
<!-- {: data-highlight="claude-code"} -->

**Writes Claude Code settings.** The command backs up the existing file and sets `ANTHROPIC_BASE_URL` to the server root. See [Connection guide](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect).

### Connect Codex CLI
<!-- {: .-snippet} -->

```bash
strata connect codex --write --show-key
```
<!-- {: data-highlight="codex"} -->

**Writes the Codex config.** It fills in `~/.codex/config.toml` with the server address and model; export the real `STRATA_API_KEY` the command prints, because the file only names the variable. See [Connection guide](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect).

### Check a connection
<!-- {: .-snippet} -->

```bash
strata connect codex --check --output json
```
<!-- {: data-highlight="--check"} -->

**Tests the setup.** It sends one prompt and one tool call; exit code 0 means both passed. See [Connection guide](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect).
