---
title: Orca
subtitle: Agent development environment
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
created_at: 2026-11-29
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Orca 1.4.308."
tier: t1
fragments:
  - "orca repo add"
  - "orca worktree"
  - "--pr 123"
  - "--linear-issue"
  - "orca reference"
  - "Cmd-J"
  - "Cmd-P"
  - "Cmd-T"
  - "Cmd+Shift+]"
  - "Force push"
  - "Cloud VM"
  - "Local"
  - "Mobile"
  - "Base ref"
  - "multi-repo"
  - "Cmd+Shift+A"
keywords:
  - Orca
  - agent development environment
  - coding agents
  - git worktrees
  - Claude Code
  - Codex
intro: |
  Orca is an open-source agent development environment that runs coding agents side by side in isolated git worktrees, locally or on remote machines.
links:
  - title: Orca documentation
    url: https://orca.dev/docs
  - title: Orca CLI reference
    url: https://orca.dev/docs/cli/reference
  - title: Orca repository
    url: https://github.com/stablyai/orca
  - title: Download Orca
    url: https://orca.dev/download
---

## Quick start
<!-- {: .-three-column} -->

### Install

```sh
brew install --cask stablyai/orca/orca
```

Installs the app; register its bundled CLI under **Settings → General → Orca CLI**. Windows and Linux use the installers on [orca.dev/download](https://orca.dev/download); on Linux the CLI is `orca-ide`.

See: [Install](https://orca.dev/docs/install)

### Add a repo

```sh
orca repo add --path ~/code/app
```
<!-- {: data-highlight="orca repo add" } -->

**Add Repo** in the sidebar does the same; Orca uses the repo's default branch (usually `origin/main`) as its base ref. Add a parent folder of repos as one multi-repo project; each workspace gets a worktree per repo.

See: [Your first session](https://orca.dev/docs/first-session)

### Create a worktree

```sh
orca worktree create --name fix-login \
  --agent claude
```
<!-- {: data-highlight="orca worktree create" } -->

Click **+** next to the repo and pick an agent, or run the command above. The agent must be installed and signed in on this machine; its work counts against that plan.

See: [Worktrees](https://orca.dev/docs/model/worktrees)

### Navigate

| Shortcut | Action                    |
| -------- | ------------------------- |
| `Cmd-J`  | Jump to a worktree or tab |
| `Cmd-P`  | Quick-open a file         |
| `Cmd-T`  | New terminal tab          |
| `Cmd+Shift+]` / `[` | Next / previous tab |
| `Cmd-1`–`Cmd-6` | Open a recent session from the jump palette |

<!-- {: .-shortcuts} -->

On Windows and Linux, read `Cmd` as `Ctrl`, except for jump, which is `Ctrl+Shift+J`.

See: [Quick open and jump palette](https://orca.dev/docs/model/quick-open)

### Split the view

![A tab dragged from the tab bar to the right edge splits the window into two panes](/assets/illustrations/orca-tabs-panes.svg "Drag a tab to a pane edge to split.")
<!-- {: .-figure } -->

#### Tabs and panes

- A tab holds one thing: an agent terminal, editor, browser, diff, or PR.
- Tabs group into panes; drag a tab to a pane edge to split it.
- Right edge splits left/right; bottom edge splits top/bottom. Splits nest.
- Each worktree keeps its own layout, so switching worktrees swaps the panes.

Use splits to watch two agents, or an agent and its diff. See [Run parallel agents](./orca-parallel-agents).

See: [Tabs, panes and splits](https://orca.dev/docs/model/tabs-panes-splits)

### Ship an agent's work

#### Ship it

1. Open the worktree's diff.
2. Annotate the lines that need work.
3. Commit, push, and open the PR.

Orca keeps all three in the same window.

See: [Diff viewer](https://orca.dev/docs/review/diff-viewer)

## Core concepts
<!-- {: .-three-column} -->

### One task, one checkout

![One repo feeding three worktrees, each with its own branch, agent, and browser](/assets/illustrations/orca-worktrees.svg "Each worktree gets its own checkout, agents, and browser tabs.")
<!-- {: .-figure } -->

#### What each worktree gets

- Its own branch and files on disk.
- Its own agent terminals.
- Its own browser tabs.

Agents never share a checkout, so parallel work does not collide.

See: [Worktrees](https://orca.dev/docs/model/worktrees)

### Base ref

![A worktree branch forking from the highlighted base commit on origin/main](/assets/illustrations/orca-base-ref.svg "The base ref is the commit the worktree branches from; change it to start elsewhere.")
<!-- {: .-figure } -->

- The repo's base ref decides what new worktrees branch from, usually `origin/main`.
- A worktree's start-from ref can be the base ref, another branch, a commit, or a remote branch.

See: [Start-from picker](https://orca.dev/docs/model/worktrees#start-from-picker)

### Chat or terminal

![The same conversation shown as a chat transcript and as a raw terminal session](/assets/illustrations/orca-chat-terminal.svg "Move a supported conversation between chat and terminal from the tab menu.")
<!-- {: .-figure } -->

- Chat UI gives supported agents a structured transcript with model, effort, and permission controls.
- The terminal runs the raw CLI for any agent.
- Move a supported conversation between them from the tab menu.
- Use **Hand off to agent** in the chat header to switch agents mid-chat.
- Type `/plan <prompt>` to enter Plan mode and send the prompt in one step. Codex chats use `/default <prompt>`.
- MCP Apps open inside Claude and Codex chats, under the tool call.

See: [Chat UI](https://orca.dev/docs/agents/native-chat)

### Bots

#### What a bot has

- A name, purpose, and memory.
- One folder on one computer.
- Connectors for Slack, Linear, GitHub, Google, schedules, and chat.

It hands code changes to workers in new worktrees.

See: [Bots quickstart](https://orca.dev/docs/bots)

## Worktrees

### Start from a PR

```sh
orca worktree create \
  --name review-pr-123 \
  --pr 123
```
<!-- {: data-highlight="--pr 123" } -->

Links the GitHub PR and derives the branch name. Use `--issue` for an issue, or `--base-branch` for a specific ref.

See: [Worktree creation](https://orca.dev/docs/model/worktrees#create-dialog-project-run-on-agent-and-task-links)

### Link work later

```sh
orca worktree set --worktree active \
  --linear-issue STA-123
```
<!-- {: data-highlight="--linear-issue" } -->

Attaches an issue or review to the current workspace. `orca reference add` takes full GitHub, GitLab, Linear, or Jira URLs.

See: [References](https://orca.dev/docs/cli/reference#references)

## Review and ship
<!-- {: .-three-column} -->

### Read the diff

- Combined diff across staged, unstaged, and untracked files.
- Switch the comparison branch or commit from the toolbar.
- Stage changed files from Source Control once it looks right.

See: [Diff viewer](https://orca.dev/docs/review/diff-viewer)

### Annotate the diff

![A diff with a line comment pinned to a changed line and a batch send button](/assets/illustrations/orca-annotate-diff.svg "Comment on lines, then send the batch to the agent.")
<!-- {: .-figure } -->

| Key | Action                                   |
| --- | ---------------------------------------- |
| `F7` / `Shift+F7` | Next / previous change in the editor |
| `Cmd+Shift+A` | Add a review note on the line        |

<!-- {: .-shortcuts} -->

Hover a line and click **+**, or press `Cmd+Shift+A` (`Ctrl+Shift+A` on Windows/Linux), to pin a Markdown comment. Orca tracks comments as the diff shifts.

See: [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff)

### Send notes in one batch

#### Batch review

1. Click **Send to agent**.
2. Pick the agent that should revise.
3. Orca sends one line-anchored prompt.

Batching keeps the feedback in one revision pass.

See: [Send the batch](https://orca.dev/docs/review/annotate-ai-diff#send-the-batch)

### Commit and push

- Stage changed files.
- Write a message or use **Generate with AI**.
- Commit; the first push sets upstream.
- Force push is a separate **Force push with lease** action.

See: [Commit and push](https://orca.dev/docs/review/commit-push)

### Open a PR

- Create the pull request from Source Control.
- Use **Generate pull request details with AI** for the title and body.
- Use **Stack this PR above #N** when the base already has a PR.

See: [Open a hosted review](https://orca.dev/docs/review/commit-push#open-a-hosted-review)

### Fix a failed hook

1. Open the failure details.
2. Choose **Fix with AI**.
3. The agent gets the hook output, message, and staged files.

It is not asked to bypass hooks or commit.

See: [Commit failures](https://orca.dev/docs/review/commit-push#commit)

## Run remotely

### Choose a mode

![Four ways to run Orca: local, SSH, remote server, and cloud VM](/assets/illustrations/orca-modes.svg "Pick where the agents run; the worktree model stays the same.")
<!-- {: .-figure } -->

| Mode              | Where agents run                   | Best for                  |
| ----------------- | ---------------------------------- | ------------------------- |
| **Local**         | This computer                      | Fast iteration            |
| **SSH target**    | A host you reach over SSH          | Dev boxes and GPU hosts   |
| **Remote server** | A machine running `orca serve`     | Always-on sessions, phone |
| **Cloud VM**      | A disposable per-workspace VM | Disposable sandboxes      |

<!-- {: .-headers} -->

Cloud VMs run on a cloud provider you set up under **Settings → Experimental**.

See: [Ways to run Orca](https://orca.dev/docs/ways-to-run)

### Mobile

- Pair the iOS or Android app.
- Answer agents from your phone.
- The paired desktop still owns the sessions.
- Edit files and commit from Source Control on the phone.

See: [Mobile companion](https://orca.dev/docs/mobile)

## Also see

[Orca CLI cheatsheet](./orca-cli)
<!-- {: .-crosslink} -->

[Orca Bots cheatsheet](./orca-bots)
<!-- {: .-crosslink} -->

- [Create an Orca worktree](./orca-worktree-create)
- [Run parallel agents](./orca-parallel-agents)
- [Reference Orca bot triggers](./orca-bot-triggers)
- [Run supervised workers](./orca-cli-orchestration)
- [Run Orca headless](./orca-cli-remote-server)
- [Share worktree dependencies](./orca-share-worktree-deps)
- [Review an AI diff](./orca-review-ai-diff)
- [Run a worktree over SSH](./orca-ssh-worktree)
