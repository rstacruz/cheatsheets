---
title: How to connect a daemon to Paseo Hub
link_title: Connect a Paseo Hub daemon
subtitle: Enroll a machine for agents
logo: { src: /assets/logos/paseo.svg, mono: true }
category: Agents
layout: snippet
last_verified_with: "Paseo Hub 0.12.0, Paseo CLI 0.17.0."
created_at: 2026-11-28
updated: 2026-11-28
links:
  - title: Daemons in Hub
    url: https://paseo.sh/docs/hub/daemons
  - title: Hub quickstart
    url: https://paseo.sh/docs/hub/quickstart
---

## Connecting a daemon
<!-- {: .-snippets} -->

### Enroll this machine
<!-- {: .-snippet} -->

```sh
paseo hub connect
paseo hub status
```
<!-- {: data-highlight="paseo hub connect"} -->

**Exchanges a single-use token.** The daemon gets its own credential, never your CLI login. See [Connect a daemon](https://paseo.sh/docs/hub/daemons).

### Log in to Hub
<!-- {: .-snippet} -->

```sh
paseo hub login https://hub.example.com
```
<!-- {: data-highlight="paseo hub login"} -->

**Opens browser approval.** The CLI stores an organization-scoped login under `PASEO_HOME`. See [Connect a daemon](https://paseo.sh/docs/hub/daemons).

### Allow agent runs
<!-- {: .-snippet} -->

```sh
paseo hub permissions list
paseo hub permissions grant hub.execute
```
<!-- {: data-highlight="hub.execute"} -->

**Enables Hub automations.** Enrollment alone only tracks identity and presence. See [Grant execution permission](https://paseo.sh/docs/hub/daemons).

### Connect without prompts
<!-- {: .-snippet} -->

```sh
PASEO_HUB_URL=https://hub.example.com \
  PASEO_HUB_API_KEY=paseo_pk_... \
  paseo hub connect --permission hub.execute
```
<!-- {: data-highlight="PASEO_HUB_API_KEY"} -->

**Supports unattended setup.** An organization API key replaces the interactive login. See [Connect a daemon](https://paseo.sh/docs/hub/daemons).

### Disconnect cleanly
<!-- {: .-snippet} -->

```sh
paseo hub logout --disconnect-daemon
paseo hub disconnect --force
```
<!-- {: data-highlight="--disconnect-daemon"} -->

**Removes the daemon link.** Use `--force` to drop local authority when Hub is unreachable. See [Daemons](https://paseo.sh/docs/hub/daemons).
