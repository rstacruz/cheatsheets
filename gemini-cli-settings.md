---
title: How to configure Gemini CLI settings
link_title: Gemini CLI settings
subtitle: Tune the CLI and TUI
logo: { src: /assets/logos/gemini.svg }
category: Agents
layout: snippet
parent: /gemini-cli
description: 'Edit `~/.gemini/settings.json` or `.gemini/settings.json`, open `/settings` in the TUI, and set keys such as `ui.theme` and `model.name`.'
last_verified_with: "Gemini CLI 0.72.0."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "/settings"
  - "settings.json"
  - ".gemini/"
  - "~/.gemini/"
  - "theme"
  - "name"
  - "GitHub"
  - "defaultApproval"
  - "checkpointing"
  - "flash"
  - "user"
  - "project"
  - "user settings"
  - "workspace"
links:
  - title: Gemini CLI cheatsheet
    url: /gemini-cli
  - title: Settings
    url: https://geminicli.com/docs/cli/settings/
  - title: Configuration
    url: https://geminicli.com/docs/reference/configuration/
---

## Configure the CLI
<!-- {: .-snippets} -->

### Open the editor
<!-- {: .-snippet} -->

```bash
/settings
```
<!-- {: data-highlight="/settings"} -->

**Opens the settings dialog.** The TUI edits the same JSON files you can change by hand. See [settings](https://geminicli.com/docs/cli/settings/).

### Find the files
<!-- {: .-snippet} -->

```bash
~/.gemini/settings.json       # user
.gemini/settings.json         # project
/etc/gemini-cli/settings.json # system override
```

**Uses user and project files.** Project settings override user settings; system settings override both. Environment variables and CLI flags win. See [configuration](https://geminicli.com/docs/reference/configuration/).

### Set a model and theme
<!-- {: .-snippet} -->

```json
{
  "model": { "name": "flash" },
  "ui": { "theme": "GitHub" }
}
```
<!-- {: data-highlight="name; theme"} -->

**Changes the defaults.** Use a model alias or a concrete model name; `/model manage` also opens a picker. See [settings](https://geminicli.com/docs/cli/settings/).

### Enable checkpoints
<!-- {: .-snippet} -->

```json
{
  "general": {
    "checkpointing": { "enabled": true }
  }
}
```
<!-- {: data-highlight="checkpointing"} -->

**Allows `/restore` to undo edits.** Checkpointing is off by default and needs a restart after enabling. See [configuration](https://geminicli.com/docs/reference/configuration/).

### Set approval defaults
<!-- {: .-snippet} -->

```json
{
  "general": {
    "defaultApprovalMode": "auto_edit"
  },
  "security": {
    "disableYoloMode": true
  }
}
```
<!-- {: data-highlight="defaultApprovalMode; disableYoloMode"} -->

**Sets the starting mode.** `default` prompts and `plan` is read-only; `auto_edit` allows edits. `security.disableYoloMode` blocks YOLO even when requested by flag. See [settings](https://geminicli.com/docs/cli/settings/).
