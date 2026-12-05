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
  - "progress.md"
  - "RSS feed"
  - "npm test"
  - "specs/2026"
  - "plans/2026"
  - "RSS feed branch"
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

#### What it does

1. Asks what the feed is for and how it should behave.
2. Plays the design back for correction.
3. Writes `docs/superpowers/specs/2026-12-05-rss-feed-design.md` for a project; small changes get agreed in chat.

See: [brainstorming](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md), [Design doc snippet](./superpowers-brainstorming)

### Plan the work

```text
Plan the RSS feed.
```
<!-- {: data-highlight="Plan"} -->

#### What it does

1. Writes `docs/superpowers/plans/2026-12-05-rss-feed.md`.
2. Sizes each task for one fresh context.
3. Names exact files, interfaces, and the test command.

#### Example task

```md
### Task 1: RSS fetcher
- [ ] Write the failing test — `src/feed.test.ts`
- [ ] Run `npm test src/feed.test.ts`
- [ ] Expected: RED, then GREEN
```
<!-- {: data-highlight="src/feed.test.ts"} -->

See: [writing-plans](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-plans/SKILL.md)

### Execute the plan

![Subagent-driven assigns a fresh implementer and reviewer per task; inline runs every task in one context and reviews once at the end.](/assets/illustrations/superpowers-sdd-vs-inline.svg "Fresh review per task, or one final review.")
<!-- {: .-figure } -->

```text
Execute the RSS feed plan.
```
<!-- {: data-highlight="Execute"} -->

#### What it does

1. Dispatches a fresh implementer and reviewer per task with SDD.
2. Keeps one context and reviews once at the end when inline.
3. Tracks progress in `.superpowers/sdd/<plan>/progress.md`.

See: [subagent-driven-development](https://github.com/obra/superpowers/blob/v7.0.2/skills/subagent-driven-development/SKILL.md), [Executing plans snippet](./superpowers-executing-plans)

### Review the branch

```text
Review the RSS feed branch before merging.
```
<!-- {: data-highlight="Review"} -->

#### What it does

1. Computes the base and head SHAs.
2. Fills the reviewer brief with the description and requirements.
3. Reports findings by severity.

Critical and Important findings block progress.

See: [requesting-code-review](https://github.com/obra/superpowers/blob/v7.0.2/skills/requesting-code-review/SKILL.md), [Code review snippet](./superpowers-code-review)

### Finish the branch

```text
Finish the RSS feed branch.
```
<!-- {: data-highlight="Finish"} -->

#### What it does

1. **Merge** back to the base branch.
2. **Push and open a Pull Request.**
3. **Keep the branch as-is.**

On a detached HEAD, the menu offers options 2 and 3 only. Discard is not on the menu: it happens only when you ask for it explicitly, and then you must type `discard`.

See: [finishing-a-development-branch](https://github.com/obra/superpowers/blob/v7.0.2/skills/finishing-a-development-branch/SKILL.md)

## Fix and verify

### Debug a failure

```text
Debug the RSS feed returning 500 on refresh.
```
<!-- {: data-highlight="Debug"} -->

#### What it does

1. Finds the root cause before proposing a fix.
2. Analyses patterns and tests one hypothesis.
3. Stops after three failed fixes and questions the architecture.

See: [systematic-debugging](https://github.com/obra/superpowers/blob/v7.0.2/skills/systematic-debugging/SKILL.md)

### Verify before done

```text
Run the RSS feed tests and tell me if they pass.
```
<!-- {: data-highlight="tests; pass"} -->

#### What it does

1. Runs the full command, `npm test`.
2. Reads its output and exit code.
3. Claims done only on green.

See: [verification-before-completion](https://github.com/obra/superpowers/blob/v7.0.2/skills/verification-before-completion/SKILL.md)

### Diagnose a session

```text
figure out what went wrong with superpowers in this session
```
<!-- {: data-highlight="what went wrong"} -->

#### What it does

1. Reads the session transcript.
2. Cites `path:line` for every finding.
3. Exports a scrubbed issue bundle on request.

See: [diagnosing-superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/diagnosing-superpowers/SKILL.md)

## Extend

### Write a skill

```text
Write a skill for feed discovery.
```
<!-- {: data-highlight="Write a skill"} -->

#### What it does

1. Shows the skill failing before it exists.
2. Writes `SKILL.md` with a `Use when...` trigger.
3. Verifies compliance and closes loopholes.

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
