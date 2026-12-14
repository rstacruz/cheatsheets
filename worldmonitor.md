---
title: World Monitor
subtitle: Global intelligence dashboard
logo: { set: icon-park-outline, name: dashboard }
category: Apps
keywords:
  - worldmonitor
  - worldmonitor cli
  - worldmonitor mcp
  - world monitor api
created_at: 2026-12-14
updated: 2026-12-14
tier: t1
last_verified_at: 2026-12-14
last_verified_with: "worldmonitor 0.2.2, World Monitor 2.11.11."
fragments:
  - "worldmonitor"
  - "--jmespath"
  - "npx worldmonitor"
  - "--api-key"
  - "country IR"
  - "get_sources"
  - "min_severity"
  - "asset_class"
  - "list cyber"
  - "worldmonitor-sdk"
  - "get_market_data"
  - "providerCount"
  - "mcp-remote"
intro: |
  World Monitor is a real-time global intelligence dashboard with a terminal app, a CLI, a REST API, and an MCP server.
links:
  - title: CLI documentation
    url: https://www.worldmonitor.app/docs/cli
  - title: MCP overview
    url: https://www.worldmonitor.app/docs/mcp-overview
  - title: API reference
    url: https://www.worldmonitor.app/docs/api-reference
  - title: GitHub repository
    url: https://github.com/koala73/worldmonitor
---

## Installing

### Install the CLI

```bash
npm install -g worldmonitor
worldmonitor --version
# 0.2.2
```

Installs the `worldmonitor` command (alias `wm`); on macOS and Linux, `brew install worldmonitor` works too.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

### Run without installing

```bash
npx worldmonitor tools
```
<!-- {: data-highlight="npx worldmonitor tools"} -->

`npx` runs the published CLI ad hoc; `tools` is public and needs no key, so it confirms the install works.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

## Everyday use
<!-- {: .-three-column} -->

### Open the terminal dashboard
<!-- {: .-prime} -->

```bash
worldmonitor
```
<!-- {: data-highlight="worldmonitor"} -->

Bare, it opens the full-screen dashboard — no API key needed. In a pipe it prints help instead, so scripts stay safe.

