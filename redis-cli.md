---
title: How to connect to Redis with redis-cli
link_title: Redis CLI connect
subtitle: Hosts, passwords, and databases
logo: { src: /assets/logos/redis.svg }
category: Databases
layout: snippet
parent: /redis
description: "Run `redis-cli` to open an interactive prompt, then send commands like `PING`; it stays open until Ctrl-D or `exit`."
last_verified_with: "redis-cli 8.10.3."
created_at: 2026-11-27
updated: 2026-11-28
tier: t3
links:
  - title: Redis cheatsheet
    url: /redis
  - title: Redis CLI reference
    url: https://redis.io/docs/latest/develop/tools/cli/
---

## Command line
<!-- {: .-snippets} -->

### Open the prompt
<!-- {: .-snippet} -->

```bash
redis-cli
127.0.0.1:6379> PING
PONG
```

**Opens an interactive session.** It runs until Ctrl-D or `exit`. See [redis-cli](https://redis.io/docs/latest/develop/tools/cli/).

### Run one command
<!-- {: .-snippet} -->

```bash
redis-cli PING
# PONG

redis-cli SET user:1 Ada
# OK

redis-cli GET user:1
# "Ada"
```
<!-- {: data-highlight="redis-cli"} -->

**Runs a command.** Control returns to the shell afterward. Output examples assume an interactive terminal. See [redis-cli](https://redis.io/docs/latest/develop/tools/cli/).

### Connect to a host
<!-- {: .-snippet} -->

```bash
redis-cli -h 10.0.0.5 -p 6379 PING
redis-cli -u redis://localhost:6379/2 PING
```
<!-- {: data-highlight="-h; -p; -u"} -->

**Connects to a host.** Use `-h` for a remote server or `-u` for a full URI. The URI can select a database. See [redis-cli options](https://redis.io/docs/latest/develop/tools/cli/).

### Authenticate
<!-- {: .-snippet} -->

```bash
REDISCLI_AUTH=secret redis-cli PING
```
<!-- {: data-highlight="REDISCLI_AUTH"} -->

**Passes a password securely.** Using the environment variable avoids exposing it as an argument; the `-a` flag is visible in the process list. See [redis-cli authentication](https://redis.io/docs/latest/develop/tools/cli/).

### Select a database
<!-- {: .-snippet} -->

```bash
redis-cli -n 2 DBSIZE
```
<!-- {: data-highlight="-n 2"} -->

**Selects database 2.** The command runs against database index 2. Indices start at 0. See [redis-cli options](https://redis.io/docs/latest/develop/tools/cli/).

