---
title: Context Mode
subtitle: Local agent context saver
logo: { set: icon-park-outline, name: data-file }
category: Agent add-ons
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Context Mode Engine 2.2.12."
tier: t2
fragments:
  - "ctx_execute"
  - "ctx_search"
  - "ctx_stats"
  - "/ctx-doctor"
  - "ctx_resume"
  - "ctx_index"
  - "ctx_batch"
  - "mode doctor"
  - "context.db"
  - "~/.context-mode"
  - "worktree"
  - "sort: \"timeline\""
  - "npm i -g"
  - "setup --agents"
  - "16,384 B"
  - "ctx_purge"
intro: |
  Context Mode Engine is a free local plugin that saves large tool output to a sandbox and SQLite index, so agents read short replies.
links:
  - title: Context Mode Engine docs
    url: https://contextmode.ai/docs/engine
  - title: Install guide
    url: https://contextmode.ai/docs/engine/install
  - title: Tools reference
    url: https://contextmode.ai/docs/engine/tools
  - title: GitHub repository
    url: https://github.com/mksglu/context-mode
---

## Install and check

### Install in Claude Code

```bash
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode
```

Needs Node 24.15.0 or later. Restart the agent after installing; on Windows, install Git for Windows too. The terminal command ships in the npm package, so plugin users need `npm i -g context-mode` once.

