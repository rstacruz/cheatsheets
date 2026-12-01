---
title: How to generate Supabase TypeScript types
link_title: Generate Supabase types
subtitle: TypeScript from your schema
description: "Run `supabase gen types > src/types/database.ts` to write TypeScript types from the local schema."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Supabase CLI 3.4.0."
links:
  - title: gen types reference
    url: https://supabase.com/docs/reference/cli/supabase-gen-types
  - title: Supabase cheatsheet
    url: /supabase
---

## Generating types
<!-- {: .-snippets} -->

### Generate local types
<!-- {: .-snippet} -->

```sh
supabase gen types > src/types/database.ts
```
<!-- {: data-highlight="supabase gen types"} -->

**Types the local schema.** TypeScript is the default language; start the stack first. See [gen types](https://supabase.com/docs/reference/cli/supabase-gen-types).

### Generate remote types
<!-- {: .-snippet} -->

```sh
supabase gen types --remote \
  > src/types/database.ts
```
<!-- {: data-highlight="--remote"} -->

**Reads the linked project.** Pass `--remote=<project-ref>` to use a project that is not linked. See [gen types](https://supabase.com/docs/reference/cli/supabase-gen-types).

### Choose another language
<!-- {: .-snippet} -->

```sh
supabase gen types --lang=go --remote
```
<!-- {: data-highlight="--lang=go"} -->

**Switches the output language.** Go, Python, Swift, and Dart are also supported. See [gen types](https://supabase.com/docs/reference/cli/supabase-gen-types).

### Limit the schemas
<!-- {: .-snippet} -->

```sh
supabase gen types --schema public --schema auth
```
<!-- {: data-highlight="--schema"} -->

**Includes named schemas.** Repeat the flag to add more than one schema to the output. See [gen types](https://supabase.com/docs/reference/cli/supabase-gen-types).
