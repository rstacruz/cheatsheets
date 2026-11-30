---
title: How to seed a Prisma database
subtitle: Populate development data
link_title: Prisma seed database
category: Databases
layout: snippet
parent: /prisma
description: "Set `migrations.seed` in `prisma.config.ts` to a seed command, then run `npx prisma@prev db seed` to populate the database from that script."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: Seeding
    url: https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding
  - title: prisma db seed
    url: https://www.prisma.io/docs/cli/v7/db/seed
---

## Seed
<!-- {: .-snippets} -->

### Register the seed command
<!-- {: .-snippet} -->

```ts
import { defineConfig } from 'prisma/config'

export default defineConfig({
  migrations: {
    seed: 'tsx prisma/seed.ts'
  }
})
```
<!-- {: data-highlight="seed:"} -->

**Configures the script.** `prisma db seed` runs this command as given. Keep `schema` and `datasource` in your config. See [Seeding](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding).

### Run the seed
<!-- {: .-snippet} -->

```bash
npx prisma@prev db seed
```
<!-- {: data-highlight="db seed"} -->

**Seeds on demand.** v7 no longer seeds after `migrate dev` or `migrate reset`. See [prisma db seed](https://www.prisma.io/docs/cli/v7/db/seed).

### Pass arguments
<!-- {: .-snippet} -->

```bash
npx prisma@prev db seed -- --env dev
```
<!-- {: data-highlight="-- --env"} -->

**Forwards arguments.** Read them with `parseArgs()` inside the seed file. See [prisma db seed](https://www.prisma.io/docs/cli/v7/db/seed).
