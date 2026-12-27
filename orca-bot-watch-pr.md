---
title: How to make an Orca bot watch a pull request
link_title: Orca bot watch a PR
subtitle: Wait for the next step
description: Watch one pull request with `orca automations watch-pr`, which fires once on the next CI, review, conflict, or merge event.
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
parent: /orca
created_at: 2026-11-29
updated: 2026-12-28
last_verified_at: 2026-12-28
last_verified_with: "Orca 1.4.324."
links:
  - title: Automations reference
    url: https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md
---

## Pull requests
<!-- {: .-snippets} -->

### Wait for CI or review
<!-- {: .-snippet} -->

```bash
orca automations watch-pr acme/web#482 \
  --bot scout --for 2h \
  --prompt "Fix failures, then say when ready"
```
<!-- {: data-highlight="watch-pr"} -->

**Waits once, then deletes itself.** It fires on the next CI, conflict, review or merge event; run it again after each fix. See [watch-pr](https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md).

### Watch by URL
<!-- {: .-snippet} -->

```bash
orca automations watch-pr \
  https://github.com/acme/web/pull/482 \
  --bot scout --for 45m
```
<!-- {: data-highlight="https://github.com/acme/web/pull/482"} -->

**Accepts a pull request URL.** `--for` sets the deadline; without a prompt, the run reads the PR and says what it needs next. See [watch-pr](https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md).
