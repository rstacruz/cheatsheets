---
title: How to revert a snap to a previous version
link_title: Revert a snap
subtitle: Roll back a revision
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `sudo snap revert vlc` to restore the previous revision and its config; user data in `common` is left untouched."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Revert to an earlier revision
    url: https://snapcraft.io/docs/tutorials/get-started/#revert-to-an-earlier-revision
  - title: Snap cheatsheet
    url: /snap
---

## Revert a snap
<!-- {: .-snippets} -->

### Revert one step
<!-- {: .-snippet} -->

```sh
sudo snap revert vlc
```
<!-- {: data-highlight="snap revert"} -->

**Restores the previous revision.** Revision-specific configuration is restored too, but user data in `common` is not. See [Revert to an earlier revision](https://snapcraft.io/docs/tutorials/get-started/#revert-to-an-earlier-revision).

### Pick a revision
<!-- {: .-snippet} -->

```sh
sudo snap revert vlc --revision 500
```
<!-- {: data-highlight="--revision 500"} -->

**Targets a specific revision.** The tracked channel stays unchanged when the revision came from another channel. See [Revert to an earlier revision](https://snapcraft.io/docs/tutorials/get-started/#revert-to-an-earlier-revision).

### List available revisions
<!-- {: .-snippet} -->

```sh
snap list --all vlc
```
<!-- {: data-highlight="snap list --all"} -->

**Shows kept revisions.** The revision you reverted from is marked `disabled`. See [Revert to an earlier revision](https://snapcraft.io/docs/tutorials/get-started/#revert-to-an-earlier-revision).
