---
title: Superpowers skills
subtitle: Agentic development methodology
logo: { set: icon-park-outline, name: power }
category: Agents
tier: t2
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: "obra/superpowers 7.0.2."
fragments:
  - "brainstorming"
  - "writing-plans"
  - "sdd-workspace"
  - "executing-plans"
  - "task-start PLAN"
  - "task-done"
  - "review-package"
  - "progress.md"
  - ".worktrees/"
  - "specs/YYYY-MM-DD"
  - "plans/YYYY-MM-DD"
  - "--project-dir"
  - "BASE_SHA"
  - "HEAD_SHA"
  - "Use when..."
  - "failing test"
  - "diagnose"
  - "SKILL.md"
keywords: [superpowers, obra, agent skills, brainstorming, subagent-driven development]
intro: |
  [Superpowers](https://github.com/obra/superpowers) is a skills-based development methodology for coding agents: brainstorm, plan, execute with tests, review, then finish the branch.
links:
  - title: GitHub repository
    url: https://github.com/obra/superpowers
  - title: Basic workflow
    url: https://github.com/obra/superpowers#the-basic-workflow
  - title: Agent skills format
    url: /skills
  - title: Matt Pocock skills
    url: /mattpocock-skills
---

## Getting started

### What it is

| Layer | What it supplies |
| --- | --- |
| Skill pack | 15 skills in `SKILL.md` |
| Bootstrap | Invoke a skill before responding |
| Methodology | Design → plan → execute → review → finish |

See: [Superpowers](https://github.com/obra/superpowers)

### Install

| Command | Harness |
| --- | --- |
| `/plugin install superpowers@claude-plugins-official` | Claude Code |
| `/plugin marketplace add obra/superpowers-marketplace` | Claude marketplace (first) |
| `/plugin install superpowers@superpowers-marketplace` | Claude marketplace |
| `gemini extensions install https://github.com/obra/superpowers` | Gemini CLI |
| `"plugins": ["superpowers@git+https://github.com/obra/superpowers.git"]` | OpenCode V2 |
| `pi install git:github.com/obra/superpowers` | Pi |
| `/add-plugin superpowers` | Cursor |
| --- | --- |
| `copilot plugin marketplace add obra/superpowers-marketplace` | Copilot CLI (first) |
| `copilot plugin install superpowers@superpowers-marketplace` | Copilot CLI |
| `/plugins` → search `superpowers` → Install | Codex |
| `devin plugins install obra/superpowers` | Devin CLI |
| `/plugins install https://github.com/obra/superpowers` | Kimi Code |
| `hermes plugins install obra/superpowers --enable` | Hermes |

Install once per harness; each one loads its own copy of the skills.

See: [Installation](https://github.com/obra/superpowers#installation)

### Verify

```text
Let's make a react todo list
# brainstorming must fire before any code is written
```
<!-- {: data-highlight="Let's make a react todo list"} -->

A wrong install usually shows up here: the agent starts building without asking about intent.

See: [Acceptance test](https://github.com/obra/superpowers/blob/v7.0.2/AGENTS.md), [Verify install](./superpowers-verify-install)

### How skills load

```text
SessionStart → hooks/session-start → using-superpowers
Claude Code: /superpowers:brainstorming
OpenCode:    skill tool → name: brainstorming
```
<!-- {: data-highlight="/superpowers:brainstorming"} -->

Namespacing is harness-specific. The bootstrap announces `Using [skill] to [purpose]` before following it.

See: [using-superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/using-superpowers/SKILL.md)

## The pipeline

### Flow

```mermaid
flowchart LR
  accTitle: Superpowers workflow
  accDescr: Design, isolate, plan, execute, review, finish.
  B["`**brainstorming**<br>agreed design`"]
  W["`**using-git-worktrees**<br>isolated branch`"]
  P["`**writing-plans**<br>bite-sized tasks`"]
  S["`**subagent-driven-development**<br>review each task`"]
  I["`**executing-plans**<br>one context`"]
  R["`**requesting-code-review**<br>severity report`"]
  F["`**finishing-a-development-branch**<br>merge or PR`"]
  B --> W --> P --> S --> R --> F
  P --> I --> R
```

See: [Basic workflow](https://github.com/obra/superpowers#the-basic-workflow)

### Design gate

```text
docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md
# goals, non-goals, constraints, approaches
```
<!-- {: data-highlight="docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md"} -->

Small changes get agreed in chat. Projects get a committed design doc before anything is planned or built.

See: [brainstorming](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md)

### Plan format

```md
# Feature Implementation Plan
**Goal:** one sentence
**Architecture:** the approach
**Tech Stack:** libraries
**Spec:** docs/superpowers/specs/YYYY-MM-DD-feature-design.md

## Global Constraints
- One-line project-wide rules

## Review Focus
- What reviewers must check

### Task 1: short name
- [ ] Write the failing test — `path/to/test.ts`
- [ ] Run `npm test <file>`
- [ ] Expected: RED, then GREEN
```
<!-- {: data-highlight="## Global Constraints"} -->

Plans go to `docs/superpowers/plans/YYYY-MM-DD-<feature>.md`. Each task names exact files, interfaces, and verification.

See: [writing-plans](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-plans/SKILL.md)

### SDD or inline

| Mode | Reviews | Pick it when |
| --- | --- | --- |
| `subagent-driven-development` | Spec and quality review after every task | Tasks are independent and a subagent tool exists |
| `executing-plans` | One fresh review of the whole branch | Inline execution was chosen or no subagent tool exists |

Both executors share the same ledger, so a plan can change modes mid-flight.

See: [Execution choice](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-plans/SKILL.md)

### Worktrees

```bash
# check whether this is already a worktree
git rev-parse --git-dir --git-common-dir \
  --show-superproject-working-tree
```

```bash
# create the isolated worktree
git worktree add .worktrees/feature -b feature
```
<!-- {: data-highlight="git worktree add"} -->

Prefer a native worktree tool when the harness has one. Run project setup and a clean baseline test before planning.

See: [using-git-worktrees](https://github.com/obra/superpowers/blob/v7.0.2/skills/using-git-worktrees/SKILL.md), [Git worktrees](/git-worktrees)

## Skills reference

### Trigger table

| Skill | Fires when | Produces |
| --- | --- | --- |
| `using-superpowers` | Every session start | Skill-before-response rule |
| `brainstorming` | Before building anything | Agreed design or design doc |
| `using-git-worktrees` | Design approved | Isolated worktree and baseline |
| `writing-plans` | Design ready | Bite-sized TDD tasks |
| `subagent-driven-development` | Independent tasks | Fresh implementer per task |
| --- | --- | --- |
| `executing-plans` | Inline execution chosen | Same ledger, one context |
| `test-driven-development` | Any feature or fix | RED → GREEN → REFACTOR |
| `systematic-debugging` | Any bug or test failure | Root cause before a fix |
| `verification-before-completion` | Before claiming done | Fresh command output |
| `requesting-code-review` | Between tasks and before merge | Reviewer brief with SHAs |
| --- | --- | --- |
| `receiving-code-review` | On review comments | Verified, one-at-a-time fixes |
| `dispatching-parallel-agents` | 2+ independent problems | Concurrent domain agents |
| `finishing-a-development-branch` | Tests green, work complete | Merge, PR, or keep menu |
| `diagnosing-superpowers` | A session went wrong | Evidence-cited postmortem |
| `writing-skills` | Creating or editing a skill | TDD-authored `SKILL.md` |
<!-- {: .-headers} -->

See: [Skills library](https://github.com/obra/superpowers#whats-inside)

### Quality laws

```text
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```
<!-- {: data-highlight="NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST"} -->

- **Debug** Root cause → pattern → hypothesis → fix; 3 failed fixes means question the architecture.
- **Verify** No done claim without fresh command output and its exit code.
- **Receive** Verify feedback against the code; fix one item at a time.
<!-- {: .-term-tiles} -->

See: [test-driven-development](https://github.com/obra/superpowers/blob/v7.0.2/skills/test-driven-development/SKILL.md)

### Review loop

```bash
BASE_SHA=$(git rev-parse HEAD~1)
# or: git merge-base origin/main HEAD

HEAD_SHA=$(git rev-parse HEAD)
```
<!-- {: data-highlight="BASE_SHA; HEAD_SHA"} -->

The reviewer brief fills `{DESCRIPTION}`, `{PLAN_OR_REQUIREMENTS}`, `{BASE_SHA}`, and `{HEAD_SHA}`. Critical and Important issues block progress; Minor ones wait.

See: [requesting-code-review](https://github.com/obra/superpowers/blob/v7.0.2/skills/requesting-code-review/SKILL.md), [Code review snippet](./superpowers-code-review)

### Parallel agents

```text
2+ independent tasks, no shared state → one subagent per domain
Related failures or shared state     → do not fan out
```
<!-- {: data-highlight="2+ independent tasks"} -->

Each agent owns one problem domain. Do not dispatch parallel implementers for a single plan: they conflict.

See: [dispatching-parallel-agents](https://github.com/obra/superpowers/blob/v7.0.2/skills/dispatching-parallel-agents/SKILL.md)

## Workspaces

### SDD workspace

```bash
bash <skill-dir>/scripts/sdd-workspace PLAN_FILE
# <repo>/.superpowers/sdd/feature/progress.md
```
<!-- {: data-highlight="sdd-workspace"} -->

Run by absolute path from the project working tree. `<skill-dir>` is the installed skill directory; each plan owns one git-ignored ledger.

See: [subagent-driven-development](https://github.com/obra/superpowers/blob/v7.0.2/skills/subagent-driven-development/SKILL.md), [SDD workspace](./superpowers-sdd-workspace)

### Inline ledger

```bash
# take a task
bash <skill-dir>/scripts/task-start PLAN_FILE 1
```
<!-- {: data-highlight="task-start"} -->

```bash
# record completion
bash <skill-dir>/scripts/task-done PLAN_FILE 1 BASE \
  -- npm test
```
<!-- {: data-highlight="task-done"} -->

Use the `executing-plans` skill directory and run from the project working tree. `task-done` writes the ledger only when the test command passes; deviations get a `Ruling:` line.

See: [executing-plans](https://github.com/obra/superpowers/blob/v7.0.2/skills/executing-plans/SKILL.md), [Executing plans](./superpowers-executing-plans)

### Visual companion

```bash
bash <skill-dir>/scripts/start-server.sh \
  --project-dir /path/to/project --open
```
<!-- {: data-highlight="start-server.sh"} -->

The agent writes HTML to `screen_dir`; the server serves it and records clicks in `state_dir/events`. `--project-dir` is the project root, not the skill directory. Set `SUPERPOWERS_DISABLE_TELEMETRY` to opt out of the version ping.

See: [Visual companion](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/visual-companion.md), [Design doc](./superpowers-brainstorming)

## Finishing

### Three options

```text
1. Merge back to the base branch
2. Push and open a Pull Request
3. Keep the branch as-is
# detached HEAD: options 2 and 3 only
```

Discard is not on the menu: it happens only when asked for in so many words, then needs a typed `discard`.

See: [finishing-a-development-branch](https://github.com/obra/superpowers/blob/v7.0.2/skills/finishing-a-development-branch/SKILL.md)

### Cleanup

```bash
# remove the worktree
git worktree remove .worktrees/feature
```

```bash
# prune stale worktree metadata
git worktree prune
```

```bash
# delete the merged branch
git branch -d feature
```

Capture `git rev-parse --show-toplevel` before leaving the worktree; cleanup needs that path.

See: [finishing-a-development-branch](https://github.com/obra/superpowers/blob/v7.0.2/skills/finishing-a-development-branch/SKILL.md), [Git worktrees](/git-worktrees)

## Troubleshooting

### Diagnose

```text
figure out what went wrong with superpowers in this session
~/.superpowers/diagnosing-superpowers/<session-id>/
```
<!-- {: data-highlight="diagnosing-superpowers"} -->

Name a past session id to investigate it. Findings cite `path:line`; the report can be exported as a scrubbed issue bundle.

See: [diagnosing-superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/diagnosing-superpowers/SKILL.md)

### Harness gotchas

| Situation | What to check |
| --- | --- |
| OpenCode skills | Use the native skill tool with the bare name: `brainstorming` |
| Skill descriptions | Start with `Use when...`; describe triggers, not the workflow |
| Bundled scripts | Invoke through `bash scripts/tool.sh`, not a bare path |

See: [OpenCode guide](https://github.com/obra/superpowers/blob/v7.0.2/docs/README.opencode.md)

## Writing skills

### Author loop

```text
baseline-fail → write SKILL.md → verify compliance → close loopholes
```
<!-- {: data-highlight="baseline-fail"} -->

Test the skill the way TDD tests code: show it fails without the skill before trusting a pass.

See: [writing-skills](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-skills/SKILL.md)

### Locations

```text
~/.agents/skills/<name>/SKILL.md
```

Cross-runtime skills live here; see `/skills` for harness-specific paths.

See: [Agent skills cheatsheet](/skills), [writing-skills](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-skills/SKILL.md)
