---
title: OpenCLI
subtitle: Websites as CLI commands
description: "OpenCLI commands for site adapters, browser sessions, page reading, output formats, and adapter authoring."
category: Terminal
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "OpenCLI 2.0.3."
tier: t1
logo: { set: icon-park-outline, name: application }
fragments:
  - "opencli"
  - "opencli list"
  - "opencli doctor"
  - "--session work"
  - "browser open"
  - "browser state"
  - "browser extract"
  - "browser close"
  - "browser bind"
  - "-f json"
  - "--limit 5"
  - "web read"
  - "--url"
  - "adapter init"
  - "adapter check"
  - "adapter test"
  - "plugin install"
  - "OPENCLI_PROFILE"
keywords:
  - browser automation
  - website CLI
  - Chrome bridge
intro: |
  OpenCLI turns websites into CLI commands and drives Chrome through a local Browser Bridge. Credentials stay in the browser.
links:
  - title: OpenCLI documentation
    url: https://opencli.info/docs/
  - title: All adapters
    url: https://opencli.info/docs/adapters/
  - title: GitHub repository
    url: https://github.com/jackwener/OpenCLI
---

## Install and check

### Install

```bash
npm install -g @jackwener/opencli
```

Install the [Browser Bridge extension](https://chromewebstore.google.com/detail/opencli/ildkmabpimmkaediidaifkhjpohdnifk) before running browser commands. See [Installation](https://opencli.info/docs/guide/installation.html).

### Check the bridge

```bash
opencli doctor
opencli profile list
```
<!-- {: data-highlight="opencli doctor"} -->

The local daemon starts on the first browser command. See [Browser Bridge setup](https://opencli.info/docs/guide/browser-bridge.html).

## Everyday commands
<!-- {: .-three-column} -->

### List commands

```bash
opencli list
opencli list --site hackernews --limit 3
```
<!-- {: data-highlight="opencli list"} -->

`list` returns `commands`, `total`, and `nextOffset`. See [Getting started](https://opencli.info/docs/guide/getting-started.html).

### Run a site command

```bash
opencli hackernews top --limit 5
opencli bilibili hot --limit 5
```
<!-- {: data-highlight="opencli hackernews top"} -->

Public adapters fetch directly; browser adapters reuse Chrome's login. See [All adapters](https://opencli.info/docs/adapters/).

### Format output

```bash
opencli zhihu hot -f table
opencli zhihu hot -f json
opencli zhihu hot -f csv
```
<!-- {: data-highlight="-f table; -f json; -f csv"} -->

Commands default to JSON; `table`, `yaml`, `md`, `csv`, and `plain` also work. See [Output formats](https://github.com/jackwener/OpenCLI#output-formats).

### Inspect arguments

```bash
opencli hackernews top --help -f json
```
<!-- {: data-highlight="--help -f json"} -->

Structured help gives argument types, defaults, and columns. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).

## Browser sessions

### Open a session

![OpenCLI commands reach logged-in Chrome through a local daemon and extension](/assets/illustrations/opencli-browser-bridge.svg "Commands pass through the local daemon and Chrome extension.")
<!-- {: .-figure } -->

```bash
opencli browser open https://example.com --session work
opencli browser state --session work
opencli browser extract --session work
opencli browser close --session work
```
<!-- {: data-highlight="browser open"} -->

Owned sessions expire after 10 minutes idle; `close` releases the tab lease. See [Browser Bridge setup](https://opencli.info/docs/guide/browser-bridge.html).

### Bind an existing tab

```bash
opencli browser bind --session work
opencli browser tab list --session work
opencli browser unbind --session work
```
<!-- {: data-highlight="browser bind"} -->

Bound tabs keep the user's login and stay attached until `unbind` or tab close. See [Tab targeting](https://opencli.info/docs/guide/browser-bridge.html#tab-targeting).

### Target a tab

```bash
opencli browser tab list --session work
opencli browser tab new https://example.com --session work
opencli browser tab select <targetId> --session work
opencli browser eval --tab <targetId> \
  'document.title' --session work
```
<!-- {: data-highlight="--tab"} -->

`tab new` does not change the default target; `tab select` does. See [Tab targeting](https://opencli.info/docs/guide/browser-bridge.html#tab-targeting).

### Interact with a page

```bash
opencli browser click --role button \
  --name "Log in" --session work
opencli browser fill "#email" \
  "me@example.com" --session work
opencli browser screenshot shot.png --session work
```
<!-- {: data-highlight="browser click; browser fill"} -->

Native input needs a visible tab; hidden pages return `COMMAND_EXEC`. See [Native input](https://opencli.info/docs/guide/browser-bridge.html#native-input-and-hidden-pages).

### Read a page

```bash
opencli web read --url https://example.com \
  --stdout true -f md
```
<!-- {: data-highlight="opencli web read"} -->

`web read` renders in Chrome and exports Markdown; `--wait-for` waits for dynamic content. See [web adapter](https://opencli.info/docs/adapters/browser/web.html).

## Adapters

### Discover commands

```bash
opencli list --site github-trending
opencli list --limit 100 --offset 100
```
<!-- {: data-highlight="opencli list --site"} -->

Version 2.0.3 registers 171 adapters and 1,291 commands. See [All adapters](https://opencli.info/docs/adapters/).

### Initialize an adapter

```bash
opencli adapter init hn/top
# creates ~/.opencli/clis/hn/top.js
```
<!-- {: data-highlight="opencli adapter init"} -->

Private adapters live under `~/.opencli/clis/<site>/<command>.js`. See [Extending OpenCLI](https://opencli.info/docs/guide/extending-opencli.html).

### Check an adapter

```bash
opencli adapter check hackernews/top
```
<!-- {: data-highlight="opencli adapter check"} -->

`check` validates definitions without running the adapter or its requests. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).

### Test an adapter

```bash
opencli adapter test hackernews/top \
  --args '{"limit": 2}'
```
<!-- {: data-highlight="opencli adapter test"} -->

`test` runs the real command; `--write-fixture` seeds an expected result. Write commands have real effects. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).

### Share with plugins

```bash
opencli plugin create my-cnn
opencli plugin install file://$(pwd)
opencli plugin update --all
```
<!-- {: data-highlight="opencli plugin install"} -->

Plugins install into `~/.opencli/plugins/` and join the same command tree. See [Plugins](https://opencli.info/docs/guide/plugins.html).

### Override an official adapter

```bash
opencli adapter eject twitter
opencli adapter status
opencli adapter reset twitter
```
<!-- {: data-highlight="opencli adapter eject"} -->

Local files shadow packaged adapters until `reset` removes them. See [Extending OpenCLI](https://opencli.info/docs/guide/extending-opencli.html).

## Configuration

### Environment variables
<!-- {: .-full-width} -->

| Variable | Meaning |
| --- | --- |
| `OPENCLI_PROFILE` | Chrome profile alias for bridge commands |
| `OPENCLI_WINDOW` | `foreground` or `background` |
| `OPENCLI_SITE_SESSION` | `ephemeral` or `persistent` |
| `OPENCLI_SITE_SLOTS` | `site:size[:minMs[-maxMs]]` slot pools |
| --- | --- |
| `OPENCLI_BROWSER_CONNECT_TIMEOUT` | Seconds to wait for the bridge |
| `OPENCLI_BROWSER_COMMAND_TIMEOUT` | Seconds per browser command |
| `OPENCLI_CDP_ENDPOINT` | Remote Chrome CDP endpoint |
| `OPENCLI_VERBOSE` | Verbose logging |

Flags take precedence over environment variables. See [Configuration](https://github.com/jackwener/OpenCLI#configuration).

### Shell completion

```bash
echo 'eval "$(opencli completion zsh)"' >> ~/.zshrc
opencli completion bash
```
<!-- {: data-highlight="opencli completion"} -->

Completion covers site names and their commands. See [Tab completion](https://opencli.info/docs/guide/getting-started.html#tab-completion).

### Persistent site sessions

```bash
export OPENCLI_SITE_SESSION=persistent
export OPENCLI_SITE_SLOTS='xiaohongshu:1:1500-3000'
```
<!-- {: data-highlight="OPENCLI_SITE_SESSION; OPENCLI_SITE_SLOTS"} -->

Keep pool size at 1 for pages that lazy-load in the active tab. See [TypeScript adapters](https://opencli.info/docs/developer/ts-adapter.html).

## Also see

- [Chrome DevTools MCP cheatsheet](./chrome-devtools-mcp)
- [Agent skills cheatsheet](./skills)
- [Claude Code cheatsheet](./claude-code)
