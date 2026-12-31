---
title: How to switch models in omp
link_title: Switch omp models
subtitle: Launch flags and in-session commands
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Use `omp --model opus` at launch or `/switch opus` inside a session; `/model` opens the role picker.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Models & roles
    url: https://omp.sh/docs/roles
  - title: Slash commands
    url: https://omp.sh/docs/slash
---

## Models
<!-- {: .-snippets} -->

### Choose a model at launch
<!-- {: .-snippet} -->

```bash
omp --model opus "Refactor this module"
```

**Selects a launch model.** Bare names fuzzy-match; `provider/id` must be exact. See [Models & roles](https://omp.sh/docs/roles).

### Switch in a session
<!-- {: .-snippet} -->

```text
/switch opus
```

**Changes the session model.** The choice does not alter your default model. See [Slash commands](https://omp.sh/docs/slash).

### Assign role models
<!-- {: .-snippet} -->

```text
/model
```

**Opens the model picker.** Assign the `slow`, default and `smol` roles here. See [Models & roles](https://omp.sh/docs/roles).
