---
title: How to run a thread in a worktree
link_title: Thread worktrees in T3 Code
subtitle: Worktree threads in T3 Code
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Choose New worktree when starting a T3 Code thread, or run `t3 thread start . \"Fix login\" --worktree main` from the host CLI."
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "T3 Code CLI 0.1.13."
last_verified_at: 2026-12-06
keywords: [T3 Code worktree, thread branch, parallel agents]
links:
  - title: Working with threads
    url: https://t3.codes/docs/thread-sidebar
  - title: T3 Code cheatsheet
    url: /t3-code
---

## Worktree threads
<!-- {: .-snippets} -->

### Start from the CLI
<!-- {: .-snippet} -->

```sh
t3 thread start . "Fix login" --worktree main
```
<!-- {: data-highlight="--worktree"} -->

**Creates an isolated branch.** `--worktree` takes the base branch and gives the thread its own directory. See [Host scripts](https://t3.codes/docs/outside-agents#host-scripts-t3-thread).

### Start in the UI
<!-- {: .-snippet} -->

```text
New thread → pick a project
Workspace → New worktree
Send the first prompt
```

**Keeps parallel agents apart.** Each worktree thread gets its own Git branch and working directory. See [Working with threads](https://t3.codes/docs/thread-sidebar).

### Reuse an existing worktree
<!-- {: .-snippet} -->

```text
Open a worktree thread
New thread in this worktree
```

**Shares one checkout.** Threads in the same worktree share its branch, so T3 Code blocks branch switches while one is running. See [Working with threads](https://t3.codes/docs/thread-sidebar#start-a-thread).

### Clean up on settle
<!-- {: .-snippet} -->

```sh
cargo clean
```

**Runs on settle.** Enable *Run in the thread's worktree when the thread settles* on a project action at Settings → Projects → `<project>` → Actions, or set `"runOnSettle": true` in `t3.json`. See [Settlement rules](https://t3.codes/docs/thread-sidebar#settlement-rules-and-hooks).
