---
title: How to commit, push, and open a PR in T3 Code
link_title: Commit and open a PR
subtitle: Git actions in T3 Code
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Use a thread's Git actions to review the diff, commit, push, and open a PR; `gh pr create` links the PR back to the thread automatically."
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "T3 Code CLI 0.1.13."
last_verified_at: 2026-12-06
keywords: [T3 Code pull request, git actions, commit push]
links:
  - title: Source control
    url: https://t3.codes/docs/source-control
  - title: T3 Code cheatsheet
    url: /t3-code
---

## Review and ship
<!-- {: .-snippets} -->

### Review the turn diff
<!-- {: .-snippet} -->

```text
Right panel → Diff
Turn changes
Uncommitted
Changes
Commits
```
<!-- {: data-highlight="Turn changes"} -->

**Opens the right-panel diff.** Select a source to see a single turn, the working tree, the branch comparison, or local commits. See [Review turn changes](https://t3.codes/docs/source-control#review-turn-changes).

### Commit and push
<!-- {: .-snippet} -->

```text
Git actions → Commit
Git actions → Push
```
<!-- {: data-highlight="Commit; Push"} -->

**Uses the thread's Git actions.** Set the commit style in **Settings → Source control & issues**. See [Create, review, and merge pull requests](https://t3.codes/docs/source-control#create-review-and-merge-pull-requests).

### Open the pull request
<!-- {: .-snippet} -->

```sh
gh pr create
```
<!-- {: data-highlight="gh pr create"} -->

**Links the PR automatically.** Git actions can also commit, push, and open a PR with an AI-written title and body. See [Source control](https://t3.codes/docs/source-control#create-review-and-merge-pull-requests).

### Watch after pushing
<!-- {: .-snippet} -->

```text
Failed checks
New comments and reviews
Merge-queue drops
```

**Wakes the agent on events.** Ask a thread to watch a PR or toggle it in **Linked items**; the server polls every two minutes. See [Linked pull requests](https://t3.codes/docs/source-control#linked-pull-requests-and-watching).
