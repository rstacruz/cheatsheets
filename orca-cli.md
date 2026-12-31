---
title: Orca CLI
seo_title: Orca CLI cheatsheet — worktrees, agents, automations
description: "Orca CLI commands: worktrees, agent sessions, terminals, automations, and flags."
subtitle: Agent IDE command line
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
created_at: 2026-11-29
updated: 2026-12-15
last_verified_at: 2026-12-15
last_verified_with: "Orca 1.4.310."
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
  - "orca automations"
  - "--trigger daily"
  - "orca skills"
  - "--json"
keywords:
  - Orca CLI
  - agent IDE
  - worktrees
  - agent sessions
  - automations
intro: |
  [Orca](https://orca.dev/) is an agent IDE from Stably AI. This reference covers its CLI: worktrees, agent sessions, terminals, automations, and flags.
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
# macOS; AppImage, .deb and .rpm on GitHub Releases
brew install --cask stablyai/orca/orca
command -v orca          # CLI path, once registered
orca status --json       # fails until the app runs
```
<!-- {: data-highlight="brew install"} -->

The CLI ships with the app; register it under **Settings → General → Orca CLI**. On Linux use `orca-ide`; bare `orca` is the GNOME screen reader.

See: [Install](https://orca.dev/docs/install)

### Verify the runtime

```bash
# must reach the running app
orca status --json
```
<!-- {: data-highlight="orca status" } -->

```bash
# starts Orca without taking focus; no-op if already open
orca open --json
```

`status` must reach a running Orca before other runtime commands work. Use `open` only when closed; it starts without taking focus, no-ops if already open.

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
# running and sleeping; finished terminal agents stay
# done asleep, but mid-turn sleepers are unlisted
orca agent list --json
```

```bash
# one session's location and state
orca agent show <id> --json
```

`installed` lists ids valid for `--agent`, incl. the default. `list` covers this host's agents, with `orcaSessionId`, kind, state, and last reply.

See: [Agents by ID](https://raw.githubusercontent.com/stablyai/orca/main/src/cli/skills/guides/orca-cli.md)

### Read a session

```bash
orca agent read <id> --json
```
<!-- {: data-highlight="orca agent read" } -->

`read` prints a chat's history or a terminal agent's transcript without starting anything. A missing `state` means unknown, never done; check `agent show` after a mid-turn exit.

See: [Agents and sessions](https://orca.dev/docs/model/agents-sessions)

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

See: [Terminal rules](https://raw.githubusercontent.com/stablyai/orca/main/src/cli/skills/guides/orca-cli.md)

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

`--host` targets this machine or an SSH target (id or `host list` name); `--environment` routes to a paired server. Remote scripts: use full server-side selectors.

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

`skills get` prints the guide bundled with this CLI build; run it without `--json` to keep Markdown. `install`/`update` run locally, no runtime or `npx` needed.

See: [Skills registry](https://orca.dev/docs/cli/skills)

## Reference

### Key flags

| Flag | Use |
| --- | --- |
| `--json` | Machine-readable output |
| `--worktree <selector>` | Target a workspace |
| `--host <host>` | `local`, `ssh:<id>`, or a host-list name |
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

- Prefer `--json`, selectors over UI labels, and `terminal read` before `terminal send`.
- Post worktree comments at checkpoints.
- Use orchestration when another agent must report completion.

See: [Agent habits](https://orca.dev/docs/cli/reference#agent-habits)

## Also see

- [Orca cheatsheet](./orca)
- [Orca bots](./orca-bots)
<!-- {: .-also-see} -->
