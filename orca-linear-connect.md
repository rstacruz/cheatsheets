---
title: How to connect Linear to Orca from a server
link_title: Connect Linear to Orca
subtitle: Pipe a Linear API key
logo: { set: icon-park-outline, name: key }
category: Agent IDEs
layout: snippet
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: CLI reference
    url: https://orca.dev/docs/cli/reference#linear
  - title: Settings reference
    url: https://orca.dev/docs/settings
---

## Linear
<!-- {: .-snippets} -->

### Connect this host
<!-- {: .-snippet} -->

```bash
printf %s "$LINEAR_API_KEY" | \
  orca linear connect
```
<!-- {: data-highlight="orca linear connect"} -->

**Reads the key from stdin.** The key stays out of shell history, and each host keeps its own connection. See [CLI reference](https://orca.dev/docs/cli/reference#linear).

### Connect a paired host
<!-- {: .-snippet} -->

```bash
printf %s "$LINEAR_API_KEY" | \
  orca linear connect \
  --environment build-vm
```
<!-- {: data-highlight="--environment build-vm"} -->

**Targets an Orca environment.** Use the name `orca host list` prints. See [CLI reference](https://orca.dev/docs/cli/reference#linear).

### Check the connection
<!-- {: .-snippet} -->

```bash
orca linear search "auth bug" --workspace all
```
<!-- {: data-highlight="orca linear search"} -->

**Reads as the owner.** A result means the host's Linear connection works. See [CLI reference](https://orca.dev/docs/cli/reference#linear).
