---
title: How to create an Orca worktree from a PR or branch
link_title: Create worktree from PR or branch
subtitle: PR and branch options
description: Run `orca worktree create --pr 123` to branch from a pull request, or pass `--branch fix/login` to name the git branch yourself.
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
layout: snippet
parent: /orca
last_verified_at: 2026-11-30
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-30
links:
  - title: Worktrees
    url: https://orca.dev/docs/model/worktrees
  - title: Orca CLI reference
    url: https://orca.dev/docs/cli/reference#worktrees
  - title: Orca cheatsheet
    url: /orca
---

## Create a worktree
<!-- {: .-snippets} -->

### From a pull request
<!-- {: .-snippet} -->

```sh
orca worktree create --name review-pr-123 \
  --pr 123
```
<!-- {: data-highlight="--pr 123"} -->

**Branches from a pull request.** The linked PR supplies the branch name and appears on the workspace card. See [task links](https://orca.dev/docs/model/worktrees#create-dialog-project-run-on-agent-and-task-links).

### Name the branch
<!-- {: .-snippet} -->

```sh
orca worktree create --name fix-login \
  --branch fix/login-race
```
<!-- {: data-highlight="--branch"} -->

**Sets the git branch.** Without `--branch`, Orca derives a name from the workspace name and may add a numeric suffix on a collision. See [branch naming](https://orca.dev/docs/model/worktrees#naming-the-branch).
