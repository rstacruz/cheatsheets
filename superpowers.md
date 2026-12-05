---
title: Superpowers skills
subtitle: Agentic development methodology
logo: { set: icon-park-outline, name: power }
category: Agent skills
tier: t2
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: "obra/superpowers 7.0.2."
fragments:
  - "/brainstorming"
  - "writing-plans"
  - "subagent-driven-"
  - "executing-plans"
  - "task-start PLAN"
  - "task-done"
  - "Ruling:"
  - "progress.md"
  - ".worktrees/"
  - "specs/YYYY-MM-DD"
  - "plans/YYYY-MM-DD"
  - "review branch"
  - "Critical"
  - "Use when..."
  - "failing test"
  - "diagnose"
  - "SKILL.md"
  - "red-green"
keywords: [superpowers, obra, agent skills, brainstorming, subagent-driven development]
intro: |
  [Superpowers](https://github.com/obra/superpowers) gives coding agents a workflow: brainstorm, plan, execute with tests, review, then finish the branch.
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

## Workflows

### The loop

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

Install first with [Install Superpowers](./superpowers-install), then confirm the bootstrap with [Verify install](./superpowers-verify-install).

See: [Basic workflow](https://github.com/obra/superpowers#the-basic-workflow)

### Brainstorm an idea

```text
/superpowers:brainstorming add an RSS feed
```
<!-- {: data-highlight="brainstorming"} -->

Projects write `docs/superpowers/specs/2026-12-05-rss-feed-design.md`; small changes get agreed in chat. No build starts before approval.

See: [brainstorming](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md), [Design doc snippet](./superpowers-brainstorming)

### Plan the work

```md
### Task 1: RSS fetcher
- [ ] Write the failing test — `src/feed.test.ts`
- [ ] Run `npm test src/feed.test.ts`
- [ ] Expected: RED, then GREEN
```
<!-- {: data-highlight="src/feed.test.ts"} -->

The agent writes `docs/superpowers/plans/2026-12-05-rss-feed.md`. Each task names exact files, interfaces, and its verification command.

See: [writing-plans](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-plans/SKILL.md)

### Execute the plan

![Subagent-driven assigns a fresh implementer and reviewer per task; inline runs every task in one context and reviews once at the end.](/assets/illustrations/superpowers-sdd-vs-inline.svg "Fresh review per task, or one final review.")
<!-- {: .-figure } -->

```text
/superpowers:subagent-driven-development
```
<!-- {: data-highlight="subagent-driven-development"} -->

SDD dispatches a fresh implementer per task; inline execution keeps one context and reviews the branch at the end. For the RSS feed plan, both share `.superpowers/sdd/<plan>/progress.md`, which survives compaction.

See: [subagent-driven-development](https://github.com/obra/superpowers/blob/v7.0.2/skills/subagent-driven-development/SKILL.md), [Executing plans snippet](./superpowers-executing-plans)

### Review the branch

```text
Review the RSS feed branch before merging.
```
<!-- {: data-highlight="Review the RSS feed branch"} -->

The agent computes the SHAs and fills the reviewer brief. Critical and Important findings block progress.

See: [requesting-code-review](https://github.com/obra/superpowers/blob/v7.0.2/skills/requesting-code-review/SKILL.md), [Code review snippet](./superpowers-code-review)

### Finish the branch

1. **Merge** back to the base branch.
2. **Push and open a Pull Request.**
3. **Keep the branch as-is.**

On a detached HEAD, the menu offers options 2 and 3 only. Discard is not on the menu: it happens only when you ask for it explicitly, and then you must type `discard`.

See: [finishing-a-development-branch](https://github.com/obra/superpowers/blob/v7.0.2/skills/finishing-a-development-branch/SKILL.md)

## Fix and verify

### Debug a failure

```text
/superpowers:systematic-debugging
```
<!-- {: data-highlight="systematic-debugging"} -->

For example, debug the RSS feed returning 500 on refresh. The four phases are root cause, pattern analysis, hypothesis, then implementation. Do not propose a fix before Phase 1; after three failed fixes, question the architecture.

See: [systematic-debugging](https://github.com/obra/superpowers/blob/v7.0.2/skills/systematic-debugging/SKILL.md)

### Verify before done

```text
npm test
```
<!-- {: data-highlight="npm test"} -->

Run the full command, read its output and exit code, and only then claim done; `npm test` should show 42 passing and exit 0. A status message is not evidence.

See: [verification-before-completion](https://github.com/obra/superpowers/blob/v7.0.2/skills/verification-before-completion/SKILL.md)

### Diagnose a session

```text
figure out what went wrong with superpowers in this session
~/.superpowers/diagnosing-superpowers/<session-id>/
```
<!-- {: data-highlight="diagnosing-superpowers"} -->

Name a past session id to investigate it. Findings cite `path:line`; the report can be exported as a scrubbed issue bundle.

See: [diagnosing-superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/diagnosing-superpowers/SKILL.md)

## Extend

### Write a skill

```text
/superpowers:writing-skills
```
<!-- {: data-highlight="writing-skills"} -->

Use it to write a feed-discovery skill, for example. The author loop is baseline-fail, write, verify compliance, then close loopholes. Start descriptions with `Use when...` and name triggers, not the workflow.

See: [writing-skills](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-skills/SKILL.md)

### Find the right skill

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

### Invocation forms

| Invocation | Harness |
| --- | --- |
| `/superpowers:brainstorming` | Claude Code |
| `skill` tool with `brainstorming` | OpenCode |

The bootstrap announces `Using [skill] to [purpose]` before following it. Personal skills live in `~/.claude/skills/`; cross-runtime skills live in `~/.agents/skills/`.

See: [using-superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/using-superpowers/SKILL.md), [OpenCode guide](https://github.com/obra/superpowers/blob/v7.0.2/docs/README.opencode.md)
