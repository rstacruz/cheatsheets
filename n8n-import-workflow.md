---
title: How to import an n8n workflow from JSON
link_title: n8n import workflow
subtitle: Restore a saved workflow
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Run `n8n import:workflow --input=workflow.json` to load a saved workflow; imported workflows start unpublished by default.'
last_verified_with: "n8n 3.4.1, Server CLI 2.49.9."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Use the command line
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line
  - title: n8n cheatsheet
    url: /n8n
---

## Import workflows
<!-- {: .-snippets} -->

### Import one file
<!-- {: .-snippet} -->

```bash
n8n import:workflow \
  --input=workflow.json
```
<!-- {: data-highlight="--input=workflow.json"} -->

**Loads one workflow.** The JSON must come from `export:workflow`; matching IDs overwrite existing workflows. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Import a backup directory
<!-- {: .-snippet} -->

```bash
n8n import:workflow \
  --separate --input=backups/
```
<!-- {: data-highlight="--separate"} -->

**Loads every JSON file.** Imports are unpublished by default; `--activeState=fromJson` keeps the exported state in multi-main mode. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Run inside Docker
<!-- {: .-snippet} -->

```bash
docker exec -u node -it n8n \
  n8n import:workflow \
  --input=/home/node/.n8n/workflow.json
```
<!-- {: data-highlight="docker exec"} -->

**Uses the container CLI.** Copy the JSON into the mounted volume, then run the CLI as the `node` user. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).
