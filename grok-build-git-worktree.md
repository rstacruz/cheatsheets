---
title: How to run Grok Build CLI in a git worktree
link_title: Grok Build worktrees
subtitle: Isolate parallel sessions
logo: { src: /assets/logos/grok-build-v2.svg, mono: true }
category: Agents
layout: snippet
parent: /grok-build-cli
description: 'Run `grok -w` for an isolated session; name it with `grok --worktree=name` and clean up with `grok worktree list` and `rm`.'
last_verified_with: "Grok Build CLI 2.0.13."
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
links:
  - title: Grok Build CLI cheatsheet
    url: /grok-build-cli
  - title: Worktrees
    url: https://docs.grok.com/build/features/worktrees
  - title: CLI reference
    url: https://docs.grok.com/build/cli/reference
---

## Isolate sessions
<!-- {: .-snippets} -->

### Start in a worktree
<!-- {: .-snippet} -->

```bash
grok -w
```
<!-- {: data-highlight="grok -w"} -->

**Creates an isolated copy.** Worktrees live under `~/.grok/worktrees/` and start from HEAD, including uncommitted changes. See [Worktrees](https://docs.grok.com/build/features/worktrees).

### Name and base it
<!-- {: .-snippet} -->

```bash
grok --worktree=feat "refactor module X"
grok -w --ref main "fix the test"
```
<!-- {: data-highlight="--worktree=feat; --ref main"} -->

**Names the folder.** `=` keeps the prompt out of the name; `--ref` bases the checkout on a branch, tag, or commit. See [Starting one](https://docs.grok.com/build/features/worktrees#starting-one).

### Clean up
<!-- {: .-snippet} -->

```bash
grok worktree list
grok worktree rm --dry-run <ids...>
```
<!-- {: data-highlight="grok worktree rm"} -->

**Removes old copies.** `--dry-run` previews; `gc --max-age 7d` expires idle session worktrees. See [Housekeeping](https://docs.grok.com/build/features/worktrees#housekeeping).
