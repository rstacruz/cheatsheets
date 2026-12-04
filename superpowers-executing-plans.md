---
title: How to execute a Superpowers plan inline
link_title: Superpowers executing plans
subtitle: Execute a plan inline
logo: { set: icon-park-outline, name: power }
category: Agents
layout: snippet
parent: /superpowers
description: "Use `executing-plans` for inline work with one final review; `subagent-driven-development` reviews each task. Both share one `.superpowers/sdd/` ledger."
last_verified_with: "obra/superpowers 7.0.2."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Superpowers cheatsheet
    url: ./superpowers
  - title: Executing plans
    url: https://github.com/obra/superpowers/blob/v7.0.2/skills/executing-plans/SKILL.md
---

## Run a task
<!-- {: .-snippets} -->

### Choose an executor
<!-- {: .-snippet} -->

```text
executing-plans → inline, one final review
subagent-driven-development → per-task review
```
<!-- {: data-highlight="executing-plans; subagent-driven-development"} -->

**Picks the review cadence.** `executing-plans` runs when inline work was chosen or no subagent tool exists; the ledger is shared. See [writing-plans](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-plans/SKILL.md).

### Take the task
<!-- {: .-snippet} -->

```bash
bash scripts/task-start PLAN_FILE 1
```
<!-- {: data-highlight="task-start"} -->

**Prints the brief and BASE.** Read the brief for every task, even one you remember; it holds the exact values and test cases. See [executing-plans](https://github.com/obra/superpowers/blob/v7.0.2/skills/executing-plans/SKILL.md).

### Complete the task
<!-- {: .-snippet} -->

```bash
bash scripts/task-done PLAN_FILE 1 BASE \
  -- npm test
```
<!-- {: data-highlight="task-done"} -->

**Writes the ledger on green.** A failing test command records nothing; the task stays open. See [task completion](https://github.com/obra/superpowers/blob/v7.0.2/skills/executing-plans/SKILL.md).

### Record a ruling
<!-- {: .-snippet} -->

```text
Ruling: <decision> — <why> — <cost if wrong>
```
<!-- {: data-highlight="Ruling:"} -->

**Decides without stalling.** Conflicts and plan defects get a ruling in the ledger, then a fresh review of the whole branch. See [rulings](https://github.com/obra/superpowers/blob/v7.0.2/skills/executing-plans/SKILL.md).
