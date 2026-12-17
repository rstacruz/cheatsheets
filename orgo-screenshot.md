---
title: How to take a screenshot of an Orgo computer
link_title: Orgo screenshot
subtitle: Capture the desktop as PNG
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Run `orgo computers screenshot agent-1 -o shot.png` or GET `/computers/{id}/screenshot?response_format=binary` to save the display as PNG.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, Orgo API 2.0.0."
links:
  - title: Screenshot API
    url: https://docs.orgo.ai/api-reference/computers/screenshot
  - title: CLI guide
    url: https://docs.orgo.ai/guides/cli
---

## Screenshot a computer
<!-- {: .-snippets} -->

### Save a PNG from the CLI
<!-- {: .-snippet} -->

```bash
orgo computers screenshot \
  agent-1 -o shot.png
```
<!-- {: data-highlight="orgo computers screenshot"} -->

**Saves the screen as PNG.** `--output` defaults to `<name>.png`; `--workspace` disambiguates computers that share a name. See [CLI guide](https://docs.orgo.ai/guides/cli).

### Fetch image bytes
<!-- {: .-snippet} -->

```bash
ID=your-computer-id
U=https://www.orgo.ai/api/computers/$ID
curl "$U/screenshot?response_format=binary" \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -o shot.png
```
<!-- {: data-highlight="response_format=binary"} -->

**Returns PNG bytes directly.** Use `response_format=base64` for JSON with `image`, `width`, and `height`, which also works with workspace-scoped keys. See [Screenshot](https://docs.orgo.ai/api-reference/computers/screenshot).

### Render in the terminal
<!-- {: .-snippet} -->

```bash
orgo computers view agent-1
```
<!-- {: data-highlight="orgo computers view"} -->

**Renders the screen as text.** `view` draws the desktop in your terminal, and `--width` sets the render width in columns. See [CLI guide](https://docs.orgo.ai/guides/cli).
