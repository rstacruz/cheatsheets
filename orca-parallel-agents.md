---
title: How to run parallel agents in Orca
link_title: Run parallel agents
subtitle: Race agents on one task
description: Create one worktree per agent with `orca worktree create --agent`, then drag their tabs side by side to compare results.
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
layout: snippet
parent: /orca
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Your first 3-agent session
    url: https://orca.dev/docs/first-session
  - title: Parallel agents recipe
    url: https://orca.dev/docs/recipes/parallel-agents
  - title: Orca cheatsheet
    url: /orca
---

## Race agents
<!-- {: .-snippets} -->

### Start the first approach
<!-- {: .-snippet} -->

```sh
orca worktree create --name try-hooks \
  --agent claude
```
<!-- {: data-highlight="--agent claude"} -->

**Starts the first approach.** Name the worktree after the approach, not the agent, so the diff is easy to identify later. See [first session](https://orca.dev/docs/first-session).

### Add a second agent
<!-- {: .-snippet} -->

```sh
orca worktree create --name try-hooks-2 \
  --agent codex
```
<!-- {: data-highlight="--agent codex"} -->

**Runs a second agent.** Each worktree has its own branch and files, so parallel agents cannot overwrite each other. See [parallel agents](https://orca.dev/docs/recipes/parallel-agents).

### Watch them side by side
<!-- {: .-snippet} -->

```text
Cmd-J   jump between worktrees
Cmd-\   split the current pane
```

**Splits the view.** Drag a tab to an edge or use the split chord to watch both agents at once. See [tabs and splits](https://orca.dev/docs/model/tabs-panes-splits).

### Delete a loser
<!-- {: .-snippet} -->

```sh
orca worktree rm --worktree name:try-hooks-2
```
<!-- {: data-highlight="worktree rm"} -->

**Removes a losing checkout.** Review its diff first; Orca keeps a branch whose commits it cannot prove merged. See [worktree lifecycle](https://orca.dev/docs/model/worktrees#per-feature-lifecycle).
