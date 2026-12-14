---
title: How to shrink a World Monitor response with JMESPath
link_title: Shrink a World Monitor response
subtitle: Project MCP and REST responses
description: 'Run `worldmonitor call get_sources --view summary --jmespath summary.providerCount` to project a response server-side and cut its size by 80–95%.'
logo: { set: icon-park-outline, name: dashboard }
category: Apps
layout: snippet
parent: /worldmonitor
last_verified_with: "worldmonitor 0.2.2, World Monitor 2.11.11."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: JMESPath guide
    url: https://www.worldmonitor.app/docs/mcp-jmespath
---

## Projecting responses
<!-- {: .-snippets} -->

### Project one field
<!-- {: .-snippet} -->

```bash
worldmonitor call get_sources \
  --view summary \
  --jmespath summary.providerCount
```
<!-- {: data-highlight="summary.providerCount"} -->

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

**One field, no key needed.** `get_sources` is the sole credential-free data tool; the projection arrives under `structuredContent.projection`. See [JMESPath guide](https://www.worldmonitor.app/docs/mcp-jmespath).

### Drill into one nested object
<!-- {: .-snippet} -->

```bash
worldmonitor markets \
  --jmespath 'data."fear-greed".composite'
```
<!-- {: data-highlight="fear-greed"} -->

**Drill into one nested object.** Quote the hyphenated `fear-greed` key; everything else in the ~100 KB payload stays server-side. See [JMESPath guide](https://www.worldmonitor.app/docs/mcp-jmespath).

### Filter rows before projecting
<!-- {: .-snippet} -->

```bash
worldmonitor conflicts --jmespath \
  'data."ucdp-events".events[?deathsBest > `0`]'
```
<!-- {: data-highlight="deathsBest"} -->

**Backticks make numbers literal.** Without them `0` parses as an identifier, evaluates to `null`, and the filter returns nothing. See [JMESPath guide](https://www.worldmonitor.app/docs/mcp-jmespath).

### Project a REST response
<!-- {: .-snippet} -->

```bash
worldmonitor get \
  /api/market/v1/get-fear-greed-index \
  --jmespath compositeScore
```
<!-- {: data-highlight="compositeScore"} -->

**Same grammar, no envelope.** REST projects the raw body, so drop the `data.` prefix you would use on MCP. See [JMESPath guide](https://www.worldmonitor.app/docs/mcp-jmespath).
