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
opencli adapter check hackernews/top
```
<!-- {: data-highlight="opencli adapter check"} -->

#### Output

```json
{
  "data": {
    "commands": 1,
    "errors": 0,
    "ok": true,
    "results": [
      {
        "errors": [],
        "label": "hackernews/top",
        "warnings": []
      }
    ],
    "warnings": 0
  },
  "ok": true
}
```

**Checks without running.** No requests are made; `errors` and `warnings` count definition problems. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).

### Scaffold a local adapter
<!-- {: .-snippet} -->

```bash
opencli adapter init hn/top
# creates ~/.opencli/clis/hn/top.js
```
<!-- {: data-highlight="opencli adapter init"} -->

**Scaffolds a local file.** Edit the generated adapter, then check and test it. See [Extending OpenCLI](https://opencli.info/docs/guide/extending-opencli.html).

### Run the adapter
<!-- {: .-snippet} -->

```bash
opencli adapter test hackernews/top \
  --args '{"limit": 2}'
```
<!-- {: data-highlight="opencli adapter test"} -->

**Runs the real command.** `--write-fixture` seeds an expected result; write adapters have real effects. See [AI workflow](https://opencli.info/docs/developer/ai-workflow.html).
