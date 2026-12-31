---
title: How to search Orca agent sessions
link_title: Search Orca agent sessions
subtitle: Find past agent transcripts
description: Search indexed agent transcripts with `orca search --query`, narrowing by `--agent codex --since 2026-11-01T00:00:00Z --scope conversation`.
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
layout: snippet
parent: /orca-cli
last_verified_with: "Orca 1.4.310."
created_at: 2026-11-29
updated: 2026-12-15
last_verified_at: 2026-12-15
links:
  - title: Session search
    url: https://orca.dev/docs/cli/reference#session-search
  - title: Agent session history
    url: https://orca.dev/docs/agents/session-history
---

## Searching sessions
<!-- {: .-snippets} -->

### Search conversations
<!-- {: .-snippet} -->

```bash
orca search --query "rate limit" \
  --scope conversation --limit 20 --json
```
<!-- {: data-highlight="--scope conversation"} -->

**Searches indexed transcripts.** `--scope conversation` and the default `all` both search user and assistant turns; tool output is excluded. See [session search](https://orca.dev/docs/cli/reference#session-search).

### Filter by agent
<!-- {: .-snippet} -->

```bash
orca search --query "migration" \
  --agent codex --since 2026-11-01T00:00:00Z \
  --json
```
<!-- {: data-highlight="--agent codex"} -->

**Narrows by agent and time.** `--since` takes an ISO 8601 timestamp with an offset, such as `2026-11-01T00:00:00Z`. See [session search](https://orca.dev/docs/cli/reference#session-search).

### Check the index
<!-- {: .-snippet} -->

```bash
orca search --index-status --json
```
<!-- {: data-highlight="--index-status"} -->

**Reports indexing state.** Search only works when Agent Session History is enabled in Settings. See [session search](https://orca.dev/docs/cli/reference#session-search).

### Page results
<!-- {: .-snippet} -->

```bash
orca search --query "blank restore" \
  --limit 50 --cursor <cursor> --json
```
<!-- {: data-highlight="--cursor"} -->

**Pages through matches.** Save `nextCursor` and pass it back; `--fresh` refreshes the index first. See [session search](https://orca.dev/docs/cli/reference#session-search).
