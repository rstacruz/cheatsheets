---
title: How to run an agent task in an Orca worktree
link_title: Run an Orca agent task
subtitle: Start agents in worktrees
description: Run `orca worktree create --prompt` to start an agent on a task in an isolated worktree; add `--model gpt-6-astra --effort high` to pick a model.
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
layout: snippet
parent: /orca-cli
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
tier: t3
links:
  - title: Orca CLI reference
    url: https://orca.dev/docs/cli/reference#worktrees
  - title: Worktrees
    url: https://orca.dev/docs/model/worktrees
---

## Starting tasks
<!-- {: .-snippets} -->

### Start a task
<!-- {: .-snippet} -->

```bash
orca worktree create --name fix-login \
  --agent claude \
  --prompt "Fix the flaky login test" \
  --json
```
<!-- {: data-highlight="orca worktree create"} -->

**Starts an isolated worktree agent.** The reply's `outcome.kind` says whether it opened as chat or terminal. See [worktrees](https://orca.dev/docs/cli/reference#worktrees).

### Pick a model
<!-- {: .-snippet} -->

```bash
orca worktree create --name audit \
  --agent codex \
  --model gpt-6-astra --effort high \
  --prompt "Audit billing settings" \
  --json
```
<!-- {: data-highlight="--model gpt-6-astra"} -->

**Overrides the agent model.** `--effort` requires `--model`, and both last for that launch only. See [agent startup flags](https://orca.dev/docs/cli/reference#worktrees).

### Force a surface
<!-- {: .-snippet} -->

```bash
orca agent launch --agent codex \
  --worktree active --surface terminal \
  --prompt "Run the focused tests" \
  --json
```
<!-- {: data-highlight="--surface terminal"} -->

**Forces chat or terminal.** Without `--surface`, the per-agent Chat or CLI setting decides. See [agent launch](https://orca.dev/docs/cli/reference#launch-an-agent-in-an-existing-workspace).

### Launch another agent
<!-- {: .-snippet} -->

```bash
orca agent launch --agent claude \
  --worktree active --prompt "Review this diff" \
  --focus --json
```
<!-- {: data-highlight="orca agent launch"} -->

**Adds an agent in place.** Omit `--focus` to keep the new tab in the background. See [agent launch](https://orca.dev/docs/cli/reference#launch-an-agent-in-an-existing-workspace).
