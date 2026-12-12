---
title: How to keep secrets out of Atuin history
link_title: Exclude secrets from Atuin
subtitle: Filter commands before saving
layout: snippet
parent: /atuin
category: Shell
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Atuin 18.28.0."
description: 'Add regexes to `history_filter` and `cwd_filter` in ~/.atuin/config.toml; `secrets_filter` drops known tokens by default.'
links:
  - title: Keeping secrets out
    url: https://docs.atuin.sh/latest/guide/excluding-commands/
---

## Keeping secrets out
<!-- {: .-snippets} -->

### Filter commands by regex
<!-- {: .-snippet} -->

```toml
history_filter = [
  "^secret-cmd",
  ".*--password=.+",
]
```
<!-- {: data-highlight="history_filter"} -->

**Skips matching commands.** Regexes are unanchored unless you anchor them with `^` and `$`; a config edit applies from the next command on, no restart needed. See [Keeping secrets out](https://docs.atuin.sh/latest/guide/excluding-commands/).

### Filter by directory
<!-- {: .-snippet} -->

```toml
cwd_filter = ["^/private"]
```
<!-- {: data-highlight="cwd_filter"} -->

**Skips whole directories.** Anything run under a matching path is never recorded, handy for work trees with credentials. See [Config](https://docs.atuin.sh/latest/configuration/config/).

### Built-in secret filter
<!-- {: .-snippet} -->

```toml
secrets_filter = true
```
<!-- {: data-highlight="secrets_filter"} -->

**Catches known tokens.** `secrets_filter` is on by default and drops AWS keys, GitHub tokens, and Slack secrets; add `store_failed = false` beside it to also skip failed commands. See [Keeping secrets out](https://docs.atuin.sh/latest/guide/excluding-commands/).
