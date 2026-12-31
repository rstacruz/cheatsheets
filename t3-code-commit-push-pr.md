---
title: How to commit, push, and open a PR in T3 Code
link_title: Commit and open a PR
subtitle: Git actions in T3 Code
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Use a thread's Git actions to review the diff, commit, push, and open a PR; `gh pr create` links the PR back to the thread automatically."
created_at: 2026-12-06
updated: 2027-01-01
last_verified_with: "T3 Code CLI 0.1.18."
last_verified_at: 2027-01-01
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
Latest turn
Uncommitted
Changes
Commits
```
<!-- {: data-highlight="Latest turn"} -->

**Opens the right-panel diff.** Choose Latest turn or Turn and a number, the working tree, the base-branch comparison, or local commits. See [Review turn changes](https://t3.codes/docs/source-control#review-turn-changes).

### Commit and push
<!-- {: .-snippet} -->

```text
Git actions → Commit
Git actions → Push
```
<!-- {: data-highlight="Commit; Push"} -->

**Uses the thread's Git actions.** Enable them in **Settings → Appearance → Thread details → Git actions**. See [Create, review, and merge pull requests](https://t3.codes/docs/source-control#create-review-and-merge-pull-requests).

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
Checks passing or failing
Approval requests, reviews, comments
Conflicts, merge, or closure
```

**Watches PR events.** Ask a thread to watch the PR or toggle the eye in thread details. See [Linked pull requests](https://t3.codes/docs/source-control#linked-pull-requests-and-watching).