See: [Terminal dashboard](https://www.worldmonitor.app/docs/cli-dashboard)

### List every MCP tool

```bash
worldmonitor tools | jq '.tools | length'
# 100
```
<!-- {: data-highlight="worldmonitor tools"} -->

Lists the whole registry as JSON; public and key-free, unlike data calls.

See: [MCP tools reference](https://www.worldmonitor.app/docs/mcp-tools-reference)

### Authenticate once

```bash
export WORLDMONITOR_API_KEY=wm_xxxxxxxx
worldmonitor risk IR
```
<!-- {: data-highlight="WORLDMONITOR_API_KEY"} -->

Data commands need a `wm_…` key from worldmonitor.app/pro, sent as `X-WorldMonitor-Key`; without one the CLI exits 1.

See: [Authentication](https://www.worldmonitor.app/docs/usage-auth)

### Brief the world or a country

```bash
worldmonitor world
worldmonitor country IR
```
<!-- {: data-highlight="country IR"} -->

`world` is the live global brief; `country` takes an ISO alpha-2 code for an AI strategic brief.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

### Filter markets and conflicts

#### Markets

```bash
worldmonitor markets \
  --asset_class crypto
```
<!-- {: data-highlight="--asset_class crypto"} -->

#### Conflicts

```bash
worldmonitor conflicts \
  --country IR \
  --limit 5
```
<!-- {: data-highlight="--country IR"} -->

Any unrecognised `--key value` pair becomes a tool argument, so filters need no extra wiring.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

### Call any MCP tool

#### Any tool

```bash
worldmonitor call \
  get_cyber_threats --min_severity 7
```
<!-- {: data-highlight="get_cyber_threats"} -->

#### Typed arguments

```bash
worldmonitor call get_market_data \
  --args '{"symbols":["AAPL"]}'
```
<!-- {: data-highlight="get_market_data"} -->

Use `--args '<json>'` for typed values; plain `--key value` pairs stay strings.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

## Terminal dashboard

### Switch views

| Key      | View                         |
| -------- | ---------------------------- |
| `1`      | Overview — map, brief, markets |
| `2`      | Map and globe layers         |
| `3`      | AI world brief with sources  |
| `4`      | Ranked news headlines        |
| `5`      | Markets, crypto, commodities |
| `6`      | Conflict and instability     |
| `7`      | Air and sea activity         |
| `8`      | Cyber threats and outages    |
| `9`      | Climate and hazards          |
| `0`      | Prediction markets           |
| --- | --- |
| `Alt+1`  | Live news channels           |
| `Alt+2`  | Intel feeds and advisories   |
| `Alt+3`  | Platform health and themes   |
<!-- {: .-shortcuts} -->

Views switch with number keys; `Tab` and `Shift+Tab` cycle in order. Everything is also clickable.

See: [Terminal dashboard](https://www.worldmonitor.app/docs/cli-dashboard)

### Navigate and act

| Key           | Action                          |
| ------------- | ------------------------------- |
| `←` `→`       | Move between panes              |
| `↑` `↓`       | Move in lists                   |
| --- | --- |
| `Enter`       | Expand the selected row         |
| `o`           | Open the row's link             |
| `t` / `T`     | Cycle theme / theme picker      |
| `a`           | Toggle animations               |
| `r`           | Refresh data                    |
| `?`           | Show help                       |
| `q`           | Quit                            |
<!-- {: .-shortcuts} -->

The theme persists in `$XDG_CONFIG_HOME/worldmonitor/tui.json`; `--theme <id>` overrides it for one run.

See: [Terminal dashboard](https://www.worldmonitor.app/docs/cli-dashboard)

## Command reference

### Command shortcuts

| Command           | MCP tool                   | Notes                             |
| ----------------- | -------------------------- | --------------------------------- |
| `world`           | `get_world_brief`          | Live global situation brief       |
| `country <ISO>`   | `get_country_brief`        | AI brief, ISO alpha-2 code        |
| `risk <ISO>`      | `get_country_risk`         | Risk and resilience scores        |
| `markets`         | `get_market_data`          | Equities, commodities, crypto, FX |
| `conflicts`       | `get_conflict_events`      | `--country`, `--limit` filters    |
| `cyber`           | `get_cyber_threats`        | `--min_severity`, `--country`     |
| --- | --- | --- |
| `news`            | `get_news_intelligence`    | `--topic`, `--alerts_only`        |
| `disasters`       | `get_natural_disasters`    | `--dataset`, `--active_only`      |
| `sanctions`       | `get_sanctions_data`       | `--country`, `--query`            |
| `forecasts`       | `get_forecast_predictions` | `--domain`, `--region`            |
| `maritime <ISO>`  | `get_maritime_activity`    | Port and vessel activity          |
<!-- {: .-headers} -->

Positional arguments and `--key value` pairs flow straight through as tool arguments.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

### Typed arguments

```bash
worldmonitor call get_market_data \
  --args '{"symbols":["AAPL","MSFT"]}' \
  --api-key wm_xxxxxxxx
```
<!-- {: data-highlight="--args"} -->

`--args` parses JSON, so arrays and numbers arrive typed; `--api-key` beats the environment variable.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

### Exit codes

| Code | Meaning                            |
| ---- | ---------------------------------- |
| `0`  | Success                            |
| `1`  | Request or transport error         |
| `2`  | Usage error (bad command or args)  |
<!-- {: .-headers} -->

On failure the response body goes to stderr, so pipelines can branch on `$?`.

See: [CLI documentation](https://www.worldmonitor.app/docs/cli)

## MCP server

### Connect a terminal agent

#### Claude Code

```bash
claude mcp add --transport http \
  worldmonitor https://worldmonitor.app/mcp
```
<!-- {: data-highlight="claude mcp add"} -->

#### Codex

```bash
codex mcp add worldmonitor \
  --url https://worldmonitor.app/mcp
codex mcp login worldmonitor
```
<!-- {: data-highlight="codex mcp add"} -->

Signing in happens in the browser; a free account works, and no key is stored locally.

See: [MCP Quickstart](https://www.worldmonitor.app/docs/mcp-quickstart)

### Sign in or send a key

```bash
npx -y mcp-remote https://worldmonitor.app/mcp \
  --header "X-WorldMonitor-Key:wm_xxxxxxxx"
```
<!-- {: data-highlight="mcp-remote"} -->

Interactive clients use OAuth; scripts send a `wm_…` key in the header, with no space after the colon. As a bearer token it returns `401`.

See: [MCP overview](https://www.worldmonitor.app/docs/mcp-overview)

### Shrink responses with JMESPath

```bash
worldmonitor call get_sources \
  --view summary \
  --jmespath summary.providerCount
```
<!-- {: data-highlight="--jmespath"} -->

#### Output

```json
{
  "content": [
    {
      "type": "text",
      "text": "1418"
    }
  ],
  "structuredContent": {
    "projection": 1418
  }
}
```

Every tool accepts `jmespath` and projects the response server-side before it crosses the wire, typically 80–95% smaller.

See: [JMESPath guide](https://www.worldmonitor.app/docs/mcp-jmespath)

## REST API

### Call an endpoint with curl

```bash
curl -s \
  "https://api.worldmonitor.app/api/market/v1/get-fear-greed-index" \
  -H "X-WorldMonitor-Key: $WORLDMONITOR_API_KEY"
```
<!-- {: data-highlight="X-WorldMonitor-Key"} -->

Every service follows `/api/<service>/v1/<rpc-name>`; the same key as the CLI authenticates all of them.

See: [API reference](https://www.worldmonitor.app/docs/api-reference)

### Use the CLI escape hatch

```bash
worldmonitor list cyber
```

#### Output

```text
1 operation(s):
GET   /api/cyber/v1/list-cyber-threats
```

`list` reads the public OpenAPI spec (no key); `get <path>` calls a raw path and `health` checks the API.

See: [API reference](https://www.worldmonitor.app/docs/api-reference)

### Batch several reads

```bash
curl -s -X POST \
  https://api.worldmonitor.app/api/batch/v1/execute \
  -H "X-WorldMonitor-Key: $WORLDMONITOR_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"operations":[
    {"id":"fear-greed","path":"/api/market/v1/get-fear-greed-index"}
  ]}'
```
<!-- {: data-highlight="batch/v1/execute"} -->

Runs up to 20 GETs concurrently in one request; each operation still counts against your quota individually.

See: [API reference](https://www.worldmonitor.app/docs/api-reference)

### Official SDKs

```bash
pip install worldmonitor-sdk
npm install worldmonitor
gem install worldmonitor
go get github.com/koala73/worldmonitor/sdk/go
```

Zero-dependency clients mirroring the CLI; Python's package is `worldmonitor-sdk`, not `worldmonitor` (that PyPI name is unrelated).

See: [SDKs](https://www.worldmonitor.app/docs/sdks)
