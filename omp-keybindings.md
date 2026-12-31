---
title: How to remap omp keybindings
link_title: Remap omp keys
subtitle: Edit the keybindings file
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Edit `~/.omp/agent/keybindings.yml` to map an action ID to one key or a list, then restart omp and run `/hotkeys`.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Keybindings
    url: https://omp.sh/docs/keybindings
  - title: Slash commands
    url: https://omp.sh/docs/slash
---

## Keybindings
<!-- {: .-snippets} -->

### Map a single key
<!-- {: .-snippet} -->

```yaml
app.plan.toggle: f7
```

**Binds one key.** Save it in `~/.omp/agent/keybindings.yml`; a remap replaces the defaults for that ID. See [Keybindings](https://omp.sh/docs/keybindings).

### Map several keys
<!-- {: .-snippet} -->

```yaml
app.message.followUp: [ctrl+q, f6]
```

**Accepts a key list.** Key names are case-insensitive; join keys with `+`. See [Keybindings](https://omp.sh/docs/keybindings).

### Disable a shortcut
<!-- {: .-snippet} -->

```yaml
app.history.search: []
```

**Turns a shortcut off.** Restart omp, then run `/hotkeys` to check. See [Keybindings](https://omp.sh/docs/keybindings).
