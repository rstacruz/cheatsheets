---
title: How to stop repeated mistakes in omp
link_title: Stop repeated mistakes
subtitle: Time-traveling stream rules
logo: { src: /assets/logos/oh-my-pi.svg, mono: true }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Run `/omfg stop adding "as any" casts` to draft a stream rule, or write one in `.omp/rules/` with a `condition` and correction.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "omp 19.4.4."
links:
  - title: Stream rules
    url: https://omp.sh/docs/ttsr
  - title: Slash commands
    url: https://omp.sh/docs/slash
---

## Stream rules
<!-- {: .-snippets} -->

### Generate from a complaint
<!-- {: .-snippet} -->

```text
/omfg stop adding "as any" casts
```

**Drafts a rule automatically.** omp checks the recent turn and asks where to save it. See [Slash commands](https://omp.sh/docs/slash).

### Write a rule manually
<!-- {: .-snippet} -->

#### .omp/rules/no-force-push.md

```md
---
description: Block force pushes
condition: 'git push.*--force(?!-with-lease)'
scope: tool:bash
---
Do not force-push; use --force-with-lease.
```

**Interrupts a bad call.** The correction reaches the model before the shell command runs. See [Stream rules](https://omp.sh/docs/ttsr).

### Test a rule
<!-- {: .-snippet} -->

```bash
omp ttsr test --source tool --tool bash \
  'git push origin main --force'
```

#### Output

```text
  "git push origin main --force"

No rules triggered. (evaluated 42)
```

**Checks rule matches.** Add `--verbose` to see why other rules did not match. See [Stream rules](https://omp.sh/docs/ttsr).
