---
title: How to open a Droidspaces container shell in Termux
link_title: Droidspaces shell in Termux
subtitle: Copy login from the app
logo: { set: icon-park-outline, name: android }
category: Containers
layout: snippet
parent: /droidspaces
description: "In the app, open Panel → container → Available Users → Copy login, then paste `droidspaces --name=web enter alice` in a Termux root shell."
last_verified_with: "Droidspaces 7.4.0."
created_at: 2026-12-15
updated: 2026-12-15
links:
  - title: Android app guide
    url: https://www.droidspaces.org/docs/usage-android-app.html
  - title: Command line reference
    url: https://www.droidspaces.org/docs/linux-cli.html
---

## Opening a shell in Termux
<!-- {: .-snippets} -->

### Copy login in the app
<!-- {: .-snippet} -->

```bash
droidspaces --name=web enter alice
```
<!-- {: data-highlight="enter alice"} -->

**Copies the enter command.** Panel → container details → Available Users → Copy login; pick the user first. See [Android app guide](https://www.droidspaces.org/docs/usage-android-app.html).

### Paste it in a Termux root shell
<!-- {: .-snippet} -->

```bash
su -c droidspaces --name=web enter alice
```
<!-- {: data-highlight="su -c droidspaces"} -->

**Runs as root in Termux.** Termux is unrooted by itself; the copied command needs a root shell (`su`). See [enter](https://www.droidspaces.org/docs/linux-cli.html).

### Check the backend from the CLI
<!-- {: .-snippet} -->

```bash
/data/local/Droidspaces/bin/droidspaces check
```
<!-- {: data-highlight="/data/local/Droidspaces/bin/droidspaces"} -->

**Verifies kernel support.** Settings → Requirements runs the same probes in-app; a miss means kernel work, not app settings. See [check](https://www.droidspaces.org/docs/linux-cli.html).
