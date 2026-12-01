---
title: How to execute an n8n workflow from the CLI
link_title: n8n execute workflow
subtitle: Run a workflow once
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Run `n8n execute --id=5` to execute a saved workflow once; `n8n execute --id=5 --rawOutput` prints only its JSON result.'
last_verified_with: "n8n 3.4.1, Server CLI 2.49.9."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Use the command line
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line
  - title: n8n cheatsheet
    url: /n8n
---

## Execute workflows
<!-- {: .-snippets} -->

### Run by ID
<!-- {: .-snippet} -->

```bash
n8n execute --id=5
```
<!-- {: data-highlight="execute --id="} -->

**Runs a saved workflow.** Get IDs from `n8n list:workflow --onlyId` first. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Print raw JSON
<!-- {: .-snippet} -->

```bash
n8n execute --id=5 --rawOutput
```
<!-- {: data-highlight="--rawOutput"} -->

**Omits extra output.** The `--file` option is gone; import a workflow before executing it by ID. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Run inside Docker
<!-- {: .-snippet} -->

```bash
docker exec -u node -it n8n n8n execute --id=5
```
<!-- {: data-highlight="docker exec"} -->

**Uses the container CLI.** The workflow and its credentials live in the container's database and volume. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).
