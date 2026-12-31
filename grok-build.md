---
title: Grok Build
subtitle: Terminal coding agent
logo: { src: /assets/logos/grok-build-v2.svg, mono: true }
category: Agents
created_at: 2026-11-15
updated: 2027-01-01
last_verified_at: 2027-01-01
last_verified_with: "Grok Build CLI 2.0.31 docs."
tier: t1
fragments:
  - "grok"
  - "grok -p"
  - "grok -c"
  - "grok -r <id>"
  - "grok models"
  - "grok sessions"
  - "grok mcp add"
  - "grok worktree"
  - "--output-format"
  - "--sandbox"
  - "--always-approve"
  - "/model"
  - "/resume"
  - "/plan"
  - "/workflow"
  - "/remote"
keywords:
  - AI coding agent
  - terminal
  - headless
  - slash commands
intro: |
  [Grok Build CLI](https://docs.grok.com/build/overview), which unifies the Grok CLI and the Cursor CLI (`agent`), runs as `grok`. This reference covers sessions, headless runs, modes, and configuration.
links:
  - title: Terminal UI overview
    url: https://docs.grok.com/build/overview
  - title: CLI reference
    url: https://docs.grok.com/build/cli/reference
  - title: Grok Build changelog
    url: https://grok.com/product/build/changelog
---

## Getting started

### Install

#### macOS and Linux

```bash
curl -fsSL https://x.ai/cli/unified/install.sh | bash
grok --version
```

#### Windows

```powershell
irm https://x.ai/cli/unified/install.ps1 | iex
```

See: [Install](https://docs.grok.com/build/overview#install)

### Sign in

```bash
grok                         # opens a browser on first run
grok login --device-auth     # SSH or remote machines
export XAI_API_KEY="xai-..." # CI and scripts
```
<!-- {: data-highlight="grok login"} -->

Browser sign-in persists across sessions. Use a device code or API key where no browser is available.

See: [Authentication](https://docs.grok.com/build/enterprise#authentication)

### First session

![The prompt box sits below the scrollback; an @path appears as a chip inside it](/assets/illustrations/grok-first-session.svg "Type below; @ paths attach files.")
<!-- {: .-figure} -->

```bash
cd your-project
grok
```

Ask `Explain this repo.` at the prompt; prefix a path with `@` to attach a file, such as `@src/main.rs`.

See: [Terminal UI overview](https://docs.grok.com/build/overview#ask-your-first-question)

### From Cursor CLI

```bash
cursor-agent update --channel grok   # legacy Cursor CLI
grok update --channel unified        # legacy Grok CLI
```
<!-- {: data-highlight="cursor-agent update --channel grok"} -->

`agent` (`cursor-agent`) and its API automations keep working; `grok agent stdio` is the ACP adapter. Mention `@Build` in Slack and Teams; GitHub PRs still use `@cursor`.

See: [Grok Build 2.0 guide](https://docs.grok.com/build/whats-new)

### Update

```bash
grok update
grok update --check
grok --version
```
<!-- {: data-highlight="grok update"} -->

A version starting with `2.` is the unified CLI; `1.x` is the legacy Grok CLI.

See: [Changelog](https://grok.com/product/build/changelog)

## Everyday commands

### Start a session

```bash
grok
grok "find the failing test"
grok -c                # continue the latest session here
grok -p "list the failing tests"
```
<!-- {: data-highlight="grok -c; grok -p"} -->

Interactive and headless runs are saved as sessions under `~/.grok/sessions/`.

See: [Sessions](https://docs.grok.com/build/features/sessions)

### Switch modes

#### Keys

| Shortcut | Action |
| --- | --- |
| `Shift+Tab` | Cycle Agent, Plan, Ask, Auto, Always-approve |

<!-- {: .-shortcuts} -->

#### Commands

| Command | Effect |
| --- | --- |
| `/plan [description]` | Plan first; Markdown edits until approval |
| `/auto-review` | Auto-approve safe tool calls |
| `/always-approve` | Skip tool prompts |

Auto appears only when the feature is enabled; Plan mode is independent of permissions.

See: [Modes and commands](https://docs.grok.com/build/modes-and-commands)

## CLI reference

### Subcommands

| Command | What it does |
| --- | --- |
| `grok login` | Sign in, with `--device-auth` for SSH |
| `grok logout` | Clear cached credentials |
| `grok models` | List available models |
| `grok sessions <list\|search\|delete>` | Find or remove sessions |
| `grok export <id> [file]` | Export a transcript to Markdown |
| `grok import [targets...]` | Import Claude Code sessions |
| `grok inspect [--json]` | Show rules, skills, plugins, hooks, and MCP servers |
| --- | --- |
| `grok mcp <list\|add\|remove\|doctor>` | Manage MCP servers |
| `grok plugin <subcommand>` | Manage plugins and marketplaces |
| `grok worktree <list\|show\|rm\|gc>` | Manage session worktrees |
| `grok memory clear [--workspace\|--global\|--all]` | Clear cross-session memory |
| `grok dashboard` | Open the Agent Dashboard |
| `grok agent stdio` | Run as an ACP agent |
| `grok update` | Update or pin a release |
| `grok version` | Print version details |
| `grok completions <shell>` | Generate shell completion scripts |

See: [CLI reference](https://docs.grok.com/build/cli/reference)

### Session flags

| Flag | What it does |
| --- | --- |
| `--cwd <PATH>` | Working directory |
| `-r, --resume [<ID>]` | Resume by ID, or the most recent session |
| `-c, --continue` | Continue the latest session here |
| `-s, --session-id <UUID>` | Name a new session |
| `--fork-session` | Fork a resumed session |
| `-w, --worktree [<NAME>]` | Start in a new Git worktree |
| `--ref <REF>` | Base branch, tag, or commit for the worktree |

See: [CLI reference](https://docs.grok.com/build/cli/reference)

### Model and tool flags

| Flag | What it does |
| --- | --- |
| `-m, --model <MODEL>` | Choose the model |
| `--effort <LEVEL>` | Set reasoning effort |
| `--always-approve` | Skip prompts; alias `--yolo` |
| `--allow <RULE>` | Auto-approve matching calls |
| `--deny <RULE>` | Refuse matching calls, even with allow rules |
| --- | --- |
| `--sandbox <PROFILE>` | Apply a filesystem sandbox |
| `--max-turns <N>` | Cap agent turns |
| `--no-memory` | Disable cross-session memory |
| `--experimental-memory` | Enable cross-session memory |

See: [CLI reference](https://docs.grok.com/build/cli/reference)

## Headless mode

### Run headlessly

```bash
grok -p "summarize the open pull request"
grok -p --max-turns 10 "fix the failing tests"
grok --no-auto-update -p "run the checks"
```
<!-- {: data-highlight="--no-auto-update"} -->

Headless runs follow permission rules, cannot ask for approval, and are saved as sessions.

See: [Headless & scripting](https://docs.grok.com/build/cli/headless-scripting)

### Output formats

```bash
grok -p --output-format json "explain src/auth.ts"
grok -p --output-format streaming-json "fix the tests"
```
<!-- {: data-highlight="--output-format"} -->

#### Formats

| Format | Output |
| --- | --- |
| `plain` | Human-readable text (default) |
| `json` | One object at the end |
| `streaming-json` | Newline-delimited events |

`streaming-json` emits incremental events as they arrive.

See: [Output formats](https://docs.grok.com/build/cli/headless-scripting#output-formats)

### ACP

```bash
grok agent stdio
```
<!-- {: data-highlight="grok agent stdio"} -->

Grok speaks JSON-RPC over stdin/stdout for editor and tool integrations.

See: [ACP](https://docs.grok.com/build/cli/headless-scripting#acp)

## Sessions

### Resume and fork

```bash
grok -r <session-id>
grok --resume=-2        # second most recent here
grok -r <id> --fork-session
/fork --worktree
```
<!-- {: data-highlight="--fork-session; /fork"} -->

A fork starts from a copy of the conversation; `--worktree` isolates the files too.

See: [Sessions](https://docs.grok.com/build/features/sessions#forking)

### Rewind

```bash
/rewind
```
<!-- {: data-highlight="/rewind"} -->

Rewind truncates the conversation but leaves files on disk; revert those with Git.

See: [Sessions](https://docs.grok.com/build/features/sessions#rewinding)

## Slash commands

### Chat sessions

| Command | What it does |
| --- | --- |
| `/new` | Start a new session (alias `/clear`) |
| `/resume` | Pick a recent session |
| `/sessions` | Switch, rename, or close sessions |
| `/rename <title>` | Rename the current session |
| `/fork` | Branch the current session |
| `/quit` | Exit (alias `/exit`) |

See: [Modes and commands](https://docs.grok.com/build/modes-and-commands#core-tui-commands)

### Context and model

| Command | What it does |
| --- | --- |
| `/model <name>` | Switch models (alias `/m`) |
| `/effort` | Set reasoning effort |
| `/context` | Show context usage |
| `/compact [context]` | Compact conversation history |
| `/rewind` | Return to an earlier turn |

See: [Modes and commands](https://docs.grok.com/build/modes-and-commands#core-tui-commands)

### Tools and settings

| Command | What it does |
| --- | --- |
| `/usage` | View credits and billing |
| `/settings` | Open settings (alias `/config`) |
| `/vim-mode` | Toggle Vim scrollback keys |
| `/terminal-setup` | Check terminal setup |
| `/import-claude` | Import Claude Code settings |
| `/resume-claude [session]` | Continue a Claude Code session |
| `/resume-codex [session]` | Continue a Codex session |

See: [Modes and commands](https://docs.grok.com/build/modes-and-commands#core-tui-commands)

### Goals

```bash
/goal Migrate auth until tests pass; keep public endpoints.
/goal status
/goal pause
/goal resume
```
<!-- {: data-highlight="/goal"} -->

`/goal` keeps working across rounds and audits itself before marking the work done.

See: [Goals](https://docs.grok.com/build/modes-and-commands#goals)

### Workflows

```text
/create-workflow Review the branch for bugs, then verify each finding
/workflow review-changes --agent-budget 32
/workflow runs
```
<!-- {: data-highlight="/workflow"} -->

Workflows are JavaScript modules in `.grok/workflows/` that fan work out to subagents.

See: [Workflows](https://docs.grok.com/build/modes-and-commands#workflows)

## Interactive mode

### Essentials

| Shortcut | Action |
| --- | --- |
| `Shift+Tab` | Cycle Agent, Plan, Ask, Auto, Always-approve |
| `Ctrl+C` | Cancel the running turn |
| `Ctrl+P` | Open the command palette |
| `?` | Open the command palette outside the prompt |
| `Ctrl+.` | Show keyboard shortcuts |
| `Ctrl+Q` | Quit (press twice) |

<!-- {: .-shortcuts} -->

See: [Keyboard shortcuts](https://docs.grok.com/build/keyboard-shortcuts#essentials)

### Panels and session

| Shortcut | Action |
| --- | --- |
| `Ctrl+T` | Toggle the todo pane |
| `Ctrl+R` | Open the session picker |
| `Ctrl+L` | Open extensions |
| `Ctrl+N` | New session (press twice) |
| `Esc Esc` | Clear the prompt, or rewind when empty |
| `Tab` | Switch between prompt and scrollback |

<!-- {: .-shortcuts} -->

See: [Keyboard shortcuts](https://docs.grok.com/build/keyboard-shortcuts#panels-and-session)

### Input and shell

```text
@src/main.rs  Attach a file or folder
!             Enter shell mode on an empty prompt
Ctrl+Enter    Send now, cancelling the running turn
```
<!-- {: data-highlight="!"} -->

Use `@` to add context and `!` for one-off shell commands; `Ctrl+Enter` interrupts a turn.

See: [Keyboard shortcuts](https://docs.grok.com/build/keyboard-shortcuts#input)

### Terminal setup

```bash
grok wrap ssh host
```
<!-- {: data-highlight="grok wrap"} -->

`grok wrap` runs a command in a local PTY and forwards OSC 52 clipboard writes.

See: [Terminal support](https://docs.grok.com/build/cli/terminal-support)

### Remote control

![Grok Build app on iOS or Android steers a grok session while its commands, file edits, and tests stay on the laptop](/assets/illustrations/grok-remote-control.svg "The session runs locally; the phone only steers and approves.")
<!-- {: .-figure} -->

```text
/remote
```
<!-- {: data-highlight="/remote"} -->

A session starts on this machine and is steered from the Grok Build app on iOS or Android while commands, file edits, and tests still run locally.

See: [Remote Control](https://docs.grok.com/build/features/remote-control)

## Configuration

### Config files

| File | Scope |
| --- | --- |
| `~/.grok/config.toml` | User settings, all sections |
| `.grok/config.toml` | Project MCP, plugins, permissions |
| `~/.grok/sandbox.toml` | Custom sandbox profiles |

Project config contributes only MCP servers, plugins, and permissions.

See: [Settings reference](https://docs.grok.com/build/settings/reference)

### Permissions

#### User config

```toml
[ui]
permission_mode = "auto"
```
<!-- {: data-highlight="permission_mode"} -->

#### Project config

```toml
[permission]
rules = [
  { action = "allow", tool = "bash", pattern = "git *" },
  { action = "deny", tool = "bash", pattern = "rm -rf *" },
]
```
<!-- {: data-highlight="rules"} -->

Deny rules always win; the sandbox limits calls that permissions allow.

See: [Permissions](https://docs.grok.com/build/features/permissions)

### Sandbox

```bash
grok --sandbox workspace
```
<!-- {: data-highlight="--sandbox"} -->

#### Profiles

| Profile | Writes | Network |
| --- | --- | --- |
| `off` | Unrestricted | Allowed (default) |
| `workspace` | CWD, `~/.grok/`, temp | Allowed |
| `devbox` | Top-level dirs except `/data` | Allowed |
| `read-only` | `~/.grok/` and temp | Blocked |
| `strict` | CWD, `~/.grok/`, temp | Blocked |

Child network limits are enforced on Linux; macOS ignores them for `read-only` and `strict`.

See: [Sandbox](https://docs.grok.com/build/features/sandbox)

### Environment

| Variable | Purpose |
| --- | --- |
| `GROK_HOME` | Config, sessions, and logs root |
| `XAI_API_KEY` | API key for CI and headless runs |
| `GROK_DEFAULT_MODEL` | Default model for new sessions |
| `GROK_SANDBOX` | Sandbox profile |
| --- | --- |
| `GROK_MEMORY` | Force cross-session memory on or off |
| `GROK_GOAL` | Enable or disable `/goal` |
| `GROK_DISABLE_AUTOUPDATER` | Skip automatic updates |
| `HTTPS_PROXY` | Proxy for outbound traffic |

`GROK_HOME` defaults to `~/.grok`.

See: [Environment variables](https://docs.grok.com/build/settings/reference#environment-variables)

## Extensions

### MCP servers

```bash
grok mcp add filesystem -- \
  npx -y @modelcontextprotocol/server-filesystem /path/to/dir
grok mcp add --transport http linear https://mcp.linear.app/mcp
grok mcp list
grok mcp doctor filesystem
```
<!-- {: data-highlight="grok mcp add"} -->

Tools are namespaced as `<server>__<tool>`; use `--scope project` to ship a server with the repo.

See: [MCP servers](https://docs.grok.com/build/features/mcp-servers)

### Skills and plugins

#### CLI

```bash
grok plugin install <name>
grok plugin marketplace add <url>
```

#### TUI

```text
/plugins
/skills
```
<!-- {: data-highlight="/plugins"} -->

Skills live in `.grok/skills/` or `~/.grok/skills/`; user-invocable ones appear as slash commands.

See: [Skills, plugins & marketplaces](https://docs.grok.com/build/features/skills-plugins-marketplaces)

### Worktrees

![Two grok sessions start in isolated folders under the repo, each with its own private files](/assets/illustrations/grok-worktrees.svg "Each folder gives its session a private copy of the files.")
<!-- {: .-figure} -->

```bash
grok -w
grok --worktree=feat "refactor module X"
grok -w --ref main "fix the flaky test"
grok worktree list
grok worktree rm <ids...>
```
<!-- {: data-highlight="-w; --worktree"} -->

Worktrees live under `~/.grok/worktrees/<repo>/` and keep parallel sessions from clashing.

See: [Worktrees](https://docs.grok.com/build/features/worktrees)

## Also see

- [Terminal UI overview](https://docs.grok.com/build/overview) _(docs.grok.com)_
- [CLI reference](https://docs.grok.com/build/cli/reference) _(docs.grok.com)_
- [Modes and commands](https://docs.grok.com/build/modes-and-commands) _(docs.grok.com)_
- [Grok Build changelog](https://grok.com/product/build/changelog) _(grok.com)_

[OpenAI Codex cheatsheet](./codex)
<!-- {: .-crosslink} -->

[OpenCode cheatsheet](./opencode)
<!-- {: .-crosslink} -->

[Cursor CLI cheatsheet](./cursor-cli)
<!-- {: .-crosslink} -->
