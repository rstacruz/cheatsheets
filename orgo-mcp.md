---
title: How to connect Orgo over MCP
link_title: Orgo MCP server
subtitle: MCP access to Orgo computers
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Add `https://www.orgo.ai/mcp` to Claude Code or Codex for OAuth sign-in, or run `npx -y orgo-mcp-server` with an Orgo API key.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo-mcp-server 1.1.1, Orgo API 2.0.0."
links:
  - title: MCP guide
    url: https://docs.orgo.ai/guides/mcp
---

## Connect over MCP
<!-- {: .-snippets} -->

### Hosted server
<!-- {: .-snippet} -->

```bash
claude mcp add --transport http orgo \
  https://www.orgo.ai/mcp
```
<!-- {: data-highlight="https://www.orgo.ai/mcp"} -->

**Uses OAuth, no API key.** Claude opens Orgo in the browser so you approve a workspace; the connection can create and drive its computers. See [MCP](https://docs.orgo.ai/guides/mcp).

### Codex and other clients
<!-- {: .-snippet} -->

```bash
codex mcp add orgo \
  --url https://www.orgo.ai/mcp
```
<!-- {: data-highlight="codex mcp add orgo"} -->

**Codex uses the hosted URL.** Other clients add `https://www.orgo.ai/mcp` as a remote HTTP server; then run `codex mcp login orgo` to approve. See [MCP](https://docs.orgo.ai/guides/mcp).

### Local server with a key
<!-- {: .-snippet} -->

```bash
claude mcp add orgo \
  -e ORGO_API_KEY=sk_live_... \
  -- npx -y orgo-mcp-server
```
<!-- {: data-highlight="ORGO_API_KEY"} -->

**Runs the local stdio server.** Set `ORGO_READ_ONLY=true` to expose only `GET` tools, or `ORGO_TAGS` to pick groups; it also reads `~/.orgo/credentials.json`. See [MCP](https://docs.orgo.ai/guides/mcp).
