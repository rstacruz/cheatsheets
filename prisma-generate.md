---
title: How to generate Prisma Client
subtitle: Build the typed client
link_title: Prisma generate client
category: Databases
layout: snippet
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: prisma generate
    url: https://www.prisma.io/docs/cli/v7/generate
---

## Generate
<!-- {: .-snippets} -->

### Generate once
<!-- {: .-snippet} -->

```bash
npx prisma generate
```
<!-- {: data-highlight="npx prisma generate"} -->

**Generates typed code.** Reads the generator block and writes the client to `output`. See [prisma generate](https://www.prisma.io/docs/cli/v7/generate).

### Watch for changes
<!-- {: .-snippet} -->

```bash
npx prisma generate --watch
```
<!-- {: data-highlight="--watch"} -->

**Regenerates automatically.** Useful while editing the schema. See [prisma generate](https://www.prisma.io/docs/cli/v7/generate).

### Use a custom schema
<!-- {: .-snippet} -->

```bash
npx prisma generate --schema=./db/schema.prisma
```
<!-- {: data-highlight="--schema=./db/schema.prisma"} -->

**Points at another file.** The same flag works on other CLI commands. See [prisma generate](https://www.prisma.io/docs/cli/v7/generate).
