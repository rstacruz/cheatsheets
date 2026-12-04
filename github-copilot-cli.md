---
title: GitHub Copilot CLI
subtitle: Coding agent for the terminal
logo: { set: logos, name: github-copilot }
description: "GitHub Copilot CLI commands, flags, shortcuts, model selection, headless runs, and MCP servers."
category: Agents
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: "GitHub Copilot CLI 1.0.120."
tier: t1
fragments:
  - "copilot"
  - "copilot -p"
  - "copilot login"
  - "copilot update"
  - "/model"
  - "/mcp list"
  - "-s"
  - "--yolo"
  - "--allow-tool"
  - "--output-format"
  - "json"
  - "@src/app.js"
  - "#123"
  - "!git status"
  - "Ctrl+C"
  - "COPILOT_MODEL"
  - ".mcp.json"
  - "copilot mcp"
keywords:
  - GitHub Copilot CLI
  - AI coding agent
  - CLI commands
  - Slash commands
  - Headless mode
  - MCP servers
intro: |
  [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli) is GitHub's coding agent for the terminal. This reference covers commands, flags, models, headless runs, and MCP servers.
links:
  - title: Copilot CLI documentation
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli
  - title: CLI command reference
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference
  - title: GitHub repository
    url: https://github.com/github/copilot-cli
---

## Getting started

### Install

#### npm

```bash
npm install -g @github/copilot
```

#### Homebrew

```bash
brew install --cask copilot-cli
```

#### Install script

```bash
curl -fsSL https://gh.io/copilot-install | bash
```

#### Windows

```powershell
winget install GitHub.Copilot
```

Requires an active Copilot subscription unless you use your own model provider or Microsoft Entra.

See: [Installing Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)

### Sign in

#### Login flow

```bash
copilot login
copilot login --device-code
```
<!-- {: data-highlight="copilot login"} -->

#### Token for automation

```bash
export COPILOT_GITHUB_TOKEN=github_pat_...
```
<!-- {: data-highlight="COPILOT_GITHUB_TOKEN"} -->

`/login` in a session opens the same flow. Automation needs a fine-grained PAT with Copilot Requests; `GH_TOKEN` works too, but classic `ghp_` tokens are rejected.

See: [Authenticating Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/authenticate-copilot-cli)

### Update

```bash
copilot update
copilot version
```
<!-- {: data-highlight="copilot update"} -->

See: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)

### Launch

```bash
copilot
copilot -i "explain this repo"
```
<!-- {: data-highlight="copilot"} -->

`-i` starts with a prompt and keeps the interactive UI open.

See: [Using Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/overview)

## Interactive mode

### Add context

#### Files and issues

```text
@src/app.js explain this file
#123 summarize the discussion
```
<!-- {: data-highlight="@src/app.js; #123"} -->

#### Shell commands

```bash
!git status
```

#### Shell mode

```bash
!
```

#### Full shell

```text
$
```

`@` adds a file, `#` an issue; `!` runs a shell command or opens shell mode alone, and `$` needs a local, trusted, idle TTY.

