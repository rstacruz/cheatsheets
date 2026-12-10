---
title: MiniMax Code
subtitle: AI coding agent CLI
logo: { src: /assets/logos/minimax.svg }
category: Agents
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "MiniMax Code CLI 0.8.8."
tier: t1
fragments:
  - "mcode"
  - "mcode exec"
  - "mcode login"
  - "--region global"
  - "mcode init ."
  - "mcode --continue"
  - "--session"
  - "Alt+M"
  - "Shift+Tab"
  - "Alt+Enter"
  - "/sessions"
  - "/model"
  - "provider add"
  - "--api-format"
  - "mcode acp"
  - "mcode plugin"
  - "/mcp"
  - "--output-format"
  - "--max-steps"
  - "--permission"
keywords: [MiniMax Code, mcode, AI coding agent, headless runs, ACP]
intro: |
  [MiniMax Code](https://agent.minimax.io/docs/cli/quick-start) is an AI coding agent for the terminal, with an interactive TUI, headless runs, and ACP editor support.
links:
  - title: CLI quick start
    url: https://agent.minimax.io/docs/cli/quick-start
  - title: Features and configuration
    url: https://agent.minimax.io/docs/cli/features
  - title: Command reference
    url: https://agent.minimax.io/docs/cli/reference
  - title: Headless and CI
    url: https://agent.minimax.io/docs/cli/automation
---

## Start

### Install
#### macOS, Linux, WSL

```sh
curl -fsSL https://filecdn.minimax.chat/public/install.sh | bash
```

#### Windows

```powershell
irm https://filecdn.minimax.chat/public/install.ps1 | iex
```

#### npm

```sh
npm install -g @minimax-ai/code
mcode --version
```

The official installer needs no sudo. With npm, use Node.js 22.19.0 or later in the 22.x line, or 24, 25, or 26.

See: [Quick start](https://agent.minimax.io/docs/cli/quick-start)

### Sign in
#### Mainland China

```sh
mcode login
```
<!-- {: data-highlight="mcode login"} -->

#### Global

```sh
mcode login --region global
```
<!-- {: data-highlight="--region global"} -->

Sign-in completes in the browser; `/status` in the TUI shows the account.

See: [Quick start](https://agent.minimax.io/docs/cli/quick-start)

### Sign out

```sh
mcode logout
```
<!-- {: data-highlight="mcode logout"} -->

`logout` clears local sign-in state and prints a browser sign-out link.

See: [Configuration and models](https://agent.minimax.io/docs/cli/configuration)

### First task
#### Interactive

```sh
cd /path/to/project
mcode
```
<!-- {: data-highlight="mcode"} -->

#### With a prompt

```sh
cd /path/to/project
mcode "Inspect the failing tests, fix them, and run the tests"
```
<!-- {: data-highlight="mcode"} -->

Include the expected outcome, change boundaries, and validation method.

See: [Quick start](https://agent.minimax.io/docs/cli/quick-start)

## Everyday use

### Composer keys

| Key | Action |
| --- | --- |
| `Enter` | Send; steer a running task |
| `Alt+Enter` | Queue a follow-up |
| `Shift+Enter` | Insert a newline |
| `@` | Reference a file or directory |
| `Ctrl+V` | Paste an image or video |
| --- | --- |
| `Shift+Tab` | Switch Plan Mode |
| `Alt+M` | Switch Ask, Auto, Full access |
| `Esc` | Close a panel or interrupt |
<!-- {: .-shortcuts} -->

Shortcut availability depends on the terminal emulator.

See: [Quick start](https://agent.minimax.io/docs/cli/quick-start)

### Plan mode

```text
/plan on
/plan status
/plan view
```
<!-- {: data-highlight="/plan on"} -->

Plan Mode makes the agent plan before execution; `Shift+Tab` switches it in the TUI.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

### Permission modes

#### Keys

| Shortcut | Action |
| --- | --- |
| `Alt+M` | Cycle Ask, Auto, Full access |
<!-- {: .-shortcuts} -->

#### Commands

| Command | Description |
| --- | --- |
| `/permission ask` | Ask before tool actions |
| `/permission auto` | Approve routine actions; ask on high risk |
| `/permission full` | Skip permission checks |
| `/permission status` | Show current mode |

Permission mode controls tool approval, independently of Plan Mode.

See: [Security and permissions](https://agent.minimax.io/docs/cli/security)

### Steer a running task

```text
/steer Fix the type errors first, then run the tests.
```
<!-- {: data-highlight="/steer"} -->

Press `Enter` from the composer; `/queue` shows waiting messages.

See: [Workflows](https://agent.minimax.io/docs/cli/workflows)

### Side questions

```text
/btw Why did you choose this implementation?
```
<!-- {: data-highlight="/btw"} -->

A temporary side conversation inherits the main conversation's context at the latest committed boundary (the last completed turn) while the main task continues.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

### Goals

```text
/goal Complete the API migration and run the tests
/goal budget=50K
/goal pause
/goal resume
```
<!-- {: data-highlight="/goal"} -->

A goal stays active across turns; `budget=50K` sets a token budget, and `/goal clear` removes the goal.

See: [Workflows](https://agent.minimax.io/docs/cli/workflows)

### Review the result

```text
/context
/transcript
/export [path.md]
```
<!-- {: data-highlight="/context; /transcript; /export"} -->

Check context sources, inspect the conversation, and export the session.

See: [Workflows](https://agent.minimax.io/docs/cli/workflows)

## Sessions
<!-- {: .-three-column} -->

### Continue the latest

```sh
mcode --continue
```
<!-- {: data-highlight="mcode --continue"} -->

Opens the most recent session in the current workspace.

See: [Quick start](https://agent.minimax.io/docs/cli/quick-start)

### Browse sessions

```sh
mcode --session
```
<!-- {: data-highlight="mcode --session"} -->

Opens the session manager; `/sessions [query]` searches inside the TUI.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

### Open a specific session

```sh
mcode --session <session-id>
```
<!-- {: data-highlight="mcode --session <session-id>"} -->

`--resume <id>` aliases `--session <id>`; `--continue`, `--session`, and `--resume` cannot be combined.

See: [Command reference](https://agent.minimax.io/docs/cli/reference)

### Headless resume

```sh
mcode exec --cwd ./repo \
  --continue "Finish the tests"
```
<!-- {: data-highlight="--continue"} -->

A pending question or permission request returns an interaction error; resolve it in the TUI or ACP first.

See: [Headless and CI](https://agent.minimax.io/docs/cli/automation)

## Workspace and status

### Generate project rules

```sh
mcode init .
```
<!-- {: data-highlight="mcode init ."} -->

`init` writes or updates `AGENTS.md` from the repository's files and scripts.

See: [Workflows](https://agent.minimax.io/docs/cli/workflows)

### Check runtime state
#### CLI

```sh
mcode --version
mcode --help
```

#### In the TUI

```text
/status
/doctor
```
<!-- {: data-highlight="/status; /doctor"} -->

`/status` shows account, model, and quota; `/doctor` checks configuration.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

## Headless runs

### One-shot task

```sh
mcode exec "Run the tests and fix the failures"
```
<!-- {: data-highlight="mcode exec"} -->

Sign in or configure a provider before automating.

See: [Headless and CI](https://agent.minimax.io/docs/cli/automation)

### Workspace and output

```sh
mcode exec \
  --cwd ./repo \
  --output-format json \
  "Analyze the failure log and fix the issue"
```
<!-- {: data-highlight="--output-format json"} -->

stdout carries the result; diagnostics go to stderr.

See: [Headless and CI](https://agent.minimax.io/docs/cli/automation)

### Read stdin
#### Text

```sh
cat task.txt | mcode exec --input -
```
<!-- {: data-highlight="--input -"} -->

#### JSON

```sh
printf '%s\n' '{"prompt":"Fix the build"}' \
  | mcode exec --input - --input-format json
```
<!-- {: data-highlight="--input-format json"} -->

Do not combine `--input -` with a positional prompt.

See: [Headless and CI](https://agent.minimax.io/docs/cli/automation)

### Attach files

```sh
mcode exec \
  --cwd ./repo \
  --file logs/build.log \
  --file screenshots/failure.png \
  "Use the attachments to locate the failure"
```
<!-- {: data-highlight="--file"} -->

Up to 20 files and 100 MiB total (0.7.7+); paths resolve relative to `--cwd`.

See: [Headless and CI](https://agent.minimax.io/docs/cli/automation), [changelog](https://agent.minimax.io/docs/changelog)

### Structured output

```sh
mcode exec \
  --output-format json \
  --output-schema '{"type":"object","required":["summary"]}' \
  "Summarize the current changes"
```
<!-- {: data-highlight="--output-schema"} -->

The final answer must match the schema; validation failures set `status: failed`.

See: [Headless and CI](https://agent.minimax.io/docs/cli/automation)

## Headless limits

### Bound a run

```sh
mcode exec \
  --timeout 2m \
  --max-steps 20 \
  "Run the smallest verification"
```
<!-- {: data-highlight="--timeout 2m; --max-steps 20"} -->

`SIGINT`, `SIGTERM`, and `SIGHUP` cancel a run.

See: [Headless and CI](https://agent.minimax.io/docs/cli/automation)

### Permissions

```sh
mcode exec --permission smart "Run the tests"
mcode exec --permission full "Complete the migration"
```
<!-- {: data-highlight="--permission smart; --permission full"} -->

Headless rejects `ask`; `smart` is the headless name for TUI Auto. Use `full` only in an isolated workspace, and use the TUI or ACP when a human must approve.

See: [Security and permissions](https://agent.minimax.io/docs/cli/security)

### Exit codes

| Code | Meaning |
| --- | --- |
| `0` | Success |
| `2` | Invocation or input error |
| `3` | Configuration error |
| `4` | Runtime or task failure |
| --- | --- |
| `6` | Timeout |
| `7` | Runtime limit exceeded |
| `70` | Internal error |
| `130` | Cancelled |
| `141` | Broken pipe |
<!-- {: .-headers} -->

Check both the exit code and the JSON `status`.

See: [Command reference](https://agent.minimax.io/docs/cli/reference)

## Providers

### MiniMax credential source

```sh
mcode provider list
mcode provider use token-plan
mcode provider use api-key
```
<!-- {: data-highlight="mcode provider use"} -->

Choose Token Plan or a saved MiniMax API key.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

### MiniMax API key

```sh
export MCODE_PROVIDER_API_KEY="your MiniMax API key"
mcode provider set-minimax-key
```
<!-- {: data-highlight="mcode provider set-minimax-key"} -->

Use `--api-key-env <name>` for another variable; the CLI never prints the key.

See: [Configuration and models](https://agent.minimax.io/docs/cli/configuration)

### Add a custom provider

```sh
export MCODE_PROVIDER_API_KEY="your compatible-provider key"

mcode provider add \
  --name "My compatible service" \
  --base-url "https://api.example.com/v1" \
  --api-format openai-completions \
  --model "model-id" \
  --use
```
<!-- {: data-highlight="mcode provider add"} -->

Formats include `anthropic-messages`, `openai-completions`, `openai-responses`, and `google-generative-ai`.

See: [Configuration and models](https://agent.minimax.io/docs/cli/configuration)

### Test and remove a provider

```sh
mcode provider list --json
mcode provider test <provider-id> --model <model-id>
mcode provider remove <provider-id> --yes
```
<!-- {: data-highlight="mcode provider test; mcode provider remove"} -->

`provider test` checks custom providers; manage MiniMax OAuth with `mcode login`.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

### Choose a model
#### One run

```sh
mcode --model "provider/model"
mcode exec --model "provider/model#high" "Analyze the migration"
```
<!-- {: data-highlight="--model"} -->

#### Interactive

```text
/model [filter]
```
<!-- {: data-highlight="/model"} -->

Model references use `provider/model` with an optional `#variant`.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

### Configuration layers

| Entry point | Scope |
| --- | --- |
| `--model`, `--permission`, `--output-format` | Current run |
| `~/.minimax/config.yaml` | Runtime config |
| `mcode provider ...` | Credentials |
| `AGENTS.md` | Project rules |
<!-- {: .-headers} -->

`MINIMAX_DATA_DIR` moves the data root; CLI flags never rewrite global config.

See: [Configuration and models](https://agent.minimax.io/docs/cli/configuration)

## Integrations

### MCP authorization

```sh
mcode mcp login <name>
mcode mcp logout <name>
```
<!-- {: data-highlight="mcode mcp login"} -->

Use `/mcp [filter]` in the TUI to search and manage servers.

See: [Configuration and models](https://agent.minimax.io/docs/cli/configuration)

### ACP server

```sh
mcode acp
mcode acp login --region global
```
<!-- {: data-highlight="mcode acp"} -->

stdout is reserved for protocol messages; logs go to stderr.

See: [ACP integration](https://agent.minimax.io/docs/cli/integrations)

### Editor configuration

```json
{
  "agent_servers": {
    "minimax-code": {
      "type": "custom",
      "command": "mcode",
      "args": ["acp"],
      "env": {}
    }
  }
}
```

Use an absolute command path when the editor cannot find `mcode`.

See: [ACP integration](https://agent.minimax.io/docs/cli/integrations)

### List plugins

```sh
mcode plugin marketplace list
mcode plugin list
mcode plugin list --available
```
<!-- {: data-highlight="mcode plugin list"} -->

Plugins come from official or local marketplaces.

See: [Features and configuration](https://agent.minimax.io/docs/cli/features)

### Install and manage plugins

```sh
mcode plugin add <plugin>@official
mcode plugin enable <plugin>@official
mcode plugin disable <plugin>@official
mcode plugin remove <plugin>@official
```
<!-- {: data-highlight="mcode plugin add"} -->

Append `@local` or pass `-m local` when names collide; `--json` suits scripts.

See: [Configuration and models](https://agent.minimax.io/docs/cli/configuration)

### Skills

```text
/skills [filter]
```
<!-- {: data-highlight="/skills"} -->

TUI toggles cover built-in and local skills; plugin skills live under `/plugins`.

See: [Configuration and models](https://agent.minimax.io/docs/cli/configuration)

## Also see

- [Claude Code cheatsheet](./claude-code)
- [Codex cheatsheet](./codex)
- [Gemini CLI cheatsheet](./gemini-cli)
- [Copilot CLI cheatsheet](./github-copilot-cli)
