---
title: How to install the CLI-Anything hub
link_title: Install the CLI-Anything hub
subtitle: Install the cli-hub command
description: 'Run `pip install cli-anything-hub` to install the `cli-hub` command (Python 3.10+) for browsing, installing, and managing agent-native CLIs.'
logo: { set: icon-park-outline, name: application }
category: Agent skills
layout: snippet
parent: /cli-anything
last_verified_with: "cli-hub 0.4.1."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: CLI-Hub documentation
    url: https://clianything.cc/docs.html
---

## Installing the hub
<!-- {: .-snippets} -->

### Install the package
<!-- {: .-snippet} -->

```bash
pip install cli-anything-hub
cli-hub --version
# cli-hub 0.4.1
```

**Installs the `cli-hub` command.** Needs Python 3.10 or newer; harness installs run through `pip` under the hood. See [CLI-Hub documentation](https://clianything.cc/docs.html).

### Confirm the registry responds
<!-- {: .-snippet} -->

```bash
cli-hub info gimp
```
<!-- {: data-highlight="cli-hub info"} -->

**Shows requirements before installing.** `info` prints the entry point (`cli-anything-gimp`), the upstream app it wraps, and whether it is installed. See [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md).

### Turn off usage analytics
<!-- {: .-snippet} -->

```bash
export CLI_HUB_NO_ANALYTICS=1
```
<!-- {: data-highlight="CLI_HUB_NO_ANALYTICS=1"} -->

**Opts out of anonymous events.** CLI-Hub sends PostHog usage events by default; this variable stops them. See [CLI-Hub README](https://github.com/HKUDS/CLI-Anything/blob/main/cli-hub/README.md#analytics).
