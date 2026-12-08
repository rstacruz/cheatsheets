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
```
<!-- {: data-highlight="opencli doctor"} -->

`doctor` checks the extension, daemon, and Chrome connection; the daemon starts on the first browser command. See [Browser Bridge setup](https://opencli.info/docs/guide/browser-bridge.html).

## Everyday commands
<!-- {: .-three-column} -->

### List commands

```bash
opencli list
opencli list --site hackernews --limit 3
opencli list --limit 100 --offset 100
```
<!-- {: data-highlight="opencli list"} -->

Find commands by site name. See [Getting started](https://opencli.info/docs/guide/getting-started.html).

### Run a site command

```bash
opencli hackernews top --limit 5
opencli bilibili hot --limit 5
```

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
<!-- {: .-three-column} -->

### Open a session

![OpenCLI reaches Chrome through a daemon and extension](/assets/illustrations/opencli-browser-bridge.svg "Three hops connect a command to the logged-in page.")
<!-- {: .-figure } -->

```bash
# open an owned tab
opencli browser open https://example.com \
  --session work
```
<!-- {: data-highlight="browser open"} -->

```bash
# list interactive elements
opencli browser state --session work
```

```bash
# extract page markdown
opencli browser extract --session work
```

```bash
# release the tab lease
opencli browser close --session work
```

`open` starts an owned tab; `state` lists interactive elements and `extract` returns Markdown. Owned tabs expire after 10 minutes idle; `close` releases the lease. See [Browser Bridge setup](https://opencli.info/docs/guide/browser-bridge.html).

### Bind an existing tab

```bash
# attach the current Chrome tab
opencli browser bind --session work
```
<!-- {: data-highlight="browser bind"} -->

```bash
# list target IDs
opencli browser tab list --session work
```

```bash
# detach without closing
opencli browser unbind --session work
```

Bound tabs are existing Chrome tabs; they stay attached until `unbind`, tab or window close, or daemon restart. See [Session lifecycle](https://opencli.info/docs/guide/browser-bridge.html#session-lifecycle).

### Target a tab

```bash
# list target IDs
opencli browser tab list --session work
```

```bash
# create a separate tab
opencli browser tab new \
  https://example.com --session work
```

```bash
# make it the default target
opencli browser tab select <targetId> \
  --session work
```

```bash
# target one tab for a command
opencli browser eval --tab <targetId> \
  'document.title' --session work
```
<!-- {: data-highlight="--tab"} -->

`tab new` does not change the default target; `tab select` does. See [Tab targeting](https://opencli.info/docs/guide/browser-bridge.html#tab-targeting).

### Interact with a page

```bash
# click a button by role and name
opencli browser click --role button \
  --name "Log in" --session work
```
<!-- {: data-highlight="browser click"} -->

```bash
# fill an input exactly
opencli browser fill "#email" \
  "me@example.com" --session work
```
<!-- {: data-highlight="browser fill"} -->

```bash
# save the viewport
opencli browser screenshot shot.png \
  --session work
```

Native input needs a visible tab; hidden pages fail with an error. See [Native input](https://opencli.info/docs/guide/browser-bridge.html#native-input-and-hidden-pages).

### Read a page

```bash
opencli web read \
  --url https://example.com \
  --stdout true
```
<!-- {: data-highlight="opencli web read"} -->

`web read` renders in Chrome; `--stdout true` prints Markdown instead of saving a file. See [web adapter](https://opencli.info/docs/adapters/browser/web.html).

## Adapters
<!-- {: .-three-column} -->

### Scaffold a local adapter

```bash
opencli adapter init hn/top
# creates ~/.opencli/clis/hn/top.js
```
<!-- {: data-highlight="opencli adapter init"} -->

Edit the generated file, then check `hn/top`; `hackernews` is the packaged adapter. See [Extending OpenCLI](https://opencli.info/docs/guide/extending-opencli.html).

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

`test` runs the real command; `--write-fixture` writes a fixture file for the next run. Write commands have real effects. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).

### Create and install a plugin

```bash
# create a plugin directory
opencli plugin create my-cnn
```
<!-- {: data-highlight="opencli plugin create"} -->

```bash
# enter the directory
cd my-cnn
```

```bash
# install from the local path
opencli plugin install file://$(pwd)
```

```bash
# update installed plugins
opencli plugin update --all
```

Plugins install into `~/.opencli/plugins/` and join the same command tree. See [Plugins](https://opencli.info/docs/guide/plugins.html).

### Override an official adapter

```bash
# copy an official adapter locally
opencli adapter eject twitter
```
<!-- {: data-highlight="opencli adapter eject"} -->

```bash
# show local overrides
opencli adapter status
```

```bash
# restore the packaged adapter
opencli adapter reset twitter
```

Local files shadow packaged adapters until `reset` removes them. See [Extending OpenCLI](https://opencli.info/docs/guide/extending-opencli.html).

## Configuration

### Environment variables
<!-- {: .-full-width} -->

#### Browser

| Variable | Meaning |
| --- | --- |
| `OPENCLI_PROFILE` | Chrome profile alias for bridge commands |
| `OPENCLI_WINDOW` | `foreground` or `background` |
| `OPENCLI_CDP_ENDPOINT` | Remote Chrome CDP endpoint |
| `OPENCLI_VERBOSE` | Verbose logging |

#### Sessions

| Variable | Meaning |
| --- | --- |
| `OPENCLI_SITE_SESSION` | `ephemeral` or `persistent` |
| `OPENCLI_SITE_SLOTS` | `site:poolSize[:minMs[-maxMs]]` slot pools |
| `OPENCLI_BROWSER_CONNECT_TIMEOUT` | Seconds to wait for the bridge |
| `OPENCLI_BROWSER_COMMAND_TIMEOUT` | Seconds per browser command |

Flags take precedence over environment variables. See [Configuration](https://github.com/jackwener/OpenCLI#configuration).

### Shell completion

```bash
# zsh
echo 'eval "$(opencli completion zsh)"' >> ~/.zshrc
```

```bash
# bash
opencli completion bash
```
<!-- {: data-highlight="opencli completion"} -->

Completion covers site names and their commands. See [Tab completion](https://opencli.info/docs/guide/getting-started.html#tab-completion).

### Persistent site sessions

```bash
# reuse a site's tab
export OPENCLI_SITE_SESSION=persistent
```
<!-- {: data-highlight="OPENCLI_SITE_SESSION"} -->

```bash
# pool slots for one site
export OPENCLI_SITE_SLOTS='xiaohongshu:1:1500-3000'
```
<!-- {: data-highlight="OPENCLI_SITE_SLOTS"} -->

The range spaces runs with a random delay; keep pool size at 1 for pages that lazy-load in the active tab. See [TypeScript adapters](https://opencli.info/docs/developer/ts-adapter.html).

## Also see

- [Chrome DevTools MCP cheatsheet](./chrome-devtools-mcp)
- [Agent skills cheatsheet](./skills)
- [Claude Code cheatsheet](./claude-code)
