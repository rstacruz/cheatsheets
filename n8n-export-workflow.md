---
title: How to export an n8n workflow to JSON
link_title: n8n export workflow
subtitle: Save a workflow as JSON
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Run `n8n export:workflow --id=5 --output=workflow.json` to save one workflow, or `n8n export:workflow --backup --output=backups/` to save them all.'
last_verified_with: "n8n 3.4.1, Server CLI 2.49.9."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Use the command line
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line
  - title: Export and import
    url: https://docs.n8n.io/build/manage-workflows/export-and-import
  - title: n8n cheatsheet
    url: /n8n
---

## Export workflows
<!-- {: .-snippets} -->

### Export one workflow
<!-- {: .-snippet} -->

```bash
n8n export:workflow --id=5 \
  --output=workflow.json
```
<!-- {: data-highlight="--output=workflow.json"} -->

**Writes one JSON file.** Find workflow IDs with `n8n list:workflow --onlyId`. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Back up all workflows
<!-- {: .-snippet} -->

```bash
n8n export:workflow --backup \
  --output=backups/latest/
```
<!-- {: data-highlight="--backup"} -->

**Writes one file each.** `--backup` combines `--all`, `--pretty`, and `--separate` into a readable folder. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Export a published version
<!-- {: .-snippet} -->

```bash
n8n export:workflow \
  --id=5 --published
```
<!-- {: data-highlight="--published"} -->

**Exports the live version.** Use `--version=<ID>` instead to export a specific historical version. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).
