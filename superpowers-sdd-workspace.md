---
title: How to start a Superpowers SDD workspace
link_title: SDD workspace
subtitle: Set up the plan ledger
logo: { set: icon-park-outline, name: power }
category: Agents
layout: snippet
parent: /superpowers
description: "Run `bash <skill-dir>/scripts/sdd-workspace PLAN_FILE` by absolute path from the project root to create the `.superpowers/sdd/` ledger for a plan."
last_verified_with: "obra/superpowers 7.0.2."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Superpowers cheatsheet
    url: ./superpowers
  - title: Subagent-driven development
    url: https://github.com/obra/superpowers/blob/v7.0.2/skills/subagent-driven-development/SKILL.md
---

## Workspace
<!-- {: .-snippets} -->

### Create the workspace
<!-- {: .-snippet} -->

```bash
bash <skill-dir>/scripts/sdd-workspace PLAN_FILE
# <repo>/.superpowers/sdd/<plan>/
```
<!-- {: data-highlight="sdd-workspace"} -->

**Names one directory per plan.** `<skill-dir>` is the installed skill directory; run from the project working tree. The workspace holds the ledger, briefs, reports, and review packages. See [subagent-driven-development](https://github.com/obra/superpowers/blob/v7.0.2/skills/subagent-driven-development/SKILL.md).

### Read the ledger
<!-- {: .-snippet} -->

```bash
cat .superpowers/sdd/<plan>/progress.md
# first line names the plan file
```
<!-- {: data-highlight="progress.md"} -->

**Resumes from written state.** A ledger for another plan is not yours; start a fresh one instead. See [resuming](https://github.com/obra/superpowers/blob/v7.0.2/skills/subagent-driven-development/references/resuming.md).

### From another directory
<!-- {: .-snippet} -->

```bash
bash <skill-dir>/scripts/sdd-workspace \
  -C /path/to/repo PLAN_FILE
```
<!-- {: data-highlight="-C /path/to/repo"} -->

**Targets another working tree.** The SDD helpers accept `-C DIR` like `git -C` does. See [sdd-workspace](https://github.com/obra/superpowers/blob/v7.0.2/skills/subagent-driven-development/scripts/sdd-workspace).
