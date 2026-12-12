---
title: Gemini CLI
subtitle: Coding agent for the terminal
description: Gemini CLI commands, flags, headless runs, MCP servers, and settings.
logo: { src: /assets/logos/gemini.svg }
category: Agents
created_at: 2026-12-02
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Gemini CLI 0.73.0."
tier: t1
fragments:
  - "gemini"
  - "gemini -p"
  - "gemini -i"
  - "-r latest"
  - "flash"
  - "--approval-mode"
  - "--output-format"
  - "stream-json"
  - "--include-dir"
  - "gemini mcp add"
  - "mcp list"
  - "/model"
  - "/memory"
  - "/mcp reload"
  - "!ls -la"
  - "@src/app.ts"
  - "GEMINI.md"
  - "npm install -g"
  - "settings.json"
keywords:
  - Gemini CLI
  - AI coding agent
  - CLI flags
  - Headless mode
  - MCP servers
intro: |
  [Gemini CLI](https://geminicli.com/docs/) is Google's coding agent for the terminal. This reference covers commands, flags, headless runs, MCP, and settings.
links:
  - title: Gemini CLI documentation
    url: https://geminicli.com/docs/
  - title: GitHub repository
    url: https://github.com/google-gemini/gemini-cli
---

## Getting started

<!-- {: .-two-column} -->

### Install

#### npm

```bash
npm install -g @google/gemini-cli
```

#### Homebrew

```bash
brew install gemini-cli
```

#### No install

```bash
npx @google/gemini-cli
```

Requires Node.js 20+; the same npm command works on Windows. Free and Google AI Pro/Ultra use [Antigravity CLI](./antigravity) since 2026-06-18; Gemini CLI targets Code Assist Standard/Enterprise plus legacy API or Vertex keys. Channels: `@latest`, `@preview`, `@nightly`.

See: [Installation](https://geminicli.com/docs/get-started/installation/)

### Sessions

```bash
gemini                            # interactive TUI
gemini "explain this repo"        # open the TUI with a prompt
gemini -i "explain this repo"     # run prompt, then stay in TUI
gemini -r latest "fix the tests"  # resume the last session
gemini -w                         # start in a new git worktree
```
<!-- {: data-highlight="gemini -r latest"} -->

Use `gemini -r <index>` or a session ID for older chats; `gemini --list-sessions` prints the indices. `-w` requires `experimental.worktrees: true` in settings. See: [CLI reference](https://geminicli.com/docs/cli/cli-reference/)

## CLI reference

<!-- {: .-two-column} -->

### Commands

| Command                        | Use                         |
| ------------------------------ | --------------------------- |
| `gemini`                       | Start the interactive TUI   |
| `gemini "query"`               | Open TUI with a prompt      |
| `gemini -p "query"`            | Answer once and exit        |
| `gemini -i "query"`            | Run a prompt, then chat     |
| `gemini -r latest`             | Resume the last session     |
| ------------------------------ | --------------------------- |
| `gemini mcp`                   | Manage MCP servers          |
| `gemini extensions`            | Manage extensions           |
| `gemini skills`                | Manage agent skills         |
| `gemini hooks`                 | Manage hooks                |

See: [CLI reference](https://geminicli.com/docs/cli/cli-reference/)

### Flags

| Flag                            | Meaning                       |
| ------------------------------- | ----------------------------- |
| `-m, --model <name>`            | `auto`, `pro`, `flash`        |
| `-p, --prompt <text>`           | Run once, non-interactively   |
| `-i, --prompt-interactive`      | Prompt, then keep the TUI     |
| `-r, --resume <session>`        | Resume a saved session        |
| `-w, --worktree [name]`         | Start in a new git worktree   |
| ------------------------------- | ----------------------------- |
| `--approval-mode <mode>`        | `default`, `auto_edit`, etc.  |
| `-o, --output-format <format>`  | `text`, `json`, `stream-json` |
| `--include-directories <dirs>`  | Add workspace directories     |
| `-s, --sandbox`                 | Run tools in a sandbox        |

`-i` is `--prompt-interactive`; `--include-directories` has no short flag. See: [CLI reference](https://geminicli.com/docs/cli/cli-reference/)

### Approval modes

```bash
gemini --approval-mode default   # confirm each tool call
gemini --approval-mode auto_edit # edit files without asking
gemini --approval-mode plan      # read-only planning
gemini --approval-mode yolo      # auto-approve everything
```
<!-- {: data-highlight="--approval-mode"} -->

`Shift+Tab` cycles the first three; `Ctrl+Y` toggles YOLO. `--yolo` is deprecated in favor of `--approval-mode yolo`. See: [Policy engine](https://geminicli.com/docs/reference/policy-engine/)

### Headless mode

![A terminal running gemini -p with JSON output on stdout, consumed by a script](/assets/illustrations/gemini-cli-headless.svg "One-shot mode writes structured output to stdout for a script to read.")
<!-- {: .-figure } -->

| Flag                         | Meaning                       |
| ---------------------------- | ----------------------------- |
| `-p, --prompt <text>`        | Print the answer and exit     |
| `-o, --output-format <fmt>`  | `text`, `json`, `stream-json` |
| ---------------------------- | ----------------------------- |
| `--raw-output`               | Keep raw model output         |
| `--list-models`              | Print models and exit         |

`json` returns one object with `response` and `stats`; `stream-json` emits newline-delimited events. See: [Headless mode](https://geminicli.com/docs/cli/headless/)

## Interactive mode

<!-- {: .-two-column} -->

### Slash commands

#### Session

| Command      | Use                            |
| ------------ | ------------------------------ |
| `/help`      | List commands (`/?` also works)|
| `/model`     | Change the model               |
| `/chat`      | Browse and save conversations  |
| `/memory`    | Inspect `GEMINI.md` context    |
| ------------ | ------------------------------ |
| `/clear`     | Start a new conversation       |
| `/compress`  | Summarize to free context      |
| `/quit`      | Exit (`--delete` purges)       |

#### Tools

| Command      | Use                            |
| ------------ | ------------------------------ |
| `/mcp`       | List and reload MCP servers    |
| `/settings`  | Open the settings editor       |
| `/init`      | Generate a `GEMINI.md`         |
| `/agents`    | Manage subagents               |

See: [CLI commands](https://geminicli.com/docs/reference/commands/)

### Input

```bash
@src/app.ts             # add a file to the prompt
!ls -la                 # run a shell command
!                       # toggle shell mode on an empty prompt
?                       # open the shortcuts panel
```
<!-- {: data-highlight="@src/app.ts; !ls -la"} -->

`@` adds files or directories; `!` runs shell commands and keeps their output in context. See: [Shell commands](https://geminicli.com/docs/cli/tutorials/shell-commands/)

### Keyboard shortcuts

#### Session

| Shortcut   | Action                          |
| ---------- | ------------------------------- |
| `Ctrl+C`   | Cancel, or quit on empty input  |
| `Ctrl+D`   | Exit the CLI                    |
| `Ctrl+L`   | Redraw the screen               |
| `Esc Esc`  | Clear input, or rewind          |
<!-- {: .-shortcuts} -->

#### Editing

| Shortcut    | Action                         |
| ----------- | ------------------------------ |
| `Shift+Tab` | Cycle approval modes           |
| `Ctrl+Y`    | Toggle YOLO mode               |
| `Ctrl+R`    | Search prompt history          |
| `Ctrl+G`    | Edit the prompt in `$EDITOR`   |
<!-- {: .-shortcuts} -->

See: [Keyboard shortcuts](https://geminicli.com/docs/reference/keyboard-shortcuts/)

## Configuration

<!-- {: .-two-column} -->

### Settings files

| File                            | Scope                      |
| ------------------------------- | -------------------------- |
| `~/.gemini/settings.json`       | User settings              |
| `.gemini/settings.json`         | Project settings           |
| `~/.gemini/.env`                | User-level environment     |
| `/etc/gemini-cli/settings.json` | System override (Linux)    |

Project settings override user settings; system settings override both. Environment variables and CLI flags win over files. See: [Configuration](https://geminicli.com/docs/reference/configuration/)

### Settings keys

| Key                                     | Purpose               |
| --------------------------------------- | --------------------- |
| `general.defaultApprovalMode`           | Starting approval mode |
| `general.enableAutoUpdate`              | Automatic updates      |
| --------------------------------------- | ---------------------- |
| `general.checkpointing.enabled`         | Enable `/restore`      |
| `context.fileName`                      | Memory file name      |
| `context.fileFiltering.respectGitIgnore` | Skip ignored files     |
| `mcpServers`                             | MCP server definitions |

`/settings` edits the keys it exposes; set `general.checkpointing.enabled`, `context.fileName`, and `mcpServers` in JSON. String values support `$VAR` expansion. See: [Settings](https://geminicli.com/docs/cli/settings/)

### Memory

| File                    | Scope                      |
| ----------------------- | -------------------------- |
| `GEMINI.md`             | Project instructions       |
| `~/.gemini/GEMINI.md`   | User-wide instructions     |
| `src/GEMINI.md`         | Directory-specific context |

`/memory list`, `/memory show`, and `/memory refresh` inspect the loaded hierarchy; `/init` generates a project file. See: [Configuration](https://geminicli.com/docs/reference/configuration/)

## MCP servers

<!-- {: .-two-column} -->

### Add a server

#### Stdio

```bash
gemini mcp add files npx -y \
  @modelcontextprotocol/server-filesystem .
```
<!-- {: data-highlight="gemini mcp add"} -->

#### HTTP

```bash
gemini mcp add --transport http api \
  https://example.com/mcp
```
<!-- {: data-highlight="--transport http"} -->

`--scope` picks `user` (`~/.gemini/settings.json`) or `project` (`.gemini/settings.json`, the default). See: [MCP servers](https://geminicli.com/docs/tools/mcp-server/)

### Manage connections

```bash
gemini mcp list
gemini mcp enable github
gemini mcp remove github
```
<!-- {: data-highlight="gemini mcp list"} -->

Inside a session, `/mcp list` shows tools and `/mcp reload` restarts servers. See: [CLI reference](https://geminicli.com/docs/cli/cli-reference/#mcp-server-management)

### Settings JSON

```json
{
  "mcpServers": {
    "files": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "."
      ],
      "env": {
        "LOG_LEVEL": "$LOG_LEVEL"
      }
    }
  }
}
```
<!-- {: data-highlight="mcpServers"} -->

Use `httpUrl` for HTTP streaming or `url` for SSE; `mcp.allowed` limits which ones load. See: [MCP configuration](https://geminicli.com/docs/tools/mcp-server/#server-specific-configuration-mcpservers)

## Common workflows

<!-- {: .-two-column} -->

### Review changes

```bash
git diff | gemini -p "review this diff for bugs"
gemini -p "explain this failure" < error.log
```

Piped stdin becomes part of the prompt; `-p` prints the answer and exits. See: [Headless mode](https://geminicli.com/docs/cli/headless/)

### Script the answer

```bash
gemini -p "summarize package.json" \
  --output-format json | jq -r '.response'
```
<!-- {: data-highlight="--output-format json"} -->

`json` returns `response` plus `stats`; `stream-json` emits `init`, `message`, `tool_use`, `tool_result`, `error`, and `result` events. See: [Headless mode](https://geminicli.com/docs/cli/headless/)

### Update and extensions

```bash
npm install -g @google/gemini-cli@latest
gemini extensions list
gemini extensions install https://github.com/user/my-extension
```
<!-- {: data-highlight="npm install -g; gemini extensions"} -->

`gemini --list-extensions` also works; extensions can add tools, commands, and skills. See: [CLI reference](https://geminicli.com/docs/cli/cli-reference/#extensions-management)

## Also see

<!-- {: .-one-column} -->

- [Gemini CLI install cheatsheet](./gemini-cli-install)
- [Gemini CLI commands cheatsheet](./gemini-cli-commands)
- [Gemini CLI headless cheatsheet](./gemini-cli-headless)
- [Gemini CLI MCP cheatsheet](./gemini-cli-mcp)
- [Gemini CLI settings cheatsheet](./gemini-cli-settings)
- [Claude Code cheatsheet](./claude-code)
- [OpenAI Codex cheatsheet](./codex)
- [OpenCode cheatsheet](./opencode)
- [CLI reference](https://geminicli.com/docs/cli/cli-reference/) _(geminicli.com)_
- [Commands](https://geminicli.com/docs/reference/commands/) _(geminicli.com)_
