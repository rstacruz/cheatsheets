---
title: How to run a generated CLI-Anything harness
link_title: Run a generated CLI
subtitle: Install and run a harness
description: 'Run `cli-hub install drawio`, then `cli-anything-drawio --json project new -o /tmp/diagram.drawio`, or the bare command for its REPL.'
logo: { set: icon-park-outline, name: application }
category: Agent skills
layout: snippet
parent: /cli-anything
last_verified_with: "cli-anything-drawio 1.0.0, cli-hub 0.4.1."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: cli-hub README
    url: https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md
---

## Running a harness
<!-- {: .-snippets} -->

### Install it from the hub
<!-- {: .-snippet} -->

```bash
cli-hub install drawio
cli-anything-drawio
```
<!-- {: data-highlight="cli-hub install"} -->

**Installs `cli-anything-drawio`.** The bare command opens a REPL; `cli-hub launch drawio` runs it through the hub instead. See [cli-hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md).

### Run one command with JSON
<!-- {: .-snippet} -->

```bash
cli-anything-drawio --json \
  project new -o /tmp/diagram.drawio
```
<!-- {: data-highlight="--json"} -->

#### Output

```json
{
  "action": "new_project",
  "preset": "letter",
  "page_size": "850x1100",
  "saved_to": "/tmp/diagram.drawio"
}
```

**Returns machine-readable results.** `--json` goes before the subcommand; scripts can parse `saved_to` instead of scraping text. See [cli-hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md#what-gets-installed).

### Drive the REPL
<!-- {: .-snippet} -->

```text
$ cli-anything-drawio
◆ drawio ❯ help
◆ drawio ❯ new
◆ drawio ❯ shape add rectangle
◆ drawio ❯ save diagram.drawio
```

**Stateful session with undo.** REPL commands mutate the project in memory; `session undo` and `session redo` walk the history. See [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md).
