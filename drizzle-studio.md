---
title: How to open Drizzle Studio
subtitle: Browse database tables locally
link_title: Drizzle Studio
category: Databases
layout: snippet
parent: /drizzle
description: "Run `npx drizzle-kit studio` to browse tables at localhost:4983; the CLI accepts a custom port."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "drizzle-kit 0.31.11."
links:
  - title: Studio
    url: https://orm.drizzle.team/docs/drizzle-kit-studio
---

## Studio
<!-- {: .-snippets} -->

### Open the browser
<!-- {: .-snippet} -->

```bash
npx drizzle-kit studio
```
<!-- {: data-highlight="studio"} -->

**Opens table data.** Studio reads `drizzle.config.ts` to connect. See [Studio](https://orm.drizzle.team/docs/drizzle-kit-studio).

### Pick a port
<!-- {: .-snippet} -->

```bash
npx drizzle-kit studio --port 3000
```
<!-- {: data-highlight="--port"} -->

**Changes the port.** The CLI default is 4983. See [Studio](https://orm.drizzle.team/docs/drizzle-kit-studio).

### Expose all interfaces
<!-- {: .-snippet} -->

```bash
npx drizzle-kit studio --host 0.0.0.0
```
<!-- {: data-highlight="--host"} -->

**Binds every interface.** Use this in a container; the default binds to localhost. See [Studio](https://orm.drizzle.team/docs/drizzle-kit-studio).
