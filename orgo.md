---
title: Orgo
subtitle: Cloud computers for AI agents
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
tier: t1
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, orgo Python 0.0.47, Orgo API 2.0.0."
fragments:
  - "orgo init"
  - "orgo computers"
  - "orgo ssh agent-1"
  - "orgo agent"
  - "orgo run"
  - "orgo handoff"
  - "--computer"
  - "--template"
  - "--hourly"
  - "--ends-in-hours"
  - "ends_in_hours"
  - "sk_live_..."
  - "ORGO_API_KEY"
  - "/api/computers"
  - "/screenshot"
  - "orgo-mcp-server"
  - "orgo login"
keywords: [Orgo, Orgo CLI, Orgo API, cloud computer, AI agents, computer use]
intro: |
  [Orgo](https://www.orgo.ai/) gives AI agents cloud computers (Linux, Windows, macOS, Android, or iPhone) driven by CLI, HTTP API, or MCP (Model Context Protocol).
links:
  - title: Orgo documentation
    url: https://docs.orgo.ai/
  - title: CLI guide
    url: https://docs.orgo.ai/guides/cli
  - title: API reference
    url: https://docs.orgo.ai/api-reference/introduction
  - title: MCP guide
    url: https://docs.orgo.ai/guides/mcp
---

## Quick start
<!-- {: .-three-column} -->

### Install

```bash
curl -fsSL https://orgo.ai/install.sh \
  | bash
```

The script bundles Node in `~/.orgo/node`; `npm install -g orgo` needs Node 20+. `npx -y orgo@latest init` skips installing.

See: [CLI guide](https://docs.orgo.ai/guides/cli)

### Launch a computer

```bash
orgo init
```
<!-- {: data-highlight="orgo init"} -->

Signs in, picks a workspace, and launches a Medium Linux computer billed hourly from account credit or your paid plan. `--trial` deletes it after an hour.

See: [Quickstart](https://docs.orgo.ai/quickstart)

### Sign in

```bash
orgo login
```
<!-- {: data-highlight="orgo login"} -->

Signs in without launching; device approval saves a key in `~/.orgo/credentials.json`. `--no-open` prints the URL instead.

See: [CLI guide](https://docs.orgo.ai/guides/cli)

### Shell in

```bash
orgo ssh agent-1
```
<!-- {: data-highlight="orgo ssh"} -->

Opens a WebSocket terminal in `/root/Desktop`; `--cwd` starts elsewhere. Type `~.` or double `Ctrl+C` to disconnect, `Ctrl+D` to exit.

See: [CLI guide](https://docs.orgo.ai/guides/cli#ssh)

### Run an agent

```bash
orgo agent --computer agent-1
```
<!-- {: data-highlight="orgo agent"} -->

#### Slash commands

| Command | Action |
| --- | --- |
| `/help` | List slash commands |
| `/computer` | Switch the agent's computer |
| `/model` | Switch models |
| `/sessions` | List saved sessions |
| `/resume` | Resume a prior session |
| --- | --- |
| `/compact` | Summarize older turns |
| `/usage` | Token usage for this session |
| `/screenshot` | Save the live screenshot |
| `/save <name>` | Set the session title |

Sessions auto-save under `~/.orgo/sessions/`. `--model` defaults to `claude-sonnet-5`.

See: [CLI guide](https://docs.orgo.ai/guides/cli#agent-tui)

### Resume a session

```bash
orgo resume
```
<!-- {: data-highlight="orgo resume"} -->

Reopens the saved-session picker; pass an id to jump straight in. `orgo sessions` lists what is saved under `~/.orgo/sessions/`.

See: [CLI guide](https://docs.orgo.ai/guides/cli#agent-tui)

### See the screen

```bash
orgo computers view agent-1
```
<!-- {: data-highlight="orgo computers view"} -->

Draws the screen in your terminal. To save a PNG instead, run `orgo computers screenshot agent-1 -o shot.png`.

See: [CLI guide](https://docs.orgo.ai/guides/cli)

## The computer

### What you get

![An Orgo computer is a full desktop: a screen you screenshot and click, a shell for bash and Python, and a disk that survives stops](/assets/illustrations/orgo-computer.svg "A desktop VM you drive over the API, not a container.")
<!-- {: .-figure } -->

- **Desktop** A live display (`1280x720x24`; macOS `1920x1080x24`) driven by screenshot, click, type, and key calls.
- **Shell** One-shot `bash` and Python `exec` endpoints, plus `orgo ssh`.
- **Disk** Files and installed apps survive stop, start, resize, and clone.
- **Network** Public HTTPS URLs for ports your app listens on at `0.0.0.0`.
<!-- {: .-term-tiles} -->

Its UUID (`$ID`) is the handle that outlives stops, moves, and resizes.

See: [Introduction](https://docs.orgo.ai/introduction)

### Lifecycle

![A computer moves from creating to running; stop leaves it frozen with disk only, start cold-boots it, suspend keeps memory, resume wakes it, and delete ends it](/assets/illustrations/orgo-lifecycle.svg "Stop keeps the disk; suspend keeps memory too. Delete is forever.")
<!-- {: .-figure } -->

#### Stop

```bash
orgo computers stop agent-1
```
<!-- {: data-highlight="orgo computers stop"} -->

#### Start

```bash
orgo computers start agent-1
```
<!-- {: data-highlight="orgo computers start"} -->

#### Restart

```bash
orgo computers restart agent-1
```
<!-- {: data-highlight="orgo computers restart"} -->

`stop` archives the disk; `start` cold-boots with a new `instance_id`; `restart` reboots in place. `suspend` (below) saves memory too on paid-plan Linux computers; `delete` is permanent.

See: [Stop](https://docs.orgo.ai/api-reference/computers/stop), [Start](https://docs.orgo.ai/api-reference/computers/start), [Restart](https://docs.orgo.ai/api-reference/computers/restart), [Delete](https://docs.orgo.ai/api-reference/computers/delete)

### How a request flows

![CLI, SDK, and MCP clients all call the Orgo API, which runs actions on the computer and returns their result](/assets/illustrations/orgo-request-flow.svg "Every client speaks the same API; the computer does the work.")
<!-- {: .-figure } -->

```bash
ID=your-computer-id
curl -X POST https://www.orgo.ai/api/computers/$ID/bash \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"command": "uname -a"}'
```
<!-- {: data-highlight="https://www.orgo.ai/api"} -->

Every client (CLI, SDK, MCP) calls `https://www.orgo.ai/api` with a Bearer key. Export `ORGO_API_KEY` first (see [API keys](#api-keys)); `/api/v1` is the OpenAI-compatible agent endpoint.

See: [API reference](https://docs.orgo.ai/api-reference/introduction)

### Suspend and resume

#### Suspend

```bash
curl -X POST https://www.orgo.ai/api/computers/$ID/suspend \
  -H "Authorization: Bearer $ORGO_API_KEY"
```
<!-- {: data-highlight="/suspend"} -->

#### Resume

```bash
curl -X POST https://www.orgo.ai/api/computers/$ID/resume \
  -H "Authorization: Bearer $ORGO_API_KEY"
```
<!-- {: data-highlight="/resume"} -->

`suspend` saves memory and disk, so windows survive; `resume` wakes in seconds or ~1 minute from storage. Paid-plan Linux without GPU; hourly computers answer `409 HOURLY_USE_STOP`.

See: [Suspend](https://docs.orgo.ai/api-reference/computers/suspend), [Resume](https://docs.orgo.ai/api-reference/computers/resume)

## Drive the screen

### Screenshot

#### CLI

```bash
orgo computers screenshot agent-1 \
  -o shot.png
```
<!-- {: data-highlight="orgo computers screenshot"} -->

#### API

```bash
URL=https://www.orgo.ai/api/computers/$ID/screenshot
curl "$URL?response_format=binary&format=png" \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -o shot.png
```
<!-- {: data-highlight="response_format=binary"} -->

`binary` returns PNG bytes; `base64` returns JSON with `image`, `width`, `height`. Omit `response_format` for a stored path; workspace-scoped keys can't fetch it.

See: [Screenshot](https://docs.orgo.ai/api-reference/computers/screenshot)

### Click and type

#### Click

```bash
orgo computers click agent-1 \
  --x 640 --y 400 --double
```
<!-- {: data-highlight="orgo computers click"} -->

#### Type

```bash
orgo computers type agent-1 --text "Hello"
```
<!-- {: data-highlight="orgo computers type"} -->

Coordinates are pixels from the screenshot's top-left. `--right` right-clicks; the API also takes `modifiers` and `repeat`, which cannot combine with each other.

See: [Click](https://docs.orgo.ai/api-reference/computers/click), [Type](https://docs.orgo.ai/api-reference/computers/type)

### Key names

| Key | Action |
| --- | --- |
| `Return` | Enter |
| `Tab` | Tab |
| `Escape` | Escape |
| `BackSpace` | Backspace |
| `Delete` | Forward delete |
| `space` | Space bar |
| --- | --- |
| `Up` `Down` `Left` `Right` | Arrow keys |
| `Home` `End` | Line start and end |
| `Page_Up` `Page_Down` | Page up and down |
| `F1`–`F12` | Function keys |
| --- | --- |
| `ctrl+c` | Copy |
| `ctrl+v` | Paste |
| `ctrl+a` | Select all |
| `ctrl+s` | Save |
| `alt+Tab` | Switch windows |
| `ctrl+shift+t` | Reopen closed tab |
<!-- {: .-shortcuts} -->

Names are X11 keysyms (`Return`, not `Enter`) for the API; the CLI also accepts `Enter`. Join chords with `+`; modifiers are `ctrl`, `alt`, `shift`, and `super`.

See: [Key reference](https://docs.orgo.ai/api-reference/computers/key)

### Shell and Python

#### Shell

```bash
orgo computers bash agent-1 -c "ls -la"
```
<!-- {: data-highlight="orgo computers bash"} -->

#### Python

```bash
orgo computers exec agent-1 --code "print(2+2)"
```
<!-- {: data-highlight="orgo computers exec"} -->

`bash` runs one shell command and returns `output` plus `exit_code`; pipe via stdin for longer scripts. `exec` starts a fresh Python interpreter each call.

See: [Bash](https://docs.orgo.ai/api-reference/computers/bash), [Python exec](https://docs.orgo.ai/api-reference/computers/exec)

### Scroll and drag

#### Scroll

```bash
curl -X POST https://www.orgo.ai/api/computers/$ID/scroll \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"x": 640, "y": 400, "direction": "down",
       "amount": 3}'
```
<!-- {: data-highlight="/scroll"} -->

#### Drag

```bash
curl -X POST https://www.orgo.ai/api/computers/$ID/drag \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"start_x": 100, "start_y": 100,
       "end_x": 300, "end_y": 200}'
```
<!-- {: data-highlight="/drag"} -->

`scroll` moves the pointer to `x`, `y` first; `drag` holds the left button from `start_x`, `start_y` to `end_x`, `end_y`. Both are API-only.

See: [Scroll](https://docs.orgo.ai/api-reference/computers/scroll), [Drag](https://docs.orgo.ai/api-reference/computers/drag)

## Agent runs

### Chat completions

![An Orgo chat completion takes a task, screenshots the computer, lets the model decide, runs an action like click or bash, and repeats until it returns a final message](/assets/illustrations/orgo-agent-loop.svg "Each turn is a screenshot, a decision, and an action, repeated until the task is done.")
<!-- {: .-figure } -->

```bash
curl https://www.orgo.ai/api/v1/chat/completions \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "computer_id": "'"$ID"'",
    "messages": [{"role": "user", "content": "Open Chrome"}]
  }'
```
<!-- {: data-highlight="computer_id"} -->

Send a task and a `computer_id`; the agent screenshots, clicks, types, and runs commands until done. Omit `model` for the default.

See: [Create chat completion](https://docs.orgo.ai/api-reference/chat/completions)

### OpenAI SDK

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://www.orgo.ai/api/v1",
    api_key=os.environ["ORGO_API_KEY"],
)
response = client.chat.completions.create(
    model="orgo-agent",
    messages=[{"role": "user", "content": "Open Chrome"}],
    extra_body={"computer_id": os.environ["COMPUTER_ID"]},
)
print(response.choices[0].message.content)
```
<!-- {: data-highlight="base_url"} -->

Point any OpenAI SDK at `https://www.orgo.ai/api/v1` and pass `computer_id` in `extra_body`. Streaming, `max_steps`, and `thread_id` are supported.

See: [Create chat completion](https://docs.orgo.ai/api-reference/chat/completions)

### Models and keys

#### Models

| Model | Notes |
| --- | --- |
| `orgo-agent` | Computer Use; default except Android |
| `orgo-agent-opus-5.5` | Same engine on Claude Opus 5.5 |
| `claude-sonnet-5` | Default on Android computers |
| `claude-opus-5.5` | Claude Opus 5.5 |
| `claude-opus-5` | Claude Opus 5 |
| `claude-opus-4.8`, `claude-sonnet-4.6`, `claude-opus-4.6` | Older Claude models |
<!-- {: .-headers} -->

#### Bring your own key

| Header | Pays for |
| --- | --- |
| `X-OpenAI-Key` | `orgo-agent` on your OpenAI account |
| `X-Anthropic-Key` | Claude models and `orgo-agent-opus-5.5` |
<!-- {: .-headers} -->

With no `model`, `orgo-agent` runs (Claude on Android, or with only `X-Anthropic-Key`). `max_steps` runs 250–500; `stream: true` streams.

See: [Models](https://docs.orgo.ai/guides/models)

### Threads

```bash
curl "https://www.orgo.ai/api/v1/threads?computer_id=$ID" \
  -H "Authorization: Bearer $ORGO_API_KEY"
```
<!-- {: data-highlight="/v1/threads"} -->

Pass `thread_id` to record a turn, or read `orgo.thread_id` from the response (`X-Thread-Id` when streaming). The server never replays stored messages; resend the full transcript.

See: [Threads](https://docs.orgo.ai/api-reference/chat/threads)

## Automate it

### One-shot run

```bash
orgo run "open chrome and list tabs" \
  --computer agent-1 --json
```
<!-- {: data-highlight="orgo run"} -->

Streams steps to `stdout`; `--json` returns one object with `text`, `tool_calls`, `tool_results`, `errors`, `usage`, and `computer`. `--model` defaults to `claude-sonnet-5`.

See: [CLI guide](https://docs.orgo.ai/guides/cli#one-shot-run)

### Hand off a job

```bash
orgo handoff start --computer agent-1 \
  --instruction "check the inbox" \
  --read-only
```
<!-- {: data-highlight="orgo handoff start"} -->

The job keeps running after exit. `status <id>` checks progress, `cancel <id>` stops it; `--read-only` reports without changes. `--spend-cap` caps spend per item, `--spend-run-cap` the run.

See: [CLI guide](https://docs.orgo.ai/guides/cli#hand-off-a-job)

### Templates

#### By name

```bash
orgo templates run hermes-agent --name hermes
```
<!-- {: data-highlight="orgo templates run"} -->

#### By ref

```bash
orgo computers create --name app \
  --template system/coding@1.0.4
```
<!-- {: data-highlight="--template"} -->

`orgo templates list` shows yours and curated ones. Templates bake setup into a golden snapshot; publishing or building your own needs a Scale plan.

See: [Templates](https://docs.orgo.ai/guides/templates/introduction)

### Files

#### Upload

```bash
orgo files upload ./data.csv
```
<!-- {: data-highlight="orgo files upload"} -->

#### Export

```bash
orgo files export --computer agent-1 \
  --path /root/Desktop/report.csv
```
<!-- {: data-highlight="orgo files export"} -->

Uploads (10 MB cap) land in the workspace and push to running computers; `export` pulls a file off one into workspace storage.

See: [CLI guide](https://docs.orgo.ai/guides/cli#files-and-secrets)

### Secrets

```bash
orgo secrets set OPENAI_API_KEY
```
<!-- {: data-highlight="orgo secrets set"} -->

Secrets are encrypted, write-only, and loaded by templates that declare them; `list` shows names only and `delete` removes one.

See: [CLI guide](https://docs.orgo.ai/guides/cli#files-and-secrets)

### Environment

| Variable | Effect |
| --- | --- |
| `ORGO_API_KEY` | Use this key instead of `~/.orgo/credentials.json` |
| `ORGO_API_BASE_URL` | Point at another API host |
| `ORGO_PROFILE` | Credential profile to read |
| `ORGO_JSON=1` | Force JSON output everywhere |
| `ORGO_NO_COLOR=1` | Disable ANSI colors |
<!-- {: .-headers} -->

See: [CLI guide](https://docs.orgo.ai/guides/cli#environment)

## Computers and workspaces

### Create with the API

```bash
WS=your-workspace-id
curl -X POST https://www.orgo.ai/api/computers \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"workspace_id": "'"$WS"'", "name": "agent-1"}'
```
<!-- {: data-highlight="/api/computers"} -->

Returns `201` with `status: running`; poll `GET /computers/{id}` if `creating`. Body fields: `ram`, `cpu`, `os` (`windows`, `macos`, `android`, `ios`), `region`, `template_ref`, `ends_in_hours`.

See: [Create computer](https://docs.orgo.ai/api-reference/computers/create)

### Sizes and regions

#### Sizes

| Size | vCPU | RAM | For |
| --- | --- | --- | --- |
| **Small** | 0.5 | 4 GB | Light, always-on agents |
| **Medium** | 2 | 8 GB | Dashboard and hourly default |
| **Large** | 4 | 16 GB | Development and browser automation |
| **XL** | 6 | 32 GB | Largest you can create alone |
| **2XL** | 8 | 64 GB | Set up on request |
<!-- {: .-headers} -->

#### Regions

| Region | Runs in |
| --- | --- |
| `us` | US cities (default) |
| `eu` | Europe |
| `apac` | Asia Pacific |
| `lon`, `syd`, `nyc` | One city by code |
<!-- {: .-headers} -->

`orgo init` and hourly launches default to Medium; API creates omitting `ram` and `cpu` get 4 GB and 1 vCPU. Free accounts get one Medium hourly.

See: [Computer sizes](https://docs.orgo.ai/guides/instance-types), [Locations](https://docs.orgo.ai/guides/computer-locations)

### End times

#### Launch with an end

```bash
orgo init --ends-in-hours 4
```
<!-- {: data-highlight="--ends-in-hours"} -->

#### Clear the end

```bash
curl -X PATCH https://www.orgo.ai/api/computers/$ID \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ends_at": null}'
```
<!-- {: data-highlight="ends_at"} -->

A computer with an end time runs 1–720 hours (Linux and Windows only), then is deleted whether running or stopped. Send `ends_at: null` to keep it.

See: [End times](https://docs.orgo.ai/guides/computer-ends)

### Workspaces

#### Create

```bash
orgo workspaces create project-x
```
<!-- {: data-highlight="orgo workspaces create"} -->

#### Switch

```bash
orgo workspaces use project-x
```
<!-- {: data-highlight="orgo workspaces use"} -->

`orgo workspaces current` prints the active one. Workspaces group computers, secrets, and keys. Computer commands work across all workspaces; `use` sets the default `--workspace` overrides.

See: [Workspaces](https://docs.orgo.ai/guides/workspaces-and-clients)

### API keys

```bash
orgo api-keys create --name ci \
  --workspace project-x
```
<!-- {: data-highlight="orgo api-keys create"} -->

Keys start with `sk_live_` and are shown once. Send them as `Authorization: Bearer $ORGO_API_KEY`; a workspace-scoped key reaches only that workspace.

See: [Authentication](https://docs.orgo.ai/api-reference/authentication)

## Remote access

### SSH from your terminal (Linux)

```bash
curl -X POST https://www.orgo.ai/api/computers/$ID/ssh \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"public_key\": \"$(cat ~/.ssh/id_ed25519.pub)\"}"
```
<!-- {: data-highlight="/ssh"} -->

Unlike `orgo ssh`'s WebSocket, this is a real SSH server: `GET` returns `ipv4_host`, `ipv4_port`, and `ssh_user` (`root`); connect on that port, never 22. Restart if `requires_restart`.

See: [SSH guide](https://docs.orgo.ai/guides/ssh)

### Public URLs

```bash
curl -X POST https://www.orgo.ai/api/computers/$ID/public-urls \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"port": 3000, "name": "cool-thing"}'
```
<!-- {: data-highlight="/public-urls"} -->

The app must listen on `0.0.0.0`; Orgo adds a suffix and returns a URL like `https://cool-thing-x7k2.orgo.dev`. `PATCH /computers/{id}/public-urls/{urlId}` with a `password` to gate it.

See: [Public URLs](https://docs.orgo.ai/guides/public-urls)

### MCP server

```bash
claude mcp add --transport http orgo \
  https://www.orgo.ai/mcp
```
<!-- {: data-highlight="https://www.orgo.ai/mcp"} -->

MCP exposes Orgo computers as tools to any AI client. OAuth opens in your browser; for scripts, run `npx -y orgo-mcp-server` with `ORGO_API_KEY`.

See: [MCP](https://docs.orgo.ai/guides/mcp)

## Also see

- [Claude Code cheatsheet](./claude-code)
- [Paseo CLI cheatsheet](./paseo-cli)
- [Hermes CLI cheatsheet](./hermes-cli)
- [Weave Router cheatsheet](./weave-router)
- [OpenAI API cheatsheet](./openai-api)
- [Chrome DevTools MCP cheatsheet](./chrome-devtools-mcp)
