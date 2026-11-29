---
title: How to create an Orca worktree
link_title: Create an Orca worktree
subtitle: One task, one worktree
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
layout: snippet
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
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

### From the current repo
<!-- {: .-snippet} -->

```sh
orca worktree create --name fix-login \
  --agent claude
```
<!-- {: data-highlight="orca worktree create"} -->

**Creates and starts an agent.** Orca infers the repo from the current checkout and launches Claude in the worktree's first terminal. See [worktrees](https://orca.dev/docs/model/worktrees).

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
