---
title: How to record a performance trace with Chrome DevTools MCP
link_title: Record a performance trace
subtitle: Find slow page loads
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Run `performance_start_trace` with `--reload --autoStop`, then `performance_analyze_insight` using the printed insight set ID and name.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "start_trace"
  - "stop_trace"
  - "analyze_insight"
  - "--reload"
  - "--autoStop"
  - "--ignoreCache"
  - "--filePath"
  - "trace.json.gz"
  - "NAVIGATION_0"
  - "LCPBreakdown"
  - "false"
  - "CLS"
  - "LCP"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Tool reference
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md
  - title: LCP breakdown
    url: https://developer.chrome.com/docs/performance/insights/lcp-breakdown
---

## Performance traces
<!-- {: .-snippets} -->

### Record a page load
<!-- {: .-snippet} -->

```bash
# navigate to the target URL
chrome-devtools navigate_page 1 \
  --url "https://example.com"
```

```bash
# record and auto-stop the trace
chrome-devtools performance_start_trace 1 \
  --reload --autoStop
```
<!-- {: data-highlight="performance_start_trace"} -->

**Records a fresh page load.** A trace captures page activity for timing analysis. Add `--ignoreCache` for a cold load. See [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#performance_start_trace).

### Inspect an insight
<!-- {: .-snippet} -->

```bash
chrome-devtools performance_analyze_insight 1 \
  NAVIGATION_0 LCPBreakdown
```
<!-- {: data-highlight="performance_analyze_insight"} -->

**Explains one insight.** An insight set groups findings from one navigation. Use its ID and an insight name from the trace. See [LCP breakdown](https://developer.chrome.com/docs/performance/insights/lcp-breakdown).

### Save the raw trace
<!-- {: .-snippet} -->

```bash
chrome-devtools performance_stop_trace 1 \
  --filePath trace.json.gz
```
<!-- {: data-highlight="performance_stop_trace"} -->

**Saves trace data.** With `--autoStop` off, this also ends the recording. See [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#performance_stop_trace).

### Record interactions
<!-- {: .-snippet} -->

```bash
chrome-devtools performance_start_trace 1 \
  --reload=false --autoStop=false
```
<!-- {: data-highlight="--reload=false"} -->

**Tracks user actions.** Stop explicitly when the interaction ends. See [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#performance_start_trace).
