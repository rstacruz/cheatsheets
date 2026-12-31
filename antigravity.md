---
title: Antigravity
subtitle: Agentic development platform
description: Antigravity reference for the App, agy CLI, IDE panels, artifacts, browser control, shortcuts, and settings.
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
created_at: 2026-12-05
updated: 2026-12-28
last_verified_at: 2026-12-28
last_verified_with: "Antigravity App 2.43.1, IDE 2.10.0, CLI 1.6.4, SDK 0.1.24."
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

### CLI install

#### Unix

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
# installs ~/.local/bin/agy
```

#### Verify

```bash
agy --version
```

On Windows, run `irm https://antigravity.google/cli/install.ps1 | iex`; there is no official npm package.

See: [Get started](https://antigravity.google/docs/getting-started/)

### Editors and desktop

- [Desktop app](https://antigravity.google/docs/getting-started/)
- [VS Code](https://antigravity.google/docs/ide/extensions/vscode/)
- [JetBrains](https://antigravity.google/docs/ide/extensions/jetbrains/)
- [Visual Studio](https://antigravity.google/docs/ide/extensions/visual-studio/)
- [Zed](https://antigravity.google/docs/ide/extensions/zed/)
- [Xcode](https://antigravity.google/docs/ide/extensions/xcode/)
- [Eclipse](https://antigravity.google/docs/ide/extensions/eclipse/)
- [Android Studio](https://antigravity.google/docs/ide/extensions/android-studio/)
<!-- {: .-also-see} -->

See: [IDE extensions](https://antigravity.google/docs/ide/extensions/)

### Python SDK

```bash
pip install google-antigravity
```

Requires Python 3.10+; use `export GEMINI_API_KEY=...` or Google Cloud ADC for credentials.

See: [SDK overview](https://antigravity.google/docs/sdk/overview/)

## Shortcuts

### App

| Shortcut | Action |
| --- | --- |
| `Cmd/Ctrl+K` | Conversation picker |
| `Cmd/Ctrl+P` | File search |
| `Cmd/Ctrl+N` | New conversation |
| `Cmd/Ctrl+L` | Focus message box |
| `Cmd/Ctrl+/` | Model selector |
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
| `--add-dir <path>` | Add a workspace folder (repeatable) |
| `--mode <mode>` | `accept-edits`, `auto`, `plan` |
| `--output-format <fmt>` | `text`, `json`, `stream-json` |
| `--json-schema <schema>` | Constrain print-mode JSON |
| `--sandbox` | Run in the terminal sandbox |
| `--project <id>` | Attach to a project (ID or name) |
| `--settings <json>` | Override settings (JSON or file) |
| `--hub` | Serve the web UI on port 4400 |

`--model`, `--effort`, and `--agent` select the session setup. See: [CLI commands](https://antigravity.google/docs/cli/reference/)

### Subcommands

| Command | Use |
| --- | --- |
| `agy agents` | List custom agents |
| `agy conversations` | List, clean, compact chats |
| `agy mcp` | Manage MCP servers |
| `agy models` | List available models |
| --- | --- |
| `agy agentview` | Monitor parallel CLI sessions |
| `agy plugin` | Manage plugins |
| `agy remote-control` | Manage the background daemon |
| --- | --- |
| `agy install` | Configure paths and shell |
| `agy login` | Sign in without the TUI |
| `agy update` | Update the CLI |
| `agy usage` | Show account quota |

Run `agy help <subcommand>` for flags. See: [CLI commands](https://antigravity.google/docs/cli/reference/)

### Headless output

```bash
agy -p "summarize README" \
  --output-format json | jq -r '.response'
```
<!-- {: data-highlight="-p; --output-format json"} -->

`json` prints one envelope with `response`, `usage`, and `conversation_id`; `stream-json` emits newline-delimited events.

See: [Headless mode](https://antigravity.google/docs/cli/headless/)

## Agent Manager

### Parallel agents
<!-- {: .-full-width} -->

![Three agents run in parallel, one on its own worktree branch and one waiting for approval](/assets/illustrations/antigravity-parallel-agents.svg "Each agent keeps its own conversation and worktree.")
<!-- {: .-figure } -->

| Command | Use |
| --- | --- |
| `/agents` | Open the Agent Manager panel |
| `/swarm <task>` | Named workers and a verifier |
| `/teamwork <task>` | Long-horizon agent teams |
| `Alt+S` | Open the live swarm board |

Subagents run in isolated contexts, optionally in a separate worktree; `Alt+J` jumps to one awaiting approval. See: [Swarm](https://antigravity.google/docs/swarm/)

### Execution modes

| Mode | Behaviour |
| --- | --- |
| `default` | Ask before edits and commands |
| `accept-edits` | Auto-approve workspace edits |
| `auto` | Sandbox commands, auto-approve edits |
| `plan` | Research and outline before coding |

Press `Shift+Tab` to cycle modes, or use `--mode`. `auto` is the default where available; it needs the sandbox and is unavailable for business or enterprise accounts.

See: [Modes](https://antigravity.google/docs/cli/modes/)

### Conversations

| Command | Use |
| --- | --- |
| `agy -c` | Continue the most recent conversation |
| `agy --conversation <id>` | Resume by conversation ID |
| `/resume` | Open the conversation picker |
| `/rewind` | Rewind to an earlier message |
| `agy conversations list` | List saved conversations |
| `/fork` | Clone the current thread |

The picker also imports conversations started in the Antigravity App. `/rewind` reverts later file changes too; press `Esc` twice for chat-only rewind. See: [Resume](https://antigravity.google/docs/cli/commands/resume/)

### Projects

| Command | Use |
| --- | --- |
| `agy --project=my-app` | Join an existing project |
| `agy --new-project` | Create a project at startup |
| `agy --add-dir ../api` | Add a workspace folder |

In the App, use **New Project** → **Add Folder**. Projects group folders; the worktree selector runs a conversation in a new worktree.

See: [Projects](https://antigravity.google/docs/projects/)

## Artifacts
<!-- {: .-one-column} -->

### Plan before edits

```bash
agy -i "/plan a fix for the failing checkout tests"
```
<!-- {: data-highlight="/plan"} -->

The plan is reviewable before the agent writes code. See: [Plan mode](https://antigravity.google/docs/plan/)

### Review in the CLI

![A review panel opens over the terminal session, showing a plan and a diff with y to approve and n to reject](/assets/illustrations/antigravity-artifact-review.svg "Approve the plan before the agent edits files.")
<!-- {: .-figure } -->

| Key | Action |
| --- | --- |
| `Ctrl+R` | Open Artifact Review |
| `y` / `n` | Approve or reject |
| `Shift+A` | Approve all artifacts |
| `Shift+R` | Reject all artifacts |
| `p` | Toggle inline preview |
<!-- {: .-shortcuts} -->

`Ctrl+R` also opens the Artifact Picker when a status-bar notification appears. See: [Artifacts](https://antigravity.google/docs/cli/artifacts/)

### Review in the App

![Review an artifact beside the conversation and comment inline before approving](/assets/illustrations/antigravity-app-review.svg "Artifacts sit beside the chat, with comments inline.")
<!-- {: .-figure } -->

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

## Browser control

### Built-in browser
<!-- {: .-full-width} -->

![A browser subagent pauses at a sign-in prompt while the user takes over the tab](/assets/illustrations/antigravity-browser-control.svg "The agent resumes after the sign-in is handled.")
<!-- {: .-figure } -->

```text
/browser test the signup flow
```
<!-- {: data-highlight="/browser"} -->

Personal accounts, Workspace pay-as-you-go, Gemini Team, Gemini Enterprise (admin-enabled), and connected Google Cloud pay-as-you-go projects get the built-in browser, parallel `browser` subagents, isolated tabs, and sign-in handoff.

See: [Browser](https://antigravity.google/docs/browser/)

### Chrome DevTools

| Setup | Step |
| --- | --- |
| `chrome://inspect/#remote-debugging` | Allow remote debugging |
| `/browser check the layout` | Delegate the UI check |

The CLI, IDEs, and accounts without the built-in browser drive Chrome 144+ via Chrome DevTools MCP. Approve the connection within 60 seconds. See: [Browser](https://antigravity.google/docs/browser/).

## Customize

### Rules and skills

| Path | Scope |
| --- | --- |
| `.agents/AGENTS.md` | Workspace rules |
| `.agents/skills/<name>/SKILL.md` | Workspace skill |
| `~/.gemini/config/` | Global rules and skills |

Skills are discovered as slash commands; modular rules in `.agents/rules/*.md` need a `trigger` (`always_on`, `model_decision`, `glob`, or `manual`), while `AGENTS.md` applies automatically. See: [Rules](https://antigravity.google/docs/rules/)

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

## Also see

- [Gemini CLI cheatsheet](./gemini-cli)
- [Claude Code cheatsheet](./claude-code)
- [Grok Build cheatsheet](./grok-build)
- [VS Code cheatsheet](./vscode)
- [Antigravity overview](https://antigravity.google/docs/overview/)
