---
title: Antigravity
subtitle: Agentic development platform
description: Antigravity reference for the App, agy CLI, IDE panels, artifacts, browser control, shortcuts, and settings.
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: "Antigravity App 2.38.0, IDE 2.9.0, CLI 1.5.24."
tier: t1
fragments:
  - "agy"
  - "agy -p"
  - "Antigravity app"
  - "agy -i"
  - "--add-dir"
  - "--output-format"
  - "Ctrl+R"
  - "Shift+Tab"
  - "/agents"
  - "/artifact"
  - "/browser"
  - "/swarm"
  - "settings.json"
  - "AGENTS.md"
  - "SKILL.md"
  - "mcp_config.json"
keywords:
  - Antigravity
  - agy CLI
  - Agent Manager
  - artifacts
  - browser control
intro: |
  [Antigravity](https://antigravity.google/) is Google's agent platform: a desktop App, `agy` CLI, IDE extensions, and SDK. This sheet covers installs, agents, artifacts, and shortcuts.
links:
  - title: Antigravity documentation
    url: https://antigravity.google/docs/
  - title: CLI commands
    url: https://antigravity.google/docs/cli/reference/
  - title: Downloads
    url: https://antigravity.google/download/
---

## Get started

### Desktop app

| Install | Platform |
| --- | --- |
| `Antigravity.dmg` → Applications | macOS 13+ |
| `Antigravity-x64.exe` wizard | Windows 10+ |
| `tar -xzf Antigravity.tar.gz` | Linux |

<!-- {: .-headers} -->

Linux needs glibc ≥ 2.28 and glibcxx ≥ 3.4.25. The App is a standalone command center; the separate IDE keeps the editor and Agent panel.

See: [Get started](https://antigravity.google/docs/getting-started/)

### CLI install

#### Unix

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

#### Verify

```bash
agy --version
```

#### Output

```text
1.5.24
```

The binary lands in `~/.local/bin/agy`. On Windows, run `irm https://antigravity.google/cli/install.ps1 | iex`; there is no official npm package.

See: [Get started](https://antigravity.google/docs/getting-started/)

### Sign in

| Method | How |
| --- | --- |
| Personal | Browser OAuth; the keyring reuses the session |
| Over SSH | Open the printed URL, paste the code |
| Headless | `modelProvider: "gemini"` + `GEMINI_API_KEY` |
| Enterprise | `AGY_ADC_AUTH=true` with ADC |

A bare `GEMINI_API_KEY` has no effect without `modelProvider`. Use `/logout` in the CLI to purge saved profiles.

See: [Authenticate](https://antigravity.google/docs/install/)

### IDE extensions

| Minimum | Editor |
| --- | --- |
| `1.90` | VS Code |
| `2026.2.1` | JetBrains |
| `0.140.0` | Zed |
| `17.14` | Visual Studio |
| `27 beta 6` | Xcode |
| `2026-06` | Eclipse |

VS Code installs `Google.google-antigravity`; the standalone IDE is downloaded from the same page. Enterprise sign-in works in extensions, not the standalone IDE.

See: [IDE extensions](https://antigravity.google/docs/ide/extensions/)

### Python SDK

```bash
pip install google-antigravity
```

Requires Python 3.10+; use `export GEMINI_API_KEY=...` or Google Cloud ADC for credentials.

See: [SDK overview](https://antigravity.google/docs/sdk/overview/)

## Agent Manager

### Projects

| Command | Use |
| --- | --- |
| `agy --project=my-app` | Join an existing project |
| `agy --new-project` | Create a project at startup |
| `agy --add-dir ../api` | Add a workspace folder |

In the App, use **New Project** → **Add Folder**. Projects group folders and can run agents in a separate Git worktree.

See: [Projects](https://antigravity.google/docs/projects/)

### Parallel agents

| Command | Use |
| --- | --- |
| `/agents` | Open the Agent Manager panel |
| `/swarm <task>` | Named workers and a verifier |
| `/teamwork <task>` | Long-horizon agent teams |
| `Alt+S` | Open the live swarm board |

Subagents run in isolated contexts and worktrees; `Alt+J` jumps to one awaiting approval. See: [Swarm](https://antigravity.google/docs/swarm/)

### Conversations

| Command | Use |
| --- | --- |
| `agy -c` | Continue the most recent conversation |
| `agy --conversation <id>` | Resume by conversation ID |
| `agy conversations list` | List saved conversations |
| `/fork` | Clone the current thread |

The picker also imports conversations started in the Antigravity App. See: [Resume](https://antigravity.google/docs/cli/commands/resume/)

### Execution modes

| Mode | Behaviour |
| --- | --- |
| `default` | Ask before edits and commands |
| `accept-edits` | Auto-approve workspace edits |
| `auto` | Sandbox commands, auto-approve edits |
| `plan` | Research and outline before coding |

Press `Shift+Tab` to cycle modes, or set one at launch with `--mode`. `auto` needs the terminal sandbox and is unavailable for business accounts.

See: [Modes](https://antigravity.google/docs/cli/modes/)

## Artifacts

### Review in the CLI

![A review panel opens over the terminal session, showing a plan and a diff with y to approve and n to reject](/assets/illustrations/antigravity-artifact-review.svg "Ctrl+R opens review; y approves and n rejects.")
<!-- {: .-figure } -->

| Key | Action |
| --- | --- |
| `Ctrl+R` | Open Artifact Review |
| `y` / `n` | Approve or reject |
| `Shift+A` | Approve all artifacts |
| `p` | Preview an artifact |
<!-- {: .-shortcuts} -->

`Ctrl+R` also opens the Artifact Picker when a status-bar notification appears. See: [Artifacts](https://antigravity.google/docs/cli/artifacts/)

### Review in the App

| Where | Shows |
| --- | --- |
| **Side panel** | Plans, diffs, recordings |
| **Overview** | Artifacts from this conversation |
| **Inline comment** | Steering feedback |

Comment on a plan before the agent edits files; approval gates pause at milestones rather than every tool call.

See: [Artifacts](https://antigravity.google/docs/artifacts/)

### Types

- `Implementation plan`
- `Multi-file diff`
- `Architecture diagram`
- `Browser recording`
- `Interactive HTML`
- `Image`
<!-- {: .-enum-wide} -->

Artifacts are mostly produced in Planning mode. See: [Artifacts](https://antigravity.google/docs/artifacts/)

### Plan before edits

```bash
agy -i "/plan a fix for the failing checkout tests"
```
<!-- {: data-highlight="/plan"} -->

The plan is reviewable before the agent writes code. See: [Plan mode](https://antigravity.google/docs/plan/)

## Browser control

### Built-in browser

```text
/browser test the signup flow
```
<!-- {: data-highlight="/browser"} -->

Personal accounts on App v2.30.0+ get a built-in browser with parallel `browser` subagents, isolated tabs, and pause-and-resume at sign-in steps.

See: [Browser](https://antigravity.google/docs/browser/)

### Chrome DevTools

| Setup | Step |
| --- | --- |
| `chrome://inspect/#remote-debugging` | Allow remote debugging |
| `/browser check the layout` | Delegate the UI check |
| **Allow** | Approve within 60 seconds |

The CLI, business accounts, and IDE extensions drive local Chrome 144+ through Chrome DevTools MCP. See: [Browser](https://antigravity.google/docs/browser/)

## CLI reference

### Sessions

```bash
agy
agy -i "explain this repo"
agy -p "list the failing tests"
```
<!-- {: data-highlight="agy -i; agy -p"} -->

The TUI runs in the current directory; `-i` starts with a prompt, `-p` prints one answer and exits.

See: [CLI commands](https://antigravity.google/docs/cli/reference/)

### Flags

| Flag | Use |
| --- | --- |
| `-p, --print` | One prompt, then exit |
| `-i, --prompt-interactive` | Prompt, then stay in the TUI |
| `-c, --continue` | Resume the last conversation |
| `--conversation <id>` | Resume by conversation ID |
| --- | --- |
| `--add-dir <path>` | Add a workspace folder |
| `--mode <mode>` | `accept-edits`, `auto`, `plan` |
| `--output-format <fmt>` | `text`, `json`, `stream-json` |
| `--json-schema <schema>` | Constrain print-mode JSON |
| `--sandbox` | Restrict terminal commands |
| `--project <id>` | Attach to a project |

`--model`, `--effort`, and `--agent` select the session setup. See: [CLI commands](https://antigravity.google/docs/cli/reference/)

### Subcommands

| Command | Use |
| --- | --- |
| `agy agents` | List custom agents |
| `agy conversations` | List, clean, compact chats |
| `agy mcp` | Manage MCP servers |
| `agy models` | List available models |
| --- | --- |
| `agy plugin` | Manage plugins |
| `agy remote-control` | Manage the background daemon |
| `agy update` | Update the CLI |
| `agy usage` | Show account quota |

Run `agy help <subcommand>` for flags. See: [CLI commands](https://antigravity.google/docs/cli/reference/)

### Headless output

```bash
agy -p "summarize README" \
  --output-format json | jq -r '.response'
```
<!-- {: data-highlight="--output-format json"} -->

`json` prints one envelope with `response`, `usage`, and `conversation_id`; `stream-json` emits newline-delimited events.

See: [Headless mode](https://antigravity.google/docs/cli/headless/)

## Customize

### Rules and skills

| Path | Scope |
| --- | --- |
| `.agents/AGENTS.md` | Workspace rules |
| `.agents/skills/<name>/SKILL.md` | Workspace skill |
| `~/.gemini/config/` | Global rules and skills |

Skills are discovered as slash commands; modular rules in `.agents/rules/*.md` need a `trigger`, while `AGENTS.md` applies automatically. See: [Rules](https://antigravity.google/docs/rules/)

### MCP servers

```bash
agy mcp list
```
<!-- {: data-highlight="agy mcp list"} -->

#### Config files

| File | Scope |
| --- | --- |
| `~/.gemini/config/mcp_config.json` | Global |
| `<workspace>/.agents/mcp_config.json` | Workspace |

Remote servers use Streamable HTTP; legacy HTTP+SSE is unsupported. See: [MCP](https://antigravity.google/docs/mcp/)

### CLI settings

```json
{
  "agentMode": "auto",
  "toolPermission": "request-review",
  "enableTerminalSandbox": true
}
```

Edit `~/.gemini/antigravity-cli/settings.json` or run `/config`. See: [CLI commands](https://antigravity.google/docs/cli/reference/)

## Shortcuts

### App

| Shortcut | Action |
| --- | --- |
| `Cmd/Ctrl+K` | Conversation picker |
| `Cmd/Ctrl+P` | File search |
| `Cmd/Ctrl+N` | New conversation |
| `Cmd/Ctrl+L` | Focus message box |
| `Cmd/Ctrl+J` | Toggle terminal |
| `Cmd/Ctrl+,` | Settings |
<!-- {: .-shortcuts} -->

Use **Cmd** on macOS and **Ctrl** on Windows/Linux. See: [Get started](https://antigravity.google/docs/getting-started/)

### CLI

| Shortcut | Action |
| --- | --- |
| `Ctrl+R` | Artifact Review |
| `Shift+Tab` | Cycle execution modes |
| `Ctrl+C` | Interrupt; press twice to exit |
| `Ctrl+D` | Exit on an empty prompt |
| `Alt+J` | Next subagent awaiting approval |
| `Ctrl+K` | Approve a pending request |
<!-- {: .-shortcuts} -->

`Esc` closes panels and halts streams. See: [CLI commands](https://antigravity.google/docs/cli/reference/)

### IDE

| Shortcut | Action |
| --- | --- |
| `Cmd/Ctrl+L` | Focus the Agent panel |
| `Cmd/Ctrl+Shift+L` | New conversation |
| `Option/Alt+Enter` | Accept inline change |
| `Option/Alt+Shift+Enter` | Reject inline change |
<!-- {: .-shortcuts} -->

Selecting lines before `Cmd/Ctrl+L` adds them to the prompt. See: [Get started](https://antigravity.google/docs/getting-started/)

## Related tools

### Pick a companion sheet

- [Gemini CLI cheatsheet](./gemini-cli)
- [Claude Code cheatsheet](./claude-code)
- [Cursor CLI cheatsheet](./cursor-cli)
- [VS Code cheatsheet](./vscode)

See: [Antigravity overview](https://antigravity.google/docs/overview/)

### Bring your setup

```text
App → Bring over my setup
```

First launch can import MCP servers, skills, rules, and instructions from other agents. Cursor is now Grok Build; its `agent` CLI keeps working.

See: [Migration](https://antigravity.google/docs/migration/claude-code)
