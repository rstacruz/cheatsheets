---
title: How to search saved tool output in Context Mode
link_title: Search saved tool output
subtitle: Search the local index
description: 'Run `ctx_search({queries:["timeout"]})` to find saved tool output in the local index; each call returns five matching chunks.'
layout: snippet
parent: /context-mode
category: Agent add-ons
logo: { set: icon-park-outline, name: file-search }
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "Context Mode Engine 2.2.12."
fragments:
  - "ctx_search"
  - "queries:"
  - "timeout"
  - "scope:"
  - "project"
  - "worktree"
  - "sort:"
  - "timeline"
  - "ctx_index"
  - "path:"
  - "docs/api.md"
  - "ctx_search({"
links:
  - title: Search and indexing
    url: https://contextmode.ai/docs/engine/search
---

## Find stored output
<!-- {: .-snippets} -->

### Search saved output
<!-- {: .-snippet} -->

```js
ctx_search({queries: ["timeout"]})
```
<!-- {: data-highlight="ctx_search"} -->

**Finds matching chunks.** Search covers saved tool output and indexed sources in this worktree. See [Search](https://contextmode.ai/docs/engine/search).

### Widen the scope
<!-- {: .-snippet} -->

```js
ctx_search({
  queries: ["timeout"],
  scope: "project"
})
```
<!-- {: data-highlight='scope: "project"'} -->

**Searches all worktrees.** `project` widens the default `worktree` scope; `sort: "timeline"` reads oldest first. See [Search](https://contextmode.ai/docs/engine/search).

### Index a source first
<!-- {: .-snippet} -->

```js
ctx_index({path: "docs/api.md"})
```
<!-- {: data-highlight="ctx_index"} -->

**Stores a file for search.** Files, folders, text and URLs all go into the project index. See [Search](https://contextmode.ai/docs/engine/search).
