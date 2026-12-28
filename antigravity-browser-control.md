---
title: How to let Antigravity control a browser
link_title: Antigravity browser control
subtitle: Test UI with an agent
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
layout: snippet
parent: /antigravity
description: 'Run `/browser test the signup flow` with the App''s built-in browser, or enable Chrome 144+ remote debugging for the CLI and IDEs.'
last_verified_with: "Antigravity App 2.43.1, CLI 1.6.4."
created_at: 2026-12-05
updated: 2026-12-28
last_verified_at: 2026-12-28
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

**Uses the built-in browser.** Personal accounts, Workspace pay-as-you-go, Gemini Team, Gemini Enterprise (admin-enabled), and connected Google Cloud pay-as-you-go projects get parallel `browser` subagents. See [Browser](https://antigravity.google/docs/browser/).

### Chrome DevTools
<!-- {: .-snippet} -->

```text
chrome://inspect/#remote-debugging
```
<!-- {: data-highlight="chrome://inspect"} -->

**Enables the Chrome path.** CLI and IDE runs, plus accounts without the built-in browser, drive Chrome 144+ via Chrome DevTools MCP; allow remote debugging. See [Browser](https://antigravity.google/docs/browser/).

### From the CLI
<!-- {: .-snippet} -->

```bash
agy -i "/browser check the layout"
```
<!-- {: data-highlight="agy -i"} -->

**Starts a browser task.** The CLI needs Node.js (`npx`); approve the Chrome connection within 60 seconds. See [Browser commands](https://antigravity.google/docs/commands/browser).

### Take over a tab
<!-- {: .-snippet} -->

```text
Browser panel → Stop
```
<!-- {: data-highlight="Stop"} -->

**Stops that tab's agent.** The tab returns to manual control. If the agent pauses for sign-in, MFA, or CAPTCHA, reply in the conversation to continue. See [Browser](https://antigravity.google/docs/browser/).
