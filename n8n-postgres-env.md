---
title: How to connect n8n to Postgres
link_title: n8n Postgres env vars
subtitle: Use Postgres instead of SQLite
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Set `DB_TYPE=postgresdb` and the `DB_POSTGRESDB_*` variables to store n8n workflows, credentials, and history in Postgres.'
last_verified_with: "n8n 3.4.1."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Database variables
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/database
  - title: Install with Docker
    url: https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker
  - title: n8n cheatsheet
    url: /n8n
---

## Postgres configuration
<!-- {: .-snippets} -->

### Switch the database
<!-- {: .-snippet} -->

```bash
DB_TYPE=postgresdb
DB_POSTGRESDB_HOST=postgres
DB_POSTGRESDB_DATABASE=n8n
```
<!-- {: data-highlight="DB_TYPE=postgresdb"} -->

**Selects Postgres.** SQLite is the default; MySQL and MariaDB are no longer supported. See [database variables](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/database).

### Set the login
<!-- {: .-snippet} -->

```bash
DB_POSTGRESDB_USER=n8n
DB_POSTGRESDB_PASSWORD=secret
```
<!-- {: data-highlight="DB_POSTGRESDB_USER"} -->

**Provides credentials.** Use `*_FILE` variants to read each secret from a mounted file. See [database variables](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/database).

### Keep the n8n volume
<!-- {: .-snippet} -->

```bash
-v n8n_data:/home/node/.n8n
```
<!-- {: data-highlight="n8n_data"} -->

**Adds the volume flag** to `docker run`; even with Postgres, `.n8n` holds the encryption key and config. See [Install with Docker](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker).
