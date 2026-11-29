---
title: Orca
subtitle: Agent development environment
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
tier: t1
fragments:
  - "orca status"
  - "orca worktree"
  - "orca repo add"
  - "orca serve"
  - "orca automations"
  - "orca.yaml"
  - ".worktreeinclude"
  - "node_modules"
  - "Annotate AI Diff"
  - "Cmd-J"
  - "Cmd-P"
  - "worker-start"
  - "worker_done"
  - "orca skills"
  - "git worktree"
  - "pairing-address"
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
<!-- {: data-highlight="brew install" } -->

Installs the app; register its bundled CLI under **Settings → General → Orca CLI**. Windows and Linux use the installers on [orca.dev/download](https://orca.dev/download); on Linux the CLI is `orca-ide`.

See: [Install](https://orca.dev/docs/install)

### Add a repo

```sh
orca repo add --path ~/code/app
```
<!-- {: data-highlight="orca repo add" } -->

**Add Repo** in the sidebar does the same. Orca picks up the repo's default branch as its base ref (usually `origin/main`), which you can change per repo.

See: [Your first session](https://orca.dev/docs/first-session)

### Create a worktree

```sh
orca worktree create --name fix-login \
  --agent claude
```
<!-- {: data-highlight="orca worktree create" } -->

Creates a real git worktree on a new branch and starts the agent in it. Run it inside the repo, or pass `--repo` from elsewhere.

See: [Worktrees](https://orca.dev/docs/model/worktrees)

### Navigate

| Shortcut | Action                    |
| -------- | ------------------------- |
| `Cmd-J`  | Jump to a worktree or tab |
| `Cmd-P`  | Quick-open a file         |
| `Cmd-T`  | New terminal tab          |

<!-- {: .-shortcuts} -->

On Windows and Linux, read `Cmd` as `Ctrl`.

See: [Quick open and jump palette](https://orca.dev/docs/model/quick-open)

### Split the view

#### Ways to split

- Drag a worktree tab to the right or bottom edge of a pane.
- Drag a terminal or file tab to split that pane.
- Watch agent tabs for working, waiting, and done states.

See: [Tabs, panes and splits](https://orca.dev/docs/model/tabs-panes-splits)

### Ship the winner

#### Ship it

1. Open the worktree's diff.
2. Annotate the lines that need work.
3. Commit, push, and open the PR.

Orca keeps all three in the same window.

See: [Diff viewer](https://orca.dev/docs/review/diff-viewer)

## Core concepts
<!-- {: .-three-column} -->

### One task, one checkout

#### What each worktree gets

- Its own branch and files on disk.
- Its own agent terminals.
- Its own browser tabs.

Agents never share a checkout, so parallel work does not collide.

See: [Worktrees](https://orca.dev/docs/model/worktrees)

### Base ref

- The repo's base ref decides what new worktrees branch from, usually `origin/main`.
- A worktree's start-from ref can be the base ref, another branch, a commit, or a remote branch.

See: [Start-from picker](https://orca.dev/docs/model/worktrees#start-from-picker)

### Chat or terminal

- Chat UI gives supported agents a structured transcript with model, effort, and permission controls.
- The terminal runs the raw CLI for any agent.
- Move a supported conversation between them from the tab menu.

See: [Chat UI](https://orca.dev/docs/agents/native-chat)

### Bots

#### What a bot has

- A name, purpose, and memory.
- One folder on one computer.
- Connectors for Slack, Linear, GitHub, schedules, and chat.

It hands code changes to workers in new worktrees.

See: [Bots quickstart](https://orca.dev/docs/bots)

### Runs and workers

| Piece | Role |
| --- | --- |
| **Run** | Durable namespace and inbox |
| **Task** | Spec, dependencies, status |
| **Dispatch** | One attempt on a terminal |
| **Worker** | Supervised agent |

<!-- {: .-headers} -->

A coordinator waits for `worker_done`, escalations, or questions.

See: [Orchestration](https://orca.dev/docs/cli/orchestration)

### Run modes

- Local desktop
- SSH target
- Remote Orca Server
- Cloud VM

<!-- {: .-enum-wide} -->

The runtime can stay on your laptop or move to a machine that keeps agents alive.

See: [Ways to run Orca](https://orca.dev/docs/ways-to-run)

## Worktrees
<!-- {: .-three-column} -->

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

### Share dependencies

#### orca.yaml

```yaml
worktree:
  sharedDirectories:
    - node_modules
    - .cache
```
<!-- {: data-highlight="sharedDirectories" } -->

Shares gitignored directories from the primary checkout into new worktrees. Entries must exist and be gitignored; Orca clone-copies them on macOS when possible, otherwise links them.

See: [Shared directories](https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files)

### Copy local files

#### .worktreeinclude

```text
.env
.env.local
.vscode/settings.json
```
<!-- {: data-highlight=".env" } -->

Copies gitignored files into each new worktree so it owns its own copy. Only literal paths work; globs are skipped.

See: [Gitignored files](https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files)

### Clean up

```sh
orca worktree rm \
  --worktree name:fix-login \
  --delete-branch
```
<!-- {: data-highlight="orca worktree rm" } -->

Removes the checkout and, with `--delete-branch`, tries to delete the branch. Orca keeps a branch whose commits it cannot prove merged.

See: [Worktree lifecycle](https://orca.dev/docs/model/worktrees#per-feature-lifecycle)

### Use plain git

- `git status`
- `git rebase`
- `git cherry-pick`

<!-- {: .-enum-wide} -->

Orca picks up the changes on the next render.

See: [Using plain git](https://orca.dev/docs/model/worktrees#using-plain-git)

## Review and ship
<!-- {: .-three-column} -->

### Read the diff

- Combined diff across staged, unstaged, and untracked files.
- Switch the comparison branch or commit from the toolbar.
- Stage by hunk or line once it looks right.

See: [Diff viewer](https://orca.dev/docs/review/diff-viewer)

### Annotate the diff

| Key | Action               |
| --- | -------------------- |
| `c` | Comment on the line  |
| `s` | Stage the hunk       |
| `j` | Next changed file    |
| `k` | Previous changed file |

<!-- {: .-shortcuts} -->

Hover a line and click **+**, or press `c`, to pin a Markdown comment. Orca tracks comments as the diff shifts.

See: [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff)

### Send notes in one batch

#### Batch review

1. Click **Send to agent**.
2. Pick the agent that should revise.
3. Orca sends one line-anchored prompt.

Batching keeps the feedback in one revision pass.

See: [Send the batch](https://orca.dev/docs/review/annotate-ai-diff#send-the-batch)

### Commit and push

- Stage by hunk.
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

| Mode              | Where agents run                   | Best for                  |
| ----------------- | ---------------------------------- | ------------------------- |
| **Local**         | This computer                      | Fast iteration            |
| **SSH target**    | A host you reach over SSH          | Dev boxes and GPU hosts   |
| **Remote server** | A machine running `orca serve`     | Always-on sessions, phone |
| **Cloud VM**      | A per-workspace recipe environment | Disposable sandboxes      |

<!-- {: .-headers} -->

See: [Ways to run Orca](https://orca.dev/docs/ways-to-run)

### SSH target

1. Add a host under **Settings → SSH**.
2. Test the connection.
3. Pick the host under **Run on** when creating a worktree.

Agents and `git worktree` run on the host; the editor and diff stay local.

See: [SSH worktrees](https://orca.dev/docs/ssh)

### Remote Orca server

```sh
orca serve --pairing-address 100.64.1.20
```
<!-- {: data-highlight="orca serve" } -->

Advertise this app as a server or run `orca serve` headless, then add its pairing URL in **Settings → Remote Orca Servers**. The server owns projects and agents; clients are the UI.

See: [Remote Orca Servers](https://orca.dev/docs/remote-servers)

### Forward a port

- The **Ports** tab scans the workspace's own host.
- Forward a detected port with one click.
- Add a forward manually when a port is not detected.

See: [Port forwarding](https://orca.dev/docs/ssh#port-forwarding)

### Cloud VM

- A recipe lives in `orca.yaml` plus lifecycle scripts.
- It creates, suspends, resumes, and destroys one environment per worktree.
- Enable **Cloud VM** under Settings → Experimental.

Ask an agent to set up the recipe for the repo.

See: [Cloud VMs](https://orca.dev/docs/ways-to-run#4-cloud-vms-per-workspace-environments)

### Mobile

- Pair the iOS or Android app.
- Answer agents from your phone.
- The paired desktop still owns the sessions.

Mobile is a remote control, not a full editor.

See: [Mobile companion](https://orca.dev/docs/mobile)

## Automate
<!-- {: .-three-column} -->

### Schedule a prompt

```sh
orca automations create \
  --name triage \
  --trigger weekdays \
  --prompt "Triage issues" \
  --provider codex
```
<!-- {: data-highlight="orca automations create" } -->

Creates a recurring run; `--time` defaults to 09:00. Add `--disabled` while tuning, then enable it with `orca automations edit <id> --enabled`.

See: [Scheduled automations](https://orca.dev/docs/cli/automations)

### Run it now

```sh
orca automations list --json
orca automations run <id> --json
```
<!-- {: data-highlight="orca automations run" } -->

Test the prompt and target before waiting for the schedule. `orca automations runs --id <id>` shows run history.

See: [Run on demand](https://orca.dev/docs/cli/automations#run-on-demand)

### Orchestrate workers

```sh
orca orchestration run-create \
  --objective "Ship checkout"
```
<!-- {: data-highlight="orca orchestration run-create" } -->

Enable orchestration under Settings → Experimental first. Then create tasks and start workers with `worker-start`; a worker must send `worker_done` exactly once with its task and dispatch IDs.

See: [Orchestration](https://orca.dev/docs/cli/orchestration)

### Trigger a bot

- Slack: mention the bot in a channel or DM.
- GitHub: comment on an issue or pull request.
- Linear: use `@Orca scout` or the `bot:scout` label.
- Schedule: attach an automation.

Only people on **Who can ask** can run it; anyone else needs your approval.

See: [Bots quickstart](https://orca.dev/docs/bots)

### Install skills

```sh
orca skills install --skill orca-cli
```
<!-- {: data-highlight="orca skills install" } -->

Installs the version-matched Orca CLI skill into detected agents. Add `--skill orchestration` or use `--all`; `--local` scopes it to the current project.

See: [Skills registry](https://orca.dev/docs/cli/skills)

## CLI
<!-- {: .-three-column} -->

### Check the runtime

```sh
command -v orca
orca status --json
```
<!-- {: data-highlight="orca status" } -->

`status` proves the CLI can reach a running Orca runtime. If the app is closed, `orca open --json` starts it first.

See: [Verify the runtime](https://orca.dev/docs/cli/reference#verify-the-runtime)

### Inspect worktrees

```sh
orca worktree ps --json
orca worktree current --json
```
<!-- {: data-highlight="orca worktree ps" } -->

`ps` gives a compact view across worktrees; `current` resolves the enclosing worktree from the shell's directory.

See: [Worktree commands](https://orca.dev/docs/cli/overview#worktree-commands)

### Drive a terminal

```sh
orca terminal read --json
orca terminal send --text "go" --enter
```
<!-- {: data-highlight="orca terminal send" } -->

Read before sending when you are unsure what the agent is waiting for. Terminal handles are runtime-scoped, so re-list after a restart.

See: [Terminals](https://orca.dev/docs/cli/reference#terminals)

### Drive the browser

```sh
orca goto --url \
  http://localhost:3000
orca snapshot --json
```
<!-- {: data-highlight="orca goto" } -->

Use a snapshot, act, re-snapshot loop. Refs such as `@e3` come from the snapshot and go stale after navigation.

See: [Built-in browser](https://orca.dev/docs/cli/reference#built-in-browser)

## Also see

[Orca CLI cheatsheet](./orca-cli)
<!-- {: .-crosslink} -->

[Orca Bots cheatsheet](./orca-bots)
<!-- {: .-crosslink} -->

- [Create an Orca worktree](./orca-worktree-create)
- [Run parallel agents](./orca-parallel-agents)
- [Share worktree dependencies](./orca-share-worktree-deps)
- [Review an AI diff](./orca-review-ai-diff)
- [Run a worktree over SSH](./orca-ssh-worktree)
