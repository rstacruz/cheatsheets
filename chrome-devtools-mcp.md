---
title: Chrome DevTools MCP
subtitle: Chrome DevTools for coding agents
logo: { set: icon-park-outline, name: browser }
description: "MCP client config, the chrome-devtools CLI, --slim, --headless, --isolated, performance traces, and agent skills."
category: CLI
created_at: 2026-12-05
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "chrome-devtools-mcp 1.17.0."
tier: t1
fragments:
  - "npx -y"
  - "mcp@latest"
  - "mcpServers"
  - "claude mcp add"
  - "chrome-devtools"
  - "list_pages"
  - "navigate_page"
  - "--url"
  - "take_screenshot"
  - "--filePath"
  - "stop"
  - "--slim"
  - "--headless"
  - "--isolated"
  - "start_trace"
  - "stop_trace"
  - "/plugin install"
  - "--sessionId"
  - "--idleTimeout"
  - "--rpc-timeout"
keywords:
  - Chrome DevTools MCP
  - chrome-devtools CLI
  - browser automation for agents
  - MCP server config
  - performance traces
intro: |
  [Chrome DevTools for agents](https://github.com/ChromeDevTools/chrome-devtools-mcp) gives coding agents a live Chrome browser over MCP or the CLI. This sheet covers setup, browser options, traces, and skills.
links:
  - title: GitHub repository
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp
  - title: Client configurations
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md
  - title: CLI guide
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md
  - title: Configuration guide
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md
---

## Use the CLI

### Install

```bash
# make the CLI available
npm i chrome-devtools-mcp@latest -g
```

```bash
# check that the CLI starts
chrome-devtools status
```

Needs Node.js LTS and current Chrome or Chrome for Testing. Install globally to get the `chrome-devtools` command; MCP clients can keep using `npx`.

See: [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md)

### Navigate a page

```bash
# list open pages
chrome-devtools list_pages
```

```bash
# load a URL in page 1
chrome-devtools navigate_page 1 --url "https://example.com"
```
<!-- {: data-highlight="chrome-devtools navigate_page"} -->

#### Output

```text
## Pages
1: Example Domain (https://example.com/) [selected]
```

Page-scoped tools take `<pageId>` first. `navigate_page` also accepts `--type back`, `--type forward`, and `--type reload`.

See: [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md)

### Take a screenshot

#### Viewport

```bash
chrome-devtools take_screenshot 1 \
  --filePath shot.png
```
<!-- {: data-highlight="take_screenshot"} -->

#### Full page

```bash
chrome-devtools take_screenshot 1 \
  --fullPage --filePath full.png
```

Omit `--filePath` to attach the image to the response. Formats are `png`, `jpeg`, and `webp`; `--fullPage` cannot be combined with `--uid`.

See: [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#take_screenshot)

### Stop the daemon

```bash
# check the daemon
chrome-devtools status
```

```bash
# stop the daemon and browser
chrome-devtools stop
```
<!-- {: data-highlight="chrome-devtools stop"} -->

#### Auto-stop

```bash
chrome-devtools start --idleTimeout=30m
```

The first tool call starts a background daemon, reused until `stop`. `close_page 1` closes a tab instead; `--idleTimeout` exits the daemon after inactivity.

See: [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#timeouts)

### Extend the CLI wait

```bash
chrome-devtools lighthouse_audit 1 \
  --rpc-timeout=5m
```
<!-- {: data-highlight="--rpc-timeout"} -->

The CLI waits 180s by default; a tool's `--timeout` does not extend it. Pass `--rpc-timeout` for long audits or heap snapshots.

See: [Timeouts](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#timeouts)

### Isolate sessions

```bash
# create a session ID
SESSION_ID=$(uuidgen)
```

```bash
# start an isolated daemon
chrome-devtools start --sessionId="$SESSION_ID"
```
<!-- {: data-highlight="--sessionId"} -->

```bash
# list pages in this session
chrome-devtools list_pages --sessionId="$SESSION_ID"
```

```bash
# stop this session
chrome-devtools stop --sessionId="$SESSION_ID"
```

Use hex digits and dashes, such as a UUID. `CHROME_DEVTOOLS_SESSION_ID` sets the same scope for every command.

See: [CLI sessions](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#sessions)

## Connect a client

### Standard config

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```
<!-- {: data-highlight="mcpServers"} -->

The browser starts on the first tool call, not when the client connects. `@latest` picks up new server versions automatically.

See: [Client configurations](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md)

### Claude Code

#### MCP only

```bash
claude mcp add chrome-devtools --scope user \
  npx chrome-devtools-mcp@latest
```
<!-- {: data-highlight="claude mcp add"} -->

#### MCP and skills

```bash
# register the plugin marketplace
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
```

```bash
# install the server and skills
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
```
<!-- {: data-highlight="/plugin install"} -->

Restart Claude Code and check `/skills`. Remove an older manual MCP entry first.

See: [Claude Code setup](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md)

## Browser options
<!-- {: .-three-column} -->

### Headless

```sh
chrome-devtools start --headless
```

CLI default is `true`; the MCP server default is `false`.

See: [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md)

### Isolated

```sh
chrome-devtools start --isolated
```

CLI default is `true` unless a profile or remote connection is set; MCP default is `false`. The temporary profile is deleted on close.

See: [Configuration](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/configuration.md)

### Slim tools

```json
{
  "args": ["chrome-devtools-mcp@latest",
           "--slim"]
}
```

Slim mode leaves three tools for basic browser tasks: `navigate`, `evaluate`, and `screenshot`.

See: [Slim tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/slim-tool-reference.md)

### Running Chrome

```sh
chrome-devtools start --browserUrl \
  http://127.0.0.1:9222
```

`--autoConnect` also joins a local Chrome 144+ with remote debugging enabled.

See: [Advanced usage](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/advanced-usage.md)

## Performance traces

### Record a trace

```bash
# navigate before tracing
chrome-devtools navigate_page 1 \
  --url "https://example.com"
```

```bash
# record and auto-stop the trace
chrome-devtools performance_start_trace 1 \
  --reload --autoStop --ignoreCache \
  --filePath trace.json.gz
```
<!-- {: data-highlight="performance_start_trace"} -->

#### Output excerpt

```text
The performance trace has been stopped.
## Summary of Performance trace findings:
URL: https://example.com/
```

A trace records page activity so DevTools can break down load times. The full output also prints the saved path, trace bounds, throttling, and insight sets. Navigate before starting with `--reload`; `--ignoreCache` measures a cold load.

See: [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#performance_start_trace)

### Inspect an insight

```bash
chrome-devtools performance_analyze_insight 1 \
  NAVIGATION_0 LCPBreakdown
```
<!-- {: data-highlight="performance_analyze_insight"} -->

An insight set groups findings from one navigation in the trace. Use its ID with an insight name such as `LCPBreakdown`.

See: [LCP breakdown insight](https://developer.chrome.com/docs/performance/insights/lcp-breakdown)

### Record interactions

```bash
# start a manual trace
chrome-devtools performance_start_trace 1 \
  --reload=false --autoStop=false
```

```bash
# interact with the page
chrome-devtools click 1 "uid-from-snapshot"
```

```bash
# stop and save the trace
chrome-devtools performance_stop_trace 1 \
  --filePath trace.json
```

Stop the trace explicitly to capture clicks and scrolling instead of a page load.

See: [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#performance_stop_trace)

## Agent skills

### Install as a plugin

```bash
# register the plugin marketplace
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
```

```bash
# install the server and skills
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
```

The plugin installs the MCP server and every skill, including the CLI skill.

See: [Skills](https://github.com/ChromeDevTools/chrome-devtools-mcp#skills)

### Install manually

```bash
# install the package globally
npm i chrome-devtools-mcp@latest -g
```

```bash
# copy skills into Claude Code
SKILLS=$(npm root -g)/chrome-devtools-mcp/skills
mkdir -p ~/.claude/skills
cp -R "$SKILLS/." ~/.claude/skills
```
<!-- {: data-highlight="cp -R"} -->

Use your agent's skills directory. `chrome-devtools-cli` needs the globally installed CLI.

See: [CLI skill](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/skills/chrome-devtools-cli/SKILL.md)

### Keep skills current

```bash
# upgrade the package
npm i chrome-devtools-mcp@latest -g
```

```bash
# refresh the copied skills
SKILLS=$(npm root -g)/chrome-devtools-mcp/skills
cp -R "$SKILLS/." ~/.claude/skills
```

Skills describe one server version. Copy them again after upgrading; plugin managers use their own update commands.

See: [Keep skills up to date](https://github.com/ChromeDevTools/chrome-devtools-mcp#keep-skills-up-to-date)
