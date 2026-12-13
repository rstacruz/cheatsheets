---
title: OpenCode
subtitle: Open-source coding agent
logo: { src: /assets/logos/opencode.svg, mono: true }
category: Agents
created_at: 2026-11-14
updated: 2026-12-12
last_verified_at: 2026-12-12
last_verified_with: "OpenCode 2.5.1 docs, 2.5.1 runtime."
tier: t1
fragments:
  - "opencode"
  - "opencode run"
  - "opencode mini"
  - "opencode auth"
  - "opencode models"
  - "opencode mcp"
  - "--model"
  - "--agent"
  - "--continue"
  - "--format json"
  - "opencode session"
  - "opencode service"
  - "--standalone"
  - "--auto"
keywords:
  - AI assistant
  - CLI
  - Providers
  - Permissions
  - TUI
intro: |
  [OpenCode](https://opencode.ai/docs/) is Anomaly's open source coding agent, with a terminal, desktop, and web client. This reference covers v2: the TUI, the CLI, and `opencode.jsonc`.
links:
  - title: OpenCode documentation
    url: https://opencode.ai/docs/
  - title: GitHub repository
    url: https://github.com/anomalyco/opencode
---

## Getting started

<!-- {: .-two-column} -->

### Install

```bash
# macOS and Linux
curl -fsSL https://opencode.ai/v2/install | bash
```

```bash
# Homebrew
brew install anomalyco/tap/opencode-v2
```

```bash
# npm
npm install -g @opencode/cli
```

```bash
# bun
bun install -g --trust @opencode/cli
```

Windows gets a standalone zip; the package managers cover macOS and Linux.

See: [Intro](https://opencode.ai/docs/)

### Connect a provider

```bash
# add a provider account
/connect
```
<!-- {: data-highlight="/connect"} -->

```bash
# pick a model for this session
/models
```
<!-- {: data-highlight="/models"} -->

```bash
# sign in from the CLI
opencode auth login anthropic
```
<!-- {: data-highlight="opencode auth login"} -->

```bash
# list connected accounts
opencode auth list
```
<!-- {: data-highlight="opencode auth list"} -->

Catalogs come from [models.dev](https://models.dev), so most providers work once you connect an account or export its API key.

See: [Providers](https://opencode.ai/docs/providers)

### Sessions

```bash
# start the full-screen TUI
opencode
```
<!-- {: data-highlight="opencode"} -->

```bash
# work in another project
opencode ~/code/project
```
<!-- {: data-highlight="opencode ~/code/project"} -->

```bash
# one-shot: print and exit
opencode run "explain this repo"
```
<!-- {: data-highlight="opencode run"} -->

```bash
# minimal interactive interface
opencode mini
```
<!-- {: data-highlight="opencode mini"} -->

```bash
# continue the latest session
opencode run --continue "go on"
```
<!-- {: data-highlight="--continue"} -->

Sessions live in the shared server's database, so every client sees them. Use `opencode session list --format json` to inspect them.

See: [CLI](https://opencode.ai/docs/cli)

## CLI reference

<!-- {: .-two-column} -->

### Session commands

| Command                                   | Description                       |
| ----------------------------------------- | --------------------------------- |
| `opencode run <prompt>`                   | Send one prompt, then exit        |
| `opencode mini`                           | Start the minimal interface       |
| `opencode session list`                   | List saved sessions               |
| `opencode session export <id>`            | Export a session as JSON          |
| `opencode session export <id> --sanitize` | Export with sensitive data redacted |
| `opencode session import <file>`          | Import a session from JSON        |
| `opencode session delete <id>`            | Delete a session and its children |


See: [session](https://opencode.ai/docs/cli/commands#session)

### Setup commands

| Command                       | Description                 |
| ----------------------------- | --------------------------- |
| `opencode auth login <name>`  | Sign in to a provider       |
| `opencode auth logout <name>` | Sign out of a saved account |
| `opencode auth switch <name>` | Switch the active account   |
| `opencode models`             | List available models       |
| --- | --- |
| `opencode mcp add <name>`     | Add an MCP server           |
| `opencode mcp auth <name>`    | Sign in to an OAuth server  |
| `opencode plugin list`        | List installed plugins      |
| `opencode plugin update`      | Update package plugins      |


See: [auth](https://opencode.ai/docs/cli/commands#auth)

### Service commands

| Command                        | Description                   |
| ------------------------------ | ----------------------------- |
| `opencode service set <k> <v>` | Change shared server settings |
| `opencode service status`      | Show shared server status     |
| `opencode debug paths`         | Print state and config paths  |
| `opencode debug paths db`      | Print the database path       |


See: [CLI](https://opencode.ai/docs/cli#background-service)

### Run flags

| Flag                       | Description                      |
| -------------------------- | -------------------------------- |
| `--model <provider/model>` | Choose the model for this run    |
| `--agent <name>`           | Run as a specific agent          |
| `--session <id>`           | Continue a session by ID         |
| `--continue`               | Continue the latest session      |
| ---                        | ---                              |
| `--file <path>`            | Attach a file to the prompt      |
| `--format json`            | Emit newline-delimited JSON      |
| `--auto`                   | Auto-approve anything not denied |
| `--archived`               | Keep the session out of lists    |
| `--worktree[=name]`        | Run in a new Git worktree        |
| `--standalone`             | Run on a private server          |


See: [run](https://opencode.ai/docs/cli/commands#run)

### Shared server

```bash
# run a private server
opencode --standalone
```
<!-- {: data-highlight="--standalone"} -->

```bash
# point at a server
opencode --server http://localhost:4096
```
<!-- {: data-highlight="--server"} -->

```bash
# stop the shared service
opencode service set disabled true
```
<!-- {: data-highlight="opencode service set disabled"} -->

One background server per user owns sessions and tools. In CI, `opencode run --standalone` gives a run its own server, so a secret reaches it.

See: [Background service](https://opencode.ai/docs/cli#background-service)

## Slash commands

<!-- {: .-two-column} -->

### Session

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `/new`            | Start a new session                  |
| `/sessions`       | Return to a saved session            |
| `/undo`           | Revert the last message and its work |
| `/redo`           | Restore the reverted work            |
| ---               | ---                                  |
| `/compact`        | Summarize to free up context         |
| `/btw <question>` | Ask a side question                  |
| `/editor`         | Edit the prompt in `$EDITOR`         |
| `/automation`     | Schedule a recurring run             |


`/btw` answers from the session's context without adding it to the transcript. `/automation` schedules prompts or shell jobs; set `"automations": false` to disable them. `Esc` interrupts a run.

See: [TUI](https://opencode.ai/docs/cli/tui)

### Setup

| Command    | Description                         |
| ---------- | ----------------------------------- |
| `/connect` | Add a provider account              |
| `/models`  | Choose the session model            |
| `/agents`  | Choose the session agent            |
| `/mcps`    | Inspect servers and sign in         |


See: [MCP servers](https://opencode.ai/docs/mcp-servers)

### Custom commands

```md
---
description: Review code for correctness
agent: plan
---

Review $ARGUMENTS. Report bugs first.
```
<!-- {: data-highlight="$ARGUMENTS"} -->

Files in `.opencode/commands/` become `/name`; nesting makes `/team/review`. `$1` and `$2` take positional arguments, and `` !`git diff` `` inserts shell output before the prompt is submitted.

See: [Commands](https://opencode.ai/docs/commands)

## Interactive mode

<!-- {: .-two-column} -->

### Leader keys

| Shortcut     | Action                          |
| ------------ | ------------------------------- |
| `Ctrl+X`     | Leader key for everything below |
| `Ctrl+X` `N` | New session                     |
| `Ctrl+X` `L` | List sessions                   |
| `Ctrl+X` `M` | Choose a model                  |
| `Ctrl+X` `A` | Choose an agent                 |
| ---          | ---                             |
| `Ctrl+X` `E` | Edit the prompt in `$EDITOR`    |
| `Ctrl+X` `U` | Undo the last message           |
| `Ctrl+X` `R` | Redo                            |
| `Ctrl+X` `C` | Compact the session             |

<!-- {: .-shortcuts} -->

See: [TUI](https://opencode.ai/docs/cli/tui)

### Other keys

| Shortcut    | Action                          |
| ----------- | ------------------------------- |
| `Ctrl+P`    | Command palette                 |
| `Ctrl+O`    | Recent sessions and projects    |
| `Shift+Tab` | Cycle agents                    |
| `F2`        | Cycle recent models             |
| `Ctrl+Tab`  | Next session tab                |
| `Ctrl+B`    | Background blocking tools       |
| `Esc`       | Interrupt the session           |

<!-- {: .-shortcuts} -->

See: [Keybinds](https://opencode.ai/docs/cli/keybinds)

### Input modes

| Input | Effect                             |
| ----- | ---------------------------------- |
| `@`   | Attach a file, with an optional range |
| `!`   | Run a shell command in the session |
| `/`   | Run a slash command                |

<!-- {: .-shortcuts} -->

`@src/auth.ts#20-45` attaches a line range. `Enter` steers a running session; `Ctrl+X` `Enter` queues the prompt. For a newline, use `Ctrl+J`, `Shift+Enter`, `Ctrl+Enter`, or `Alt+Enter`.

See: [TUI](https://opencode.ai/docs/cli/tui)

### Diff viewer

| Key        | Action                                      |
| ---------- | ------------------------------------------- |
| `d`        | Change the review scope                     |
| `m`        | Mark the file reviewed                      |
| `n` / `p`  | Next or previous file                       |
| `v`        | Toggle split or unified view                |
| `]` / `[`  | Next or previous hunk                       |
| `b`        | Toggle the file tree                        |

<!-- {: .-shortcuts} -->

Open it with `/diff`; `d` changes the scope and **Base** changes the branch. Set the default in `cli.json` with `diffs.source` (`branch`, `committed`, `working`, `turn`).

See: [Keybinds](https://opencode.ai/docs/cli/keybinds#diff-viewer)

### Rebinding

```json
{
  "keybinds": {
    "leader": "ctrl+space",
    "model.list": "<leader>m",
    "app.debug": "none"
  }
}
```

<!-- {: data-highlight='"ctrl+space"'} -->

Bindings live in `~/.config/opencode/cli.json`, keyed by the IDs in the keybind table. `"none"` or `false` disables one, and `leader` rebinds the prefix.

See: [Keybinds](https://opencode.ai/docs/cli/keybinds)

## Configuration

<!-- {: .-two-column} -->

### Config files

```bash
~/.config/opencode/opencode.jsonc  # global, every project
opencode.jsonc                     # project root, committed
.opencode/opencode.jsonc           # project, beats both above
/etc/opencode/opencode.json        # system dir (Linux), highest
```
<!-- {: data-highlight=".opencode/opencode.jsonc"} -->

Every `.opencode` config overrides every direct config; the system directory outranks both. On macOS that directory is `/Library/Application Support/opencode`. TUI settings live in `~/.config/opencode/cli.json`. Add `$schema` for editor validation: `https://opencode.ai/config.json`, or `https://opencode.ai/v2/cli.json` in `cli.json`.

See: [Config](https://opencode.ai/docs/config)

### Providers and models

```json
{
  "model": "anthropic/claude-sonnet-5-5",
  "providers": {
    "acme": {
      "env": ["ACME_API_KEY"],
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": { "baseURL": "https://llm.acme.example/v1" },
      "models": { "qwen3-coder": {} }
    }
  }
}
```

<!-- {: data-highlight="providers"} -->

References are `provider/model`, with an optional `#variant` for reasoning effort. Variants work in agents, commands, and `--model`; the root `model` key ignores them.

`package` reaches any OpenAI-compatible endpoint; catalog providers only need `/connect`.

See: [Providers](https://opencode.ai/docs/providers)

### Agents

| Agent     | Mode       | Purpose                          |
| --------- | ---------- | -------------------------------- |
| `build`   | `primary`  | Default coding agent             |
| `plan`    | `primary`  | Plans without editing files      |
| `general` | `subagent` | Research and multi-step work     |
| `explore` | `subagent` | Search and read, never edit      |

<!-- {: .-shortcuts} -->

Subagents run in background child sessions and report back when idle. Set `default_agent` in `opencode.jsonc` to choose the primary agent.

See: [Agents](https://opencode.ai/docs/agents)

### Custom agents

```md
---
description: Reviews changes for correctness
mode: subagent
model: anthropic/claude-sonnet-5-5#high
---

Review the current changes.
```

<!-- {: data-highlight="subagent"} -->

Markdown agents live in `.opencode/agents/` or `~/.config/opencode/agents/`; the body becomes the system prompt. `mode` is `primary`, `subagent`, or `all`.

See: [Agents](https://opencode.ai/docs/agents)

### Permissions

```json
{
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git push *", "effect": "deny" }
  ]
}
```

<!-- {: data-highlight='"git push *"'} -->

Last match wins; unmatched actions ask. Defaults allow everything except `.env` and `.env.*` reads (`.env.example` stays allowed).

Actions include `shell`, `edit`, `read`, `glob`, `grep`, `subagent`, `skill`, `webfetch`, `websearch`, `external_directory`, and MCP tools.

See: [Permissions](https://opencode.ai/docs/permissions)

### Instructions

```bash
~/.config/opencode/AGENTS.md  # every project
AGENTS.md                     # project, committed
packages/web/AGENTS.md        # loads when that area is read
```
<!-- {: data-highlight="AGENTS.md"} -->

Files combine from the global one down to the workspace; nested files load as the agent explores. Where a directory has no `AGENTS.md`, V2 falls back to `CLAUDE.md` (and `~/.claude/CLAUDE.md` globally).

See: [Instructions](https://opencode.ai/docs/instructions)

### MCP servers

```bash
opencode mcp add context7 --url https://mcp.context7.com/mcp
opencode mcp add files --global -- npx -y @acme/mcp-files
opencode mcp list
```
<!-- {: data-highlight="--url; --global"} -->

Remote servers use OAuth by default; run `/mcps` to finish a sign-in. Servers live under `mcp.servers`. Use `disabled: true` to keep one offline; remote servers pool one connection by default — set `pool: false` to opt out.

See: [MCP servers](https://opencode.ai/docs/mcp-servers)

## Common workflows

<!-- {: .-two-column} -->

### Reviewing code

```bash
git diff | opencode run "review this diff for bugs"
opencode run --file src/auth.ts "review error handling"
```
<!-- {: data-highlight="--file"} -->

In the TUI, `/diff` opens the diff viewer and `m` marks files reviewed.

See: [TUI](https://opencode.ai/docs/cli/tui)

### JSON output

```bash
opencode run --format json "list the TODO comments" | jq
```
<!-- {: data-highlight="--format json"} -->

`--format json` emits newline-delimited JSON, so piping into `jq` works.

See: [run](https://opencode.ai/docs/cli/commands#run)

### Undo and snapshots

```bash
# stage a rollback of the last message and its edits
/undo
```
<!-- {: data-highlight="/undo"} -->

```bash
# cancel the staged rollback and restore the work
/redo
```
<!-- {: data-highlight="/redo"} -->

`/undo` returns the prompt to the composer; submitting it commits the rollback. Snapshots bring files back too, and turn off with `"snapshots": false`.

See: [Snapshots](https://opencode.ai/docs/snapshots)

## Also see

<!-- {: .-one-column} -->

- [CLI commands](https://opencode.ai/docs/cli/commands) _(opencode.ai)_
- [Config](https://opencode.ai/docs/config) _(opencode.ai)_
- [Providers](https://opencode.ai/docs/providers) _(opencode.ai)_
- [Agents](https://opencode.ai/docs/agents) _(opencode.ai)_
- [Permissions](https://opencode.ai/docs/permissions) _(opencode.ai)_
- [Migrate from V1](https://opencode.ai/docs/migrate-v1) _(opencode.ai)_
- [Changelog](https://opencode.ai/changelog) _(opencode.ai)_

[Claude Code cheatsheet](./claude-code)
<!-- {: .-crosslink} -->

[OpenAI Codex cheatsheet](./codex)
<!-- {: .-crosslink} -->

[OpenCode headless tasks cheatsheet](./opencode-headless-tasks)
<!-- {: .-crosslink} -->