See: [Global shortcuts](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#global-shortcuts-in-the-interactive-interface)

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `?` | Quick help on empty prompt |
| `Esc` | Cancel; press twice to stop |
| `Ctrl+C` | Cancel turn or input; twice to exit |
| `Ctrl+D` | Shut down the CLI |
| `Ctrl+G` | Edit in `$EDITOR` |
| --- | --- |
| `Ctrl+L` | Clear the screen |
| `Ctrl+R` | Search command history |
| `Ctrl+X`, `/` | Run a slash command |
| `Ctrl+Q` | Queue a prompt while busy |
| `Shift+Tab` | Cycle standard, plan, autopilot |
<!-- {: .-shortcuts} -->

See: [Keyboard shortcuts](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#global-shortcuts-in-the-interactive-interface)

### Manage sessions

#### From the shell

```bash
copilot -r
copilot --continue
```
<!-- {: data-highlight="-r"} -->

#### Inside a session

```text
/new
/resume
/exit
```
<!-- {: data-highlight="/resume"} -->

`/new worktree` starts a fresh session in a Git worktree.

See: [Work with sessions](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/work-with-multiple-sessions)

### Approve actions

```text
/permissions default
/permissions assisted
/permissions allow-all
```
<!-- {: data-highlight="/permissions"} -->

`/allow-all` and `/yolo` are aliases; `--yolo` is the CLI flag.

See: [Assisted approval](https://docs.github.com/en/copilot/concepts/customizations/allowing-safe-commands)

### Everyday slash commands

| Command | Purpose |
| --- | --- |
| `/help` | List available commands |
| `/model` | Choose a model |
| `/autopilot` | Run toward an objective |
| `/plan` | Draft an implementation plan |
| `/mcp` | Manage MCP servers |
| `/init` | Add repository instructions |
| `/compact` | Shorten the conversation |
| --- | --- |
| `/context` | Show context usage |
| `/diff` | Review local changes |
| `/agent` | Pick a custom agent |
| `/review` | Run the review agent |
| `/fleet` | Run parallel subagents |
| --- | --- |
| `/settings` | Open settings |
| `/theme` | Change the theme |
| `/logout` | Sign out |

See: [Slash commands](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#slash-commands-in-the-interactive-interface)

## Models

### Choose a model

```text
/model
/models
```
<!-- {: data-highlight="/model"} -->

`/model auto` lets Copilot pick; `/model --session` limits the change to this session.

See: [Model selection](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#slash-commands-in-the-interactive-interface)

### Save a default

#### Future sessions

```text
/model --global
```
<!-- {: data-highlight="--global"} -->

#### Current repository

```text
/model --repo
```
<!-- {: data-highlight="--repo"} -->

#### Settings file

```json
{
  "model": "gpt-5.3-codex",
  "effortLevel": "low"
}
```
<!-- {: data-highlight="model"} -->

Settings live in `~/.copilot/settings.json`; `--local` writes repo-local settings. The `/model` picker also sets reasoning effort and context.

See: [Choosing a model](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#choosing-a-model)

### Pin a model in scripts

#### Flag

```bash
copilot -p "explain @src/app.js" \
  --model claude-haiku-4.5
```
<!-- {: data-highlight="--model"} -->

#### Environment

```bash
export COPILOT_MODEL=gpt-5.3-codex
```
<!-- {: data-highlight="COPILOT_MODEL"} -->

`--model` wins over the environment variable and saved settings.

See: [Choosing a model](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#choosing-a-model)

## Non-interactive mode

### One-shot prompt

#### With a flag

```bash
copilot -p "summarize the failing tests"
```
<!-- {: data-highlight="-p"} -->

#### From stdin

```bash
echo "explain this repo" | copilot
```

Piped input is ignored when `-p` is also given.

See: [Run Copilot CLI programmatically](https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically)

### Capture clean output

#### Silent

```bash
copilot -p "name this branch" -s
```
<!-- {: data-highlight="-s"} -->

#### JSON lines

```bash
copilot -p "list failing tests" \
  --output-format json
```
<!-- {: data-highlight="--output-format json"} -->

See: [Programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#command-line-options)

### Scope permissions

#### Allow listed tools

```bash
copilot -p "fix the lint errors" \
  --allow-tool='shell(npm:*), write'
```
<!-- {: data-highlight="--allow-tool"} -->

#### Assisted approval

```bash
copilot -p "fix the failing tests" \
  --assisted-approval
```
<!-- {: data-highlight="--assisted-approval"} -->

`--no-ask-user` stops clarifying questions; `--secret-env-vars` redacts named values. `--allow-all` grants tools, paths, and URLs; use it only in a sandbox.

See: [Assisted permissions](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#using-assisted-permissions)

### Resume a run

```bash
copilot -p "continue the review" --continue
```
<!-- {: data-highlight="--continue"} -->

`--continue` reopens the latest session for this branch or repository; `--resume=<id>` picks one explicitly.

See: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)

### Include more directories

```bash
copilot -p "review @src/app.js" \
  --add-dir=../shared
```
<!-- {: data-highlight="--add-dir"} -->

`@` adds a file to the prompt; `--add-dir` grants a path outside the project.

See: [Programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#command-line-options)

## MCP servers

### Open the dashboard

```text
/mcp
/mcp list
```
<!-- {: data-highlight="/mcp"} -->

The GitHub MCP server is built in; `/mcp list` prints status as plain text.

See: [Adding MCP servers](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)

### Add a server

#### Local stdio

```bash
copilot mcp add context7 -- \
  npx -y @upstash/context7-mcp
```
<!-- {: data-highlight="copilot mcp add"} -->

#### Remote HTTP

```bash
copilot mcp add --transport http notion \
  https://mcp.notion.com/mcp
```
<!-- {: data-highlight="--transport http"} -->

#### With a header

```bash
copilot mcp add --transport http \
  --header "Authorization: Bearer TOKEN" \
  stripe https://mcp.stripe.com
```
<!-- {: data-highlight="--header"} -->

#### With an environment variable

```bash
copilot mcp add docs \
  --env CONTEXT7_API_KEY=TOKEN \
  -- npx -y @upstash/context7-mcp
```
<!-- {: data-highlight="--env"} -->

Servers are saved to `~/.copilot/mcp-config.json`.

See: [Adding MCP servers](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)

### Configure per repository

```json
{
  "mcpServers": {
    "playwright": {
      "type": "local",
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```
<!-- {: data-highlight="mcpServers"} -->

Put this in `.mcp.json` or `.github/mcp.json`; project servers need a trusted folder.

See: [Adding MCP servers](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)

### Manage servers

```bash
copilot mcp list
copilot mcp get context7
copilot mcp remove context7
copilot mcp disable context7
copilot mcp enable context7
```

`/mcp edit` and `/mcp reload` work in a session; `/mcp auth NAME` signs in to OAuth servers.

See: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)

## Also see

- [Claude Code cheatsheet](./claude-code)
- [OpenAI Codex cheatsheet](./codex)
- [Gemini CLI cheatsheet](./gemini-cli)
