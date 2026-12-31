---
title: How to run Neo4j in Docker
link_title: Run Neo4j in Docker
subtitle: Start a local graph database
logo: { src: /assets/logos/neo4j.svg }
category: Databases
layout: snippet
parent: /neo4j
description: "Run `docker run -d -p 7474:7474 -p 7687:7687 -e NEO4J_AUTH=neo4j/password neo4j:2026.11.0` to start Neo4j locally."
last_verified_with: "Neo4j 2026.11.0, Cypher 25, cypher-shell 2026.11.0, Docker 29.10.1."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Neo4j cheatsheet
    url: ./neo4j
  - title: Neo4j in Docker
    url: https://neo4j.com/docs/operations-manual/current/docker/introduction/
  - title: Cypher Shell
    url: https://neo4j.com/docs/operations-manual/current/cypher-shell/
  - title: Neo4j Browser
    url: https://neo4j.com/docs/browser/
---

## Running in Docker
<!-- {: .-snippets} -->

### Start a server
<!-- {: .-snippet} -->

```bash
docker run --name neo4j -d \
  -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/password \
  -v neo4j-data:/data \
  neo4j:2026.11.0
```
<!-- {: data-highlight="docker run"} -->

**Starts Neo4j detached.** Publishes Browser (`7474`) and Bolt (`7687`), sets the first password, and keeps `/data` in the `neo4j-data` volume. See [Neo4j in Docker](https://neo4j.com/docs/operations-manual/current/docker/introduction/).

### Connect to the shell
<!-- {: .-snippet} -->

```bash
docker exec -it neo4j cypher-shell \
  -u neo4j -p password
```
<!-- {: data-highlight="cypher-shell"} -->

**Runs Cypher inside the container.** Open an interactive shell, or append a quoted query to execute one statement. See [Cypher Shell](https://neo4j.com/docs/operations-manual/current/cypher-shell/).

### Open Neo4j Browser
<!-- {: .-snippet} -->

```text
http://localhost:7474
```
<!-- {: data-highlight="http://localhost:7474"} -->

**Opens the query console.** Sign in as `neo4j` with the password from `NEO4J_AUTH`; Browser visualizes result graphs. See [Neo4j Browser](https://neo4j.com/docs/browser/).

### Follow logs
<!-- {: .-snippet} -->

```bash
docker logs -f neo4j
```
<!-- {: data-highlight="docker logs"} -->

**Streams server startup logs.** The database is ready when the log reports `Started.`; stop following with Ctrl-C. See [Neo4j in Docker](https://neo4j.com/docs/operations-manual/current/docker/introduction/).

### Remove the container
<!-- {: .-snippet} -->

```bash
docker rm -f neo4j
```
<!-- {: data-highlight="docker rm -f"} -->

**Removes the container.** `-f` stops it first; the `neo4j-data` volume survives so a new container can reuse it. See [Neo4j in Docker](https://neo4j.com/docs/operations-manual/current/docker/introduction/).
