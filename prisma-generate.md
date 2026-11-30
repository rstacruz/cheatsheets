---
title: How to generate Prisma Client
subtitle: Build the typed client
link_title: Prisma generate client
category: Databases
layout: snippet
parent: /prisma
description: "Run `npx prisma@prev generate` to build the typed client into the generator output path; use `npx prisma@prev generate --watch` while editing the schema."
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

#### Command

```bash
npx prisma@prev generate
```
<!-- {: data-highlight="npx prisma@prev generate"} -->


#### Output

```text
✔ Generated Prisma Client (7.10.1) to ./g in 32ms
```

**Generates typed code.** Reads the generator block and writes the client to `output`. See [prisma generate](https://www.prisma.io/docs/cli/v7/generate).

### Watch for changes
<!-- {: .-snippet} -->

```bash
npx prisma@prev generate --watch
```
<!-- {: data-highlight="--watch"} -->

**Regenerates automatically.** Useful while editing the schema. See [prisma generate](https://www.prisma.io/docs/cli/v7/generate).

### Use a custom schema
<!-- {: .-snippet} -->

```bash
npx prisma@prev generate \
  --schema=./db/schema.prisma
```
<!-- {: data-highlight="--schema=./db/schema.prisma"} -->

**Points at another file.** Most schema and migration commands accept it too. See [prisma generate](https://www.prisma.io/docs/cli/v7/generate).