See: [Install](https://contextmode.ai/docs/engine/install), [install per agent](#install-per-agent)

### Check

#### In the agent

```bash
/ctx-doctor
```

#### In a terminal

```bash
context-mode doctor
```

Doctor prints PASS for each ready check, or the command that fixes it. Pi and OMP use `pi list` and `omp plugin list` instead.

See: [Doctor](https://contextmode.ai/docs/engine/doctor)

## Everyday tools

### Run code in the sandbox

```js
ctx_execute({language: "shell", code: "grep -c TODO -r src"})
```
<!-- {: data-highlight="ctx_execute"} -->

Only what the code prints reaches the model, up to 16,384 B. Larger output goes to the index with a search hint.

See: [Sandbox](https://contextmode.ai/docs/engine/sandbox)

### Batch and search

```js
ctx_batch({
  commands: ["git log --oneline -5"],
  queries: ["recent changes"]
})
```
<!-- {: data-highlight="ctx_batch"} -->

Runs commands in order, indexes their output, and answers queries over it in one call.

See: [Tools reference](https://contextmode.ai/docs/engine/tools)

### Search saved output

```js
ctx_search({queries: ["timeout"]})
```
<!-- {: data-highlight="ctx_search"} -->

Returns five matching chunks by default, from this worktree. Pass the `offset` from the `More:` line to page through the rest.

See: [Search and indexing](https://contextmode.ai/docs/engine/search)

### See the savings

```js
ctx_stats({})
```
<!-- {: data-highlight="ctx_stats"} -->

Reports bytes kept out of context for this session, this project, and all time. Agents may expose `/ctx-stats` too.

See: [First session](https://contextmode.ai/docs/engine/first-session)

### Resume after compaction

```js
ctx_resume({})
```
<!-- {: data-highlight="ctx_resume"} -->

Reads a short state block: the last task, changed files, open errors, and search terms.

See: [Long sessions](https://contextmode.ai/docs/engine/long-sessions)

### Index a source

```js
ctx_index({path: "docs/api.md"})
```
<!-- {: data-highlight="ctx_index"} -->

Stores a file, folder, text, or URL in the project index. Folders follow each nested `.gitignore`; URLs come back as Markdown.

See: [Search and indexing](https://contextmode.ai/docs/engine/search)

## Install per agent

### Plugin stores

| Command | Purpose |
| --- | --- |
| `claude plugin marketplace add mksglu/context-mode` | Claude Code marketplace |
| `claude plugin install context-mode@context-mode` | Install in Claude Code |
| `claude plugin update context-mode@context-mode` | Update Claude Code |
| `codex plugin marketplace add mksglu/context-mode` | Codex marketplace |
| `codex plugin add context-mode@context-mode` | Install in Codex |
| `codex plugin marketplace upgrade context-mode` | Update Codex |
| --- | --- |
| `gemini extensions install https://github.com/mksglu/context-mode` | Install in Gemini CLI |
| `gemini extensions update context-mode` | Update Gemini CLI |
| `qwen extensions install https://github.com/mksglu/context-mode:context-mode` | Install in Qwen Code |
| `qwen extensions update context-mode` | Update Qwen Code |

See: [Install](https://contextmode.ai/docs/engine/install)

### Plugins inside the agent

| Command | Purpose |
| --- | --- |
| `pi install npm:context-mode` | Install in Pi |
| `pi update --extensions` | Update Pi |
| `opencode plugin add context-mode` | Install in OpenCode |
| `opencode plugin context-mode --global` | Global in OpenCode 1.19 |
| `opencode plugin update` | Update OpenCode |
| `omp plugin install context-mode` | Install in OMP |
| `omp plugin upgrade context-mode` | Update OMP |

Pi and OMP check the install with `pi list` and `omp plugin list`.

See: [Agents](https://contextmode.ai/docs/engine/agents)

### npm and setup

| Command | Purpose |
| --- | --- |
| `npm i -g context-mode` | Copilot CLI, Kiro, VS Code, ZCode |
| `context-mode setup --agents codex` | Trust Codex hooks |
| `context-mode setup --agents copilot-cli` | Set up Copilot CLI |
| `context-mode setup --agents kiro` | Set up Kiro |
| `context-mode setup --agents vscode` | Set up VS Code |
| `context-mode setup --agents zcode` | Set up ZCode |
| `context-mode upgrade` | Update npm installs |

See: [Install](https://contextmode.ai/docs/engine/install)

### Remove

| Command | Purpose |
| --- | --- |
| `context-mode setup --remove --agents claude-code` | Claude Code |
| `context-mode setup --remove --agents codex` | Codex |
| `context-mode setup --remove --agents gemini` | Gemini CLI |
| `gemini extensions uninstall context-mode` | Gemini CLI |
| `context-mode setup --remove --agents qwen` | Qwen Code |
| `qwen extensions uninstall context-mode` | Qwen Code |
| --- | --- |
| `pi remove npm:context-mode` | Pi |
| `opencode plugin remove context-mode` | OpenCode |
| `context-mode setup --remove --agents opencode` | OpenCode |
| `omp plugin uninstall context-mode` | OMP |
| `context-mode setup --remove --agents copilot-cli` | Copilot CLI |
| `context-mode setup --remove --agents kiro` | Kiro |
| `context-mode setup --remove --agents vscode` | VS Code |
| `context-mode setup --remove --agents zcode` | ZCode |

Gemini, Qwen and OpenCode need both rows, in the order shown.

See: [Install](https://contextmode.ai/docs/engine/install)

## Doctor and setup

### Checks

| Check | What it verifies |
| --- | --- |
| `D1`–`D2` | Version, Node 24.15.0+, `node:sqlite` |
| `D3`–`D4` | MCP and hook entries; old entries |
| `D5`–`D7` | Hook round trip, MCP handshake, project folder |
| `D8`–`D9` | `context.db` integrity, index chunks |
| `D10`–`D11` | Enforcement mode, shell |

`D5b` also flags hooks firing twice, such as Claude Code hooks with VS Code's `chat.useClaudeHooks`.

See: [Doctor](https://contextmode.ai/docs/engine/doctor)

### Repair

#### Preview

```bash
context-mode setup --dry-run
```

#### Repair one agent

```bash
context-mode setup --agents codex
```

Codex is shown; pass your agent id. Setup backs up every file it touches under `~/.context-mode/backups` and rolls back an agent that fails its check.

See: [Doctor](https://contextmode.ai/docs/engine/doctor)

### Setup flags

```bash
context-mode setup --yes --agents codex,claude-code
```

#### Options

| Flag | Meaning |
| --- | --- |
| `--list` | List detected agents |
| `--dry-run` | Show the plan only |
| `--agents codex` | Set up named agents |
| `--print codex` | Print manual steps |
| --- | --- |
| `--yes` | Skip prompts in scripts |
| `--json` | Print JSON on stdout |
| `--repair` | Repair broken entries |
| `--remove` | Restore touched files |

See: [Doctor](https://contextmode.ai/docs/engine/doctor)

## Sandbox and index

### Runtimes

| Language | Runtime |
| --- | --- |
| `shell` | `sh` (Git Bash on Windows) |
| `powershell` | `pwsh` or `powershell.exe` |
| `javascript`, `typescript` | `node` |
| `python` | `python3`, then `python` |
| Any other | A runtime on `PATH` |

Code runs as you, in your project, with your agent's permission prompts still in place. The timeout defaults to 10 minutes (600,000 ms); set `background` for servers and watchers.

See: [Sandbox](https://contextmode.ai/docs/engine/sandbox)

### Chunks and storage

| Path | Content |
| --- | --- |
| `~/.context-mode/projects/<key>/context.db` | One SQLite FTS5 index per project |
| `~/.context-mode/backups/` | Files setup touched |
| `~/.context-mode/reports/` | Doctor reports |

Items are cut into chunks of at most 4,096 B; Markdown chunks stay inside one heading section. Worktrees of one repo share the database.

See: [Search and indexing](https://contextmode.ai/docs/engine/search)

### Search scopes

```js
ctx_search({queries: ["timeout"], scope: "project"})
```
<!-- {: data-highlight='scope: "project"'} -->

#### Scopes

| Scope | Searches |
| --- | --- |
| `session` | This session only |
| `worktree` | This worktree, all sessions (default) |
| `project` | Every worktree of this project |

`source` narrows to one label, `sort: "timeline"` lists oldest first, and `after` pages through that order.

See: [Search and indexing](https://contextmode.ai/docs/engine/search)

## Privacy and limits

### Network use

- Install or update fetches the package from the agent's store or npm.
- Doctor's version check runs `git ls-remote` with a 10 s cap; offline it prints `unknown`.
- `ctx_index` fetches a URL when asked, blocking private and link-local addresses.
- `ctx_execute` runs code as you, with your network.

No usage data leaves the machine; only the agent talks to a model.

See: [Privacy](https://contextmode.ai/docs/engine/privacy)

### Retention

```text
~/.context-mode/projects/<key>/context.db
```

#### Limits

| Limit | Value |
| --- | --- |
| **Indexed item with no reads** | 30 days |
| **Indexed output per project** | 500 MB |
| **Project closed in every agent** | 14 days |
| **Session log** | Until purged |

Cleanup runs while every agent has the project closed.

See: [Privacy](https://contextmode.ai/docs/engine/privacy)

### Delete data

```js
ctx_purge({source: "nested/notes.md"})
```
<!-- {: data-highlight="ctx_purge"} -->

Each call deletes exactly one session, one source, or the whole project from this database.

See: [Privacy](https://contextmode.ai/docs/engine/privacy)

## Also see

<!-- {: .-one-column} -->

- [Claude Code MCP cheatsheet](./claude-code-mcp)
- [Copilot CLI MCP cheatsheet](./copilot-cli-mcp)
- [Gemini CLI MCP cheatsheet](./gemini-cli-mcp)
