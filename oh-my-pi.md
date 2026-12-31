---
title: Oh My Pi
seo_title: Oh My Pi (omp) cheatsheet — commands, keys, sessions, MCP
description: "omp commands, keybindings, slash commands and session flags for the Oh My Pi coding agent."
subtitle: Terminal coding agent
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
created_at: 2026-12-07
updated: 2027-01-01
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
tier: t1
fragments:
  - "omp"
  - "omp -p"
  - "omp -c"
  - "omp -r"
  - "/goal"
  - "omp --model opus"
  - "omp --profile"
  - "/compact"
  - "/commit"
  - "/plan"
  - "/mcp add"
  - "/tree"
  - "Ctrl+P"
  - "Shift+Tab"
  - "Ctrl+O"
  - "Esc"
  - "/vibe"
  - "/advisor"
  - "/omfg"
keywords:
  - AI coding agent
  - omp CLI
  - Slash commands
  - Keybindings
  - MCP servers
intro: |
  [Oh My Pi](https://github.com/can1357/oh-my-pi) (`omp`) is a terminal coding agent that edits code and keeps resumable sessions. This reference covers commands, keys, modes and configuration.
links:
  - title: omp documentation
    url: https://omp.sh/docs
  - title: GitHub repository
    url: https://github.com/can1357/oh-my-pi
---

## Commands

### Start a session

```bash
omp
omp "List all .ts files in src/"
omp @prompt.md @image.png "What does this screenshot show?"
```
<!-- {: data-highlight="omp"} -->

The first launch opens a setup wizard for sign-in, model, glyphs, layout and theme.

See: [Quickstart](https://omp.sh/docs/quickstart)

### Keys to remember

| Key              | Action                         |
| ---------------- | ------------------------------ |
| `Enter`          | Send the prompt                |
| `Esc`            | Interrupt the running turn     |
| `Ctrl+P`         | Cycle role models              |
| `Shift+Tab`      | Cycle thinking level           |
| `Ctrl+Q`         | Queue a follow-up message      |
| `Ctrl+D`         | Quit on an empty prompt        |

<!-- {: .-shortcuts} -->

See: [Keybindings](https://omp.sh/docs/keybindings)

### One-shot prompt

```bash
omp -p "Summarize the last commit"
```
<!-- {: data-highlight="-p"} -->

Print mode answers once, then exits without the interactive UI.

See: [Headless & CI](https://omp.sh/docs/headless)

### Review changes

#### Review

```text
/git
```
<!-- {: data-highlight="/git"} -->

#### Commit

```text
/commit
```
<!-- {: data-highlight="/commit"} -->

`/commit` commits only the lines this session and its subagents changed.

See: [Commits & git](https://omp.sh/docs/commit)

### Exit and resume

![omp -c resumes the latest session, omp -r opens the resume picker with Tab for all projects, and forking from the saved JSONL transcript starts a new session](/assets/illustrations/omp-session-tree.svg "Every route out of a session lands somewhere different.")
<!-- {: .-figure } -->

#### Exit

```text
/exit
```
<!-- {: data-highlight="/exit"} -->

#### Latest session

```bash
omp -c
```
<!-- {: data-highlight="-c"} -->

#### Session picker

```bash
omp -r
```
<!-- {: data-highlight="-r"} -->

Press `Tab` in the picker to search sessions from every project.

See: [Sessions](https://omp.sh/docs/sessions)

## Shell commands

### Pipe input

```bash
git diff | omp -p "review this"
```
<!-- {: data-highlight="| omp"} -->

Piped input becomes prompt text and selects print mode.

See: [CLI reference](https://omp.sh/docs/cli)

### Attach files

```bash
omp @notes.md @shot.png "Explain this"
```
<!-- {: data-highlight="@notes.md"} -->

`@path` prefixes attach a file or image to the first message.

See: [CLI reference](https://omp.sh/docs/cli)

### Pick a model

```bash
omp --model opus "Refactor this module"
omp --model openai/gpt-5.2 "Review this"
```
<!-- {: data-highlight="--model"} -->

A bare name is fuzzy-matched; a `provider/id` pair must be exact.

See: [Models & roles](https://omp.sh/docs/roles)

### Set the workspace

```bash
omp --cwd ../api "Fix the failing test"
omp --add-dir ../shared "Check both packages"
```
<!-- {: data-highlight="--cwd; --add-dir"} -->

See: [CLI reference](https://omp.sh/docs/cli)

### Output modes

```bash
omp --mode json -p "list failing tests"
omp acp
```
<!-- {: data-highlight="--mode"} -->

`text` is the default; `json`, `rpc`, `rpc-ui` and `acp` are also available.

See: [Editors (ACP)](https://omp.sh/docs/acp)

## Setup

### Install

#### macOS or Linux

```bash
curl -fsSL https://omp.sh/install | sh
```

#### Windows

```powershell
irm https://omp.sh/install.ps1 | iex
```

#### Verify

```bash
omp --version
```

#### Output

```text
omp/19.8.14
```

See: [Install](https://omp.sh/docs/install)

### Sign in

```bash
omp login
omp models
```
<!-- {: data-highlight="omp login"} -->

The first launch runs a wizard for providers, model, glyphs and theme; `/setup` reopens it.

See: [Quickstart](https://omp.sh/docs/quickstart)

## Sessions

### Continue and resume

| Command       | Action                         |
| ------------- | ------------------------------ |
| `omp -c`      | Continue the latest session    |
| `omp -r`      | Open the resume picker         |
| `omp -r 1a2b` | Resume by ID prefix            |
| `/new`        | Start a new session            |

See: [Sessions](https://omp.sh/docs/sessions)

### Fork and restore

```bash
omp --fork ./session.jsonl
omp --restore ~/.omp/agent/sessions/--path--/session.jsonl
```
<!-- {: data-highlight="--fork; --restore"} -->

`--restore` also picks up the interrupted turn and its running subagents.

See: [Sessions](https://omp.sh/docs/sessions)

### Session tree

```text
/tree
/branch
```
<!-- {: data-highlight="/tree; /branch"} -->

`/tree` jumps between turns; `/branch` rewinds this session in place.

See: [Session tree](https://omp.sh/docs/session-tree)

### Name and pin

```text
/rename Checkout timeout
/pin
```
<!-- {: data-highlight="/rename; /pin"} -->

Pins keep a session at the top of the resume picker.

See: [Sessions](https://omp.sh/docs/sessions)

### Move into a worktree

```text
/wt fix/login
```
<!-- {: data-highlight="/wt"} -->

`/wt` moves the session and its uncommitted changes into a new worktree.

See: [Sessions](https://omp.sh/docs/sessions)

### Ephemeral runs

```bash
omp --no-session -p "explain this file"
```
<!-- {: data-highlight="--no-session"} -->

Nothing is saved, so resume and fork flags have no session to open.

See: [CLI reference](https://omp.sh/docs/cli)

## Keybindings

### Send and steer

| Key         | Action                        |
| ----------- | ----------------------------- |
| `Esc` `Esc` | Rewind on an empty prompt     |
| `F5`        | Retry the last failed turn    |
| `Ctrl+C`    | Clear the prompt; quit again  |
| `Ctrl+Z`    | Suspend omp; resume with `fg` |

<!-- {: .-shortcuts} -->

See: [Keybindings](https://omp.sh/docs/keybindings)

### Models and thinking

| Key            | Action                       |
| -------------- | ---------------------------- |
| `Ctrl+P`       | Cycle role models forward    |
| `Alt+P`        | Pick a model for this run    |
| `Alt+M`        | Assign models to roles       |
| `Shift+Tab`    | Cycle thinking level         |
| `Alt+Shift+P`  | Toggle plan mode             |

<!-- {: .-shortcuts} -->

See: [Keybindings](https://omp.sh/docs/keybindings)

### Tool output

![Ctrl+O expands a compact tool card into the full tool result, and Ctrl+Shift+O cycles concise, detailed and hidden levels](/assets/illustrations/omp-tool-output.svg "Ctrl+O expands a tool call; Ctrl+Shift+O cycles detail.")
<!-- {: .-figure } -->

| Key            | Action                        |
| -------------- | ----------------------------- |
| `Ctrl+O`       | Expand or collapse tool output|
| `Ctrl+Shift+O` | Cycle tool detail level       |
| `Alt+O`        | Tag transcript links          |

<!-- {: .-shortcuts} -->

See: [Keybindings](https://omp.sh/docs/keybindings)

### Type a shortcut

| Prefix | Action                         |
| ------ | ------------------------------ |
| `/`    | Open the slash command menu    |
| `!`    | Run a shell command            |
| `$`    | Evaluate Python               |
| `#123` | Reference a GitHub issue       |

See: [Keybindings](https://omp.sh/docs/keybindings)

### Remap keys

```yaml
app.plan.toggle: f7
app.message.followUp: [ctrl+q, f6]
app.history.search: []
```
<!-- {: data-highlight="app.plan.toggle; app.message.followUp; app.history.search"} -->

Save this as `~/.omp/agent/keybindings.yml`. A remap replaces the defaults for that ID; restart omp, then run `/hotkeys`.

See: [Keybindings](https://omp.sh/docs/keybindings)

## In-session commands

### Context and compaction

```text
/context
/compact focus on the failing test
```
<!-- {: data-highlight="/context; /compact"} -->

See: [Context & compaction](https://omp.sh/docs/context)

### Plan mode

```text
/plan
```
<!-- {: data-highlight="/plan"} -->

Plan mode waits for approval before edits. `Alt+Shift+P` toggles it; `omp --plan-yolo` auto-approves the first plan.

See: [Plan mode](https://omp.sh/docs/plan)

### Subagents and todos

```text
/hub
/todo
```
<!-- {: data-highlight="/hub; /todo"} -->

`/hub` shows live and finished subagents; `/todo` tracks the current plan.

See: [Subagents](https://omp.sh/docs/subagents)

### MCP servers

```text
/mcp add github --scope project
/mcp test github
```
<!-- {: data-highlight="/mcp add"} -->

`/mcp add` opens a setup wizard when no server command is given.

See: [MCP servers](https://omp.sh/docs/mcp)

### Plugins and skills

```bash
omp plugin install my-plugin
omp skill install @alice/pdf-tools
```
<!-- {: data-highlight="omp plugin install; omp skill install"} -->

Plugins extend tools and commands; skills add reusable workflows.

See: [Plugins](https://omp.sh/docs/plugins)

### Settings and diagnostics

```text
/settings
/hotkeys
/extensions
```
<!-- {: data-highlight="/settings; /hotkeys; /extensions"} -->

See: [Settings](https://omp.sh/docs/settings)

## Distinctive workflows

### Direct parallel workers

```text
/vibe
```
<!-- {: data-highlight="/vibe"} -->

The session becomes a director; `fast` and `good` workers keep their own conversations. Give each worker separate files.

See: [Vibe mode](https://omp.sh/docs/vibe)

### Add an advisor

```text
/advisor on
/advisor status
```
<!-- {: data-highlight="/advisor on"} -->

A second model reviews each step and returns `nit`, `concern` or `blocker` notes. Put priorities in `WATCHDOG.md`.

See: [Advisor](https://omp.sh/docs/advisor)

### Catch mistakes mid-stream

#### Rule file

```md
---
description: Block force pushes
condition: 'git push.*--force(?!-with-lease)'
scope: tool:bash
---
Do not force-push; use --force-with-lease.
```
<!-- {: data-highlight="condition"} -->

#### Test it

```bash
omp ttsr test --rule .omp/rules/no-force-push.md \
  --source tool --tool bash 'git push origin main --force'
```

#### Output

```text
TTSR test — source=tool:bash agent=main snippet=28b
  "git push origin main --force"

Triggered (1)
```

Time-traveling stream rules stop matching output and hand the model a correction before a tool call runs.

See: [Stream rules](https://omp.sh/docs/ttsr)

### Work toward a goal

```text
/goal Ship the importer fix
/loop 3 Run the integration suite
```
<!-- {: data-highlight="/goal; /loop"} -->

Goal mode keeps working toward an objective; loop mode repeats the next prompt until a count, duration or shell condition stops it.

See: [Goals & loops](https://omp.sh/docs/goal)

### Share a live session

```text
/collab start
/join <link>
```
<!-- {: data-highlight="/collab start; /join"} -->

A host shares screen and chat; guests can prompt and read the transcript. `/collab view` shares a read-only link.

See: [Collab & streaming](https://omp.sh/docs/collab)

## Configuration

### Profiles

```bash
omp --profile work
omp --profile work --alias omp-work
```
<!-- {: data-highlight="--profile"} -->

Profiles isolate sign-ins, sessions, settings and caches.

See: [CLI reference](https://omp.sh/docs/cli)

### Config

```bash
omp config list
omp config set autoResume true
omp config get autoResume
```
<!-- {: data-highlight="omp config"} -->

#### Output

```text
true
```

See: [Settings](https://omp.sh/docs/settings)

### Discovery flags

```bash
omp --no-context-files
omp --no-rules
omp --no-skills
```
<!-- {: data-highlight="--no-context-files; --no-rules; --no-skills"} -->

Use these to isolate a run from project instructions and learned skills.

See: [Context files](https://omp.sh/docs/context-files)

### Approvals

```bash
omp --approval-mode write
omp --auto-approve
```
<!-- {: data-highlight="--approval-mode; --auto-approve"} -->

`write` auto-approves edits and asks before shell commands; `--auto-approve` accepts every tool call.

See: [Tool approvals](https://omp.sh/docs/approvals)

## Automation

### Cost and time limits

```bash
omp -p "run the checks" --max-time 10m --max-cost 2
```
<!-- {: data-highlight="--max-time; --max-cost"} -->

Print mode exits with status `3` when the cost limit is reached.

See: [Speed, usage & cost](https://omp.sh/docs/usage)

### Export a session

```bash
omp --export ./session.jsonl out.html
```
<!-- {: data-highlight="--export"} -->

HTML exports are read-only and cannot be resumed.

See: [Sessions](https://omp.sh/docs/sessions)
