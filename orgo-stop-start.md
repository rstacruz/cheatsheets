---
title: How to stop, start, or delete an Orgo computer
link_title: Orgo stop, start, delete
subtitle: Lifecycle commands for one computer
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Stop with `orgo computers stop agent-1` to keep its disk, `orgo computers start agent-1` to boot, or `orgo computers delete agent-1 --yes` to delete it.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, Orgo API 2.0.0."
links:
  - title: Stop computer
    url: https://docs.orgo.ai/api-reference/computers/stop
  - title: Start computer
    url: https://docs.orgo.ai/api-reference/computers/start
---

## Stop, start, or delete
<!-- {: .-snippets} -->

### Stop a computer
<!-- {: .-snippet} -->

```bash
orgo computers stop agent-1
```
<!-- {: data-highlight="orgo computers stop"} -->

**Frees compute, keeps the disk.** The status becomes `frozen`; memory and running processes are lost, so the next start cold-boots. See [Stop](https://docs.orgo.ai/api-reference/computers/stop).

### Start it again
<!-- {: .-snippet} -->

```bash
orgo computers start agent-1
```
<!-- {: data-highlight="orgo computers start"} -->

**Cold-boots from the saved disk.** Files and apps return, but it gets a new `instance_id` and may move host and ports. See [Start](https://docs.orgo.ai/api-reference/computers/start).

### Delete permanently
<!-- {: .-snippet} -->

```bash
orgo computers delete agent-1 --yes
```
<!-- {: data-highlight="orgo computers delete"} -->

**Deletes the computer and disk.** A computer with `ends_in_hours` is deleted when it expires, just like a manual delete; deleted computers cannot be recovered. See [Delete](https://docs.orgo.ai/api-reference/computers/delete).
