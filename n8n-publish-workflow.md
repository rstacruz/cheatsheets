---
title: How to publish an n8n workflow from the CLI
link_title: n8n publish workflow
subtitle: Publish and unpublish workflows
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Run `n8n publish:workflow --id=5` to publish the current draft, or `n8n publish:workflow --id=5 --versionId=abc` for an older version.'
last_verified_with: "n8n 3.4.1, Server CLI 2.49.9."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Use the command line
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line
  - title: v2.0 breaking changes
    url: https://docs.n8n.io/changelog/v20-breaking-changes
  - title: n8n cheatsheet
    url: /n8n
---

## Publish workflows
<!-- {: .-snippets} -->

### Publish a draft
<!-- {: .-snippet} -->

```bash
n8n publish:workflow --id=5
```
<!-- {: data-highlight="publish:workflow"} -->

**Publishes by ID.** Use `--versionId` to publish a specific historical version. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Unpublish a workflow
<!-- {: .-snippet} -->

```bash
n8n unpublish:workflow --id=5
```
<!-- {: data-highlight="unpublish:workflow"} -->

**Takes one offline.** Use `--all` to unpublish every workflow; `update:workflow` is deprecated since n8n 2.0. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).

### Find workflow IDs
<!-- {: .-snippet} -->

```bash
n8n list:workflow --active=true --onlyId
```
<!-- {: data-highlight="--onlyId"} -->

**Prints IDs only.** Pair them with `publish:workflow` or `unpublish:workflow`. See [CLI commands](https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line).
