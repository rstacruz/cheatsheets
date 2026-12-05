---
title: How to grant GitHub access to a Paseo Hub agent
link_title: GitHub access in Paseo Hub
subtitle: Mint a scoped repository token
logo: { src: /assets/logos/paseo.svg, mono: true }
category: Agents
layout: snippet
parent: /paseo-hub
description: "Set `permissions` with `contents: write` and `pull_requests: write` to give a Hub agent scoped GitHub write access via `GH_TOKEN`."
last_verified_with: "Paseo Hub 0.12.0, Paseo CLI 0.19.1."
created_at: 2026-11-28
updated: 2026-11-28
last_verified_at: 2026-12-05
links:
  - title: GitHub access
    url: https://paseo.sh/docs/hub/github
  - title: Target and worktree
    url: https://paseo.sh/docs/hub/configuration/reference
---

## GitHub access
<!-- {: .-snippets} -->

### Give an agent write access
<!-- {: .-snippet} -->

```yaml
name: implement-request
on:
  github.issue_comment_created:
    connection: acme-github
    filters:
      repo: acme/project
      contains: "@paseo"
      from_users: [maintainer]
run:
  target:
    daemon: devbox
    cwd: /workspace/project
  agent:
    provider: codex
    mode: full-access
  github:
    connection: acme-github
    repositories: [acme/project]
    permissions:
      contents: write
      pull_requests: write
  prompt: Implement the issue and open a PR.
```
<!-- {: data-highlight="contents: write; pull_requests: write"} -->

**Mints a short-lived token.** Hub injects `GH_TOKEN` and process-scoped git config. See [GitHub access](https://paseo.sh/docs/hub/github).

### Isolate edits in a worktree
<!-- {: .-snippet} -->

```yaml
run:
  target:
    daemon: devbox
    cwd: /workspace/project
    worktree:
      mode: branch-off
      newBranch: ${{ paseo.execution.id }}
      base: origin/main
```
<!-- {: data-highlight="worktree"} -->

**Gives each run a branch.** Use a unique branch so retries and recovery reuse it. See [Target and worktree](https://paseo.sh/docs/hub/configuration/reference).

### Limit the repositories
<!-- {: .-snippet} -->

```yaml
run:
  github:
    connection: acme-github
    repositories: [acme/project]
```
<!-- {: data-highlight="repositories"} -->

**Defaults to read-only contents.** Requested permissions cannot exceed the GitHub App installation. See [GitHub access](https://paseo.sh/docs/hub/github).
