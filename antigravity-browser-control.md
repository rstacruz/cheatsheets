---
title: How to let Antigravity control a browser
link_title: Antigravity browser control
subtitle: Test UI with an agent
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
layout: snippet
parent: /antigravity
description: 'Run `/browser test the signup flow` on personal accounts, or allow Chrome remote debugging for CLI and business accounts.'
last_verified_with: "Antigravity App 2.38.0, CLI 1.5.24."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "/browser"
  - "browser"
  - "Chrome 144"
  - "chrome://inspect"
  - "Allow"
  - "60 seconds"
  - "tab"
  - "Stop"
  - "MFA"
  - "CAPTCHA"
  - "resume"
  - "MCP"
links:
  - title: Antigravity cheatsheet
    url: /antigravity
  - title: Browser control
    url: https://antigravity.google/docs/browser/
---

## Browser control
<!-- {: .-snippets} -->

### Built-in browser
<!-- {: .-snippet} -->

```text
/browser test the signup flow
```
<!-- {: data-highlight="/browser"} -->

**Uses a sandboxed Chromium browser.** Personal accounts on App v2.30.0+ get parallel `browser` subagents in isolated tabs. See [Browser](https://antigravity.google/docs/browser/).

### Chrome DevTools
<!-- {: .-snippet} -->

```text
chrome://inspect/#remote-debugging
```
<!-- {: data-highlight="chrome://inspect"} -->

**Enables the Chrome path.** The CLI, business accounts, and IDE extensions need local Chrome 144+ and Chrome DevTools MCP. See [Browser](https://antigravity.google/docs/browser/).

### From the CLI
<!-- {: .-snippet} -->

```bash
agy -i "/browser check the layout"
```
<!-- {: data-highlight="agy -i"} -->

**Starts a browser task.** Approve the connection in Chrome within 60 seconds. See [Browser commands](https://antigravity.google/docs/commands/browser).

### Take over a tab
<!-- {: .-snippet} -->

```text
Browser panel → Stop
```
<!-- {: data-highlight="Stop"} -->

**Stops that tab's agent.** The tab returns to manual control. If the agent pauses for sign-in, MFA, or a CAPTCHA, reply in the conversation to continue. See [Browser](https://antigravity.google/docs/browser/).
