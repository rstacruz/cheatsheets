---
title: Orca CLI
seo_title: Orca CLI cheatsheet — worktrees, agents, automations
description: "Orca CLI commands: worktrees, agent sessions, terminals, browser control, automations, and flags."
subtitle: Agent IDE command line
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
tier: t1
fragments:
  - "orca"
  - "orca status"
  - "worktree create"
  - "--agent claude"
  - "--prompt"
  - "agent launch"
  - "terminal send"
  - "terminal wait"
  - "tui-idle"
  - "orca search"
  - "orca automations"
  - "--trigger daily"
  - "orca snapshot"
  - "@e3"
  - "orchestration"
  - "worker-start"
  - "--json"
keywords:
  - Orca CLI
  - agent IDE
  - worktrees
  - agent sessions
  - automations
intro: |
  [Orca](https://orca.dev/) is an agent IDE from Stably AI. This reference covers its CLI: worktrees, agent sessions, terminals, browser control, and automations.
links:
  - title: Orca CLI documentation
    url: https://orca.dev/docs/cli/overview
  - title: CLI reference
    url: https://orca.dev/docs/cli/reference
  - title: GitHub repository
    url: https://github.com/stablyai/orca
---

## Getting started

### Install

```bash
# macOS; AppImage and .deb on GitHub Releases
brew install --cask stablyai/orca/orca
```
<!-- {: data-highlight="brew install" } -->

```bash
# prints the CLI path when registered
command -v orca
```

```bash
# fails until the app runs
orca status --json
```

The CLI ships with the desktop app; register it under Settings → General → Orca CLI. On Linux the command is `orca-ide`, because bare `orca` is the GNOME screen reader.

See: [Install](https://orca.dev/docs/install)

### Verify the runtime

```bash
# must reach the running app
orca status --json
```
<!-- {: data-highlight="orca status" } -->

```bash
# brings the window forward; use only when closed
orca open --json
```

`status` must reach a running Orca before any other runtime command works. Use `open` only when Orca is closed; it brings the desktop window forward.

See: [CLI reference](https://orca.dev/docs/cli/reference#verify-the-runtime)

### Run a task

```bash
orca worktree create --name fix-login \
  --agent claude \
  --prompt "Fix the flaky login test" \
  --json
```
<!-- {: data-highlight="orca worktree create" } -->

This creates an isolated worktree, starts the agent there, and delivers the prompt. The reply's `outcome.kind` says whether it opened as a chat or a terminal.

See: [Worktrees](https://orca.dev/docs/cli/reference#worktrees)

### Launch another agent

```bash
orca agent launch --agent codex \
  --worktree active \
  --prompt "Review the current diff" \
  --focus --json
```
<!-- {: data-highlight="orca agent launch" } -->

`agent launch` adds an agent to an existing workspace. Add `--model` and `--effort` to pick a model; without `--focus` the new tab stays in the background.

See: [Launch an agent](https://orca.dev/docs/cli/reference#launch-an-agent-in-an-existing-workspace)

## Worktrees

### Select a workspace

```bash
# enclosing workspace
orca worktree show --worktree active --json
```
<!-- {: data-highlight="active" } -->

```bash
# absolute path
orca worktree show --worktree path:/projects/app --json
```

```bash
# branch name
orca worktree show --worktree branch:fix-login --json
```

```bash
# linked issue number
orca worktree show --worktree issue:123 --json
```

Most commands take a selector instead of an id. Use `active` or `current` from inside a workspace; scripts should pass an explicit selector.

See: [Selectors](https://orca.dev/docs/cli/reference#selectors)

### Inspect

```bash
# one repo's worktrees
orca worktree list --repo id:<repoId> --json
```

```bash
# every workspace, folders included
orca worktree ps --json
```
<!-- {: data-highlight="orca worktree ps" } -->

```bash
# the workspace enclosing this shell
orca worktree current --json
```

`ps` lists every workspace, folder workspaces included, while `list` returns one repo's worktrees. Copy the whole `id` field, `<repoId>::<path>`, for later commands.

See: [Worktrees](https://orca.dev/docs/cli/reference#worktrees)

### Link a review

```bash
# create a worktree for a PR
orca worktree create --name review-api \
  --pr 123 --json
```
<!-- {: data-highlight="--pr 123" } -->

```bash
# attach an existing review or issue
orca reference add https://github.com/acme/api/pull/5123 \
  --worktree active --json
```

`--pr` links a GitHub pull request. `reference add` takes pull request, issue, or Linear URLs, and `reference find STA-1234` maps an issue key to its workspaces.

See: [References](https://orca.dev/docs/cli/reference#references)

### Post a checkpoint

```bash
orca worktree set --worktree active \
  --comment "reproduced; testing token refresh" \
  --workspace-status in-review --unread --json
```
<!-- {: data-highlight="--comment" } -->

The comment is the status line on the workspace card. Workspace status defaults are `todo`, `in-progress`, `in-review`, and `completed`; `--unread` asks for attention.

See: [Worktree checkpoints](https://orca.dev/docs/cli/worktree-checkpoints)

### Remove a worktree

```bash
orca worktree rm --worktree id:<repoId>::<path> \
  --force --json
```
<!-- {: data-highlight="orca worktree rm" } -->

`rm` refuses `active` and `current`, so pass an exact selector. `--force` skips the confirmation.

See: [Worktrees](https://orca.dev/docs/model/worktrees)

## Agents and sessions

### Discover agents

```bash
# ids accepted by --agent
orca agent installed --json
```
<!-- {: data-highlight="orca agent installed" } -->

```bash
# running and sleeping sessions
orca agent list --json
```

```bash
# one session's location and state
orca agent show <id> --json
```

`installed` lists ids valid for `--agent`, including the default agent. `list` covers running and sleeping sessions on this host, with `orcaSessionId`, kind, state, and last reply.

See: [Agents by ID](https://raw.githubusercontent.com/stablyai/orca/main/skill-guides/orca-cli.md)

### Read a session

```bash
orca agent read <id> --json
```
<!-- {: data-highlight="orca agent read" } -->

`read` prints a chat's history or a terminal agent's transcript without starting anything. A missing `state` means unknown, never done; check `agent show` after a mid-turn exit.

See: [Agents and sessions](https://orca.dev/docs/model/agents-sessions)

### Search transcripts

```bash
# exclude tool output
orca search --query "rate limit" \
  --scope conversation --limit 20 --json
```
<!-- {: data-highlight="--scope conversation" } -->

```bash
# narrow by agent and age
orca search --query "migration" \
  --agent codex --since 2026-11-01T00:00:00Z --json
```

Full-text search covers indexed sessions on one host. Enable it under Settings → Agent Session History; `--index-status` reports indexing state without running a query.

See: [Session search](https://orca.dev/docs/cli/reference#session-search)

## Terminals

### Read output

```bash
# terminals in this worktree
orca terminal list --json
```

```bash
# accumulated stream
orca terminal read --terminal <handle> --json
```

```bash
# rendered screen
orca terminal read --terminal <handle> --screen --json
```
<!-- {: data-highlight="--screen" } -->

Omit `--terminal` to target the active terminal. Stream reads strip escapes and stack redrawn lines, so use `--screen` when the answer depends on what the terminal shows.

See: [Terminals](https://orca.dev/docs/cli/reference#terminals)

### Send input

```bash
# input accepted, turn unproven
orca terminal send --terminal <handle> \
  --text "run the focused tests" --enter --json
```

```bash
# wait for submission proof
orca terminal send --terminal <handle> \
  --text "yes, continue" --enter --wait-submit 30 --json
```
<!-- {: data-highlight="--wait-submit 30" } -->

`accepted: true` proves the input was accepted, not that a turn started. `--wait-submit` waits for submission proof without resending the prompt.

See: [Terminal rules](https://raw.githubusercontent.com/stablyai/orca/main/skill-guides/orca-cli.md)

### Wait for idle

```bash
orca terminal wait --terminal <handle> \
  --for tui-idle --timeout-ms 300000 --json
```
<!-- {: data-highlight="tui-idle" } -->

Use `tui-idle` for agent CLIs and always pass a timeout. `--for exit` waits for the process to end instead.

See: [Terminals](https://orca.dev/docs/cli/reference#terminals)

### Create and split

```bash
# a shell terminal, not an agent
orca terminal create --worktree active \
  --title "tests" --command "pnpm test" --json
```
<!-- {: data-highlight="orca terminal create" } -->

```bash
# vertical splits left/right
orca terminal split --terminal <handle> \
  --direction vertical --command "pnpm dev" --json
```
<!-- {: data-highlight="--direction vertical" } -->

`vertical` splits left and right; `horizontal` splits top and bottom. `terminal create` makes a shell terminal, not an agent launch.

See: [Terminals](https://orca.dev/docs/cli/reference#terminals)

## Coordinate agents

### Create a run

```bash
# durable Run namespace
orca orchestration run-create \
  --objective "Split QA and summarize blockers" --json
```
<!-- {: data-highlight="run-create" } -->

```bash
# a work item for a worker
orca orchestration task-create \
  --spec "Audit billing settings" \
  --task-title "Billing audit" --json
```

Orchestration adds a Run, tasks, dispatches, supervised workers, and decision gates. Enable it under Settings → Experimental before using these commands.

See: [Orchestration](https://orca.dev/docs/cli/orchestration)

### Start a worker

```bash
orca orchestration worker-start --task <taskId> \
  --worktree new-child --name billing-audit \
  --agent codex --setup run --json
```
<!-- {: data-highlight="worker-start" } -->

A worker must report `worker_done`, ask blocking questions through the coordinator, and optionally send heartbeats. Use `--worktree current` to reuse the current pane's workspace.

See: [Supervised loop](https://orca.dev/docs/cli/orchestration#preferred-supervised-loop)

### Wait for workers

```bash
orca orchestration check --wait \
  --types worker_done,escalation,question \
  --timeout-ms 900000 --json
```
<!-- {: data-highlight="--wait" } -->

`check` returns the oldest unacked delivery; ack it with `--ack <deliveryId>` on the next call. Group addresses such as `@all` and `@codex` broadcast a message.

See: [Messaging notes](https://orca.dev/docs/cli/orchestration#messaging-notes)

### Report done

```bash
orca orchestration send --type worker_done \
  --subject "Completed audit" \
  --body "Fixed footer overlap; no follow-ups." \
  --task-id <taskId> --dispatch-id <dispatchId> \
  --outcome succeeded --json
```
<!-- {: data-highlight="worker_done" } -->

Send `worker_done` exactly once, even on failure. Include both ids so a stale retry cannot complete the wrong dispatch, and set `--outcome`.

See: [Worker contract](https://orca.dev/docs/cli/orchestration#worker-contract)

## Browser

### Drive a page

```bash
# open the page
orca goto --url http://localhost:3000 --worktree active --json
```

```bash
# refs for this page
orca snapshot --worktree active --json
```
<!-- {: data-highlight="orca snapshot" } -->

```bash
# act on a ref
orca click --element @e3 --worktree active --json
```

```bash
# type into a field
orca fill --element @e1 --value "me@example.com" --json
```

Refs such as `@e3` come from `snapshot`; re-snapshot after navigation or a stale-ref error. These commands drive Orca's built-in browser, not Chrome.

See: [Built-in browser](https://orca.dev/docs/cli/reference#built-in-browser)

### Capture the page

```bash
# viewport
orca screenshot --worktree active --json
```

```bash
# whole scrollable page
orca full-screenshot --worktree active --json
```
<!-- {: data-highlight="full-screenshot" } -->

```bash
# recent console output
orca console --limit 50 --worktree active --json
```

```bash
# recent network requests
orca network --limit 50 --worktree active --json
```

`full-screenshot` captures the whole scrollable page. `console` and `network` return recent entries from the active tab.

See: [Built-in browser](https://orca.dev/docs/cli/reference#built-in-browser)

### Emulate a device

```bash
# switch the active tab's viewport
orca set device --name "iPhone 12" --worktree active --json
```
<!-- {: data-highlight="set device" } -->

```bash
# capture the device-sized page
orca screenshot --worktree active --json
```

Device profiles set the viewport for responsive checks and apply to the active tab.

See: [Browser device emulation](https://orca.dev/docs/cli/reference#built-in-browser)

## Automations

### Create a schedule

```bash
orca automations create --name "Weekday triage" \
  --trigger weekdays --time 09:00 \
  --prompt "Triage new issues" \
  --provider codex --repo id:<repoId> \
  --disabled --json
```
<!-- {: data-highlight="--trigger weekdays" } -->

`--trigger` takes `hourly`, `daily`, `weekdays`, `weekly`, a cron expression, or an RRULE; `--timezone` sets the IANA zone. Start with `--disabled` while you tune the prompt.

See: [Scheduled automations](https://orca.dev/docs/cli/automations)

### Target a workspace

```bash
orca automations create --name "Nightly status" \
  --trigger "0 18 * * 1-5" \
  --prompt "Summarize today's changes" \
  --provider claude --workspace active --json
```
<!-- {: data-highlight="--workspace active" } -->

`--repo` creates or selects work per run; `--workspace` reuses an existing worktree or folder workspace. `--reuse-session` continues the previous automation terminal.

See: [Choose where runs happen](https://orca.dev/docs/cli/automations#choose-where-runs-happen)

### Run and inspect

```bash
# schedules on this host
orca automations list --json
```

```bash
# one schedule's details
orca automations show <automationId> --json
```

```bash
# start a manual run
orca automations run <automationId> --json
```
<!-- {: data-highlight="orca automations run" } -->

```bash
# enable or change it
orca automations edit <automationId> --enabled --json
```

`run` triggers a manual run before the next scheduled time. `edit` changes the schedule, prompt, target, or enabled state; `remove` deletes the automation and its history.

See: [Review and enable](https://orca.dev/docs/cli/automations#review-and-enable)

## Configuration

### Choose a host

```bash
# every reachable machine
orca host list --json
```

```bash
# one SSH target
orca worktree ps --host ssh:<target-id> --json
```

```bash
# a paired Orca server
orca worktree ps --environment <server-name> --json
```
<!-- {: data-highlight="--environment <server-name>" } -->

`--host` targets this machine or an SSH target; `--environment` routes the command to a paired server. Remote scripts should use full server-side selectors.

See: [Choose a host](https://orca.dev/docs/cli/reference#choose-a-host)

### Set repo defaults

```bash
# registered repos
orca repo list --json
```

```bash
# default base for new worktrees
orca repo set-base-ref --repo id:<repoId> \
  --ref origin/main --json
```
<!-- {: data-highlight="set-base-ref" } -->

Set the base ref before creating many worktrees so new tasks branch from the right place. Setup hooks run through `worktree create --setup run|skip|inherit`.

See: [Repos](https://orca.dev/docs/cli/reference#repos)

### Install skills

```bash
# bundled guides
orca skills list
```

```bash
# version-matched guide
orca skills get orca-cli
```

```bash
# install into agent dirs
orca skills install --skill orca-cli --skill orchestration
```
<!-- {: data-highlight="orca skills install" } -->

```bash
# refresh installed skills
orca skills update --all
```

`skills get` prints the version-matched guide from the running binary; `install` and `update` wrap `npx skills` and need no runtime. Prefer `--json` only for listing commands.

See: [Skills registry](https://orca.dev/docs/cli/skills)

### Run a headless server

```bash
# foreground server
orca serve --port 6768 --json
```
<!-- {: data-highlight="orca serve" } -->

```bash
# restart under a service manager
orca serve --supervise --json
```

```bash
# preview the unit or agent
orca serve service install --port 6768 --dry-run
```

`serve` runs the runtime without the desktop window for remote or headless hosts. The supervisor restarts after failures, and `service install` writes a per-user LaunchAgent or systemd unit.

See: [Runtime commands](https://orca.dev/docs/cli/reference#runtime-commands)

## Reference

### Key flags

| Flag | Use |
| --- | --- |
| `--json` | Machine-readable output |
| `--worktree <selector>` | Target a workspace |
| `--host <host>` | `local` or `ssh:<id>` |
| `--environment <name>` | Route to a paired runtime |
| --- | --- |
| `--terminal <handle>` | Target a terminal |
| `--surface chat\|terminal` | Force a launch surface |
| `--model <id>` | Agent model; `--effort` needs it |
| `--setup run\|skip\|inherit` | Worktree setup hooks |
| --- | --- |
| `--focus` | Bring the opened tab into view |
| `--timeout-ms <ms>` | Bound a wait |
| `--dry-run` | Preview a command |
<!-- {: .-headers} -->

Global flags are stable; agent flags change with each app release. Run `orca skills get orca-cli` after updating Orca.

See: [CLI reference](https://orca.dev/docs/cli/reference)

### Agent habits

Prefer `--json`, selectors over UI labels, and `terminal read` before `terminal send`. Post worktree comments at checkpoints, and use orchestration when another agent must report completion.

See: [Agent habits](https://orca.dev/docs/cli/reference#agent-habits)

## Also see

- [Orca cheatsheet](./orca)
- [Orca webhook keys and tokens](./orca-keys)
- [Orca bots](./orca-bots)
<!-- {: .-also-see} -->
