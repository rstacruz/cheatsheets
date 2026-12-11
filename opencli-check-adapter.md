---
title: How to check an OpenCLI adapter
link_title: Check an OpenCLI adapter
subtitle: Validate an adapter definition
description: 'Run `opencli adapter check hackernews/top` to validate an adapter definition without executing it, then use `adapter test` to run it.'
category: Terminal
layout: snippet
parent: /opencli
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "OpenCLI 2.0.3."
links:
  - title: OpenCLI cheatsheet
    url: /opencli
  - title: AI workflow
    url: https://opencli.info/docs/developer/ai-workflow.html
---

## Adapters
<!-- {: .-snippets} -->

### Check a definition
<!-- {: .-snippet} -->

```bash
opencli adapter check hackernews/top | jq .
```
<!-- {: data-highlight="opencli adapter check"} -->

#### Output

```json
{
  "ok": true,
  "data": {
    "ok": true,
    "results": [
      {
        "label": "hackernews/top",
        "errors": [],
        "warnings": []
      }
    ],
    "errors": 0,
    "warnings": 0,
    "commands": 1
  }
}
```

**Checks without running.** The output is prettified with `jq`; no requests are made and `errors` and `warnings` count definition problems. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).

### Scaffold a local adapter
<!-- {: .-snippet} -->

```bash
opencli adapter init hn/top
# creates ~/.opencli/clis/hn/top.js
```
<!-- {: data-highlight="opencli adapter init"} -->

**Scaffolds a local file.** Edit the generated adapter, then check `hn/top` (a local alias for `hackernews`). See [Extending OpenCLI](https://opencli.info/docs/guide/extending-opencli.html).

### Run the adapter
<!-- {: .-snippet} -->

```bash
opencli adapter test hackernews/top \
  --args '{"limit": 2}'
```
<!-- {: data-highlight="opencli adapter test"} -->

**Runs the real command.** `--write-fixture` seeds an expected result; write commands have real effects. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).
