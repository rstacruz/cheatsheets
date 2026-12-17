---
title: How to create an index in Neo4j
link_title: Create a Neo4j index
subtitle: Speed up property lookups
logo: { src: /assets/logos/neo4j.svg }
category: Databases
layout: snippet
parent: /neo4j
description: "Use `CREATE INDEX person_name IF NOT EXISTS FOR (p:Person) ON (p.name)` to add a range index for property lookups."
last_verified_with: "Neo4j 2026.11.0, Cypher 25."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Neo4j cheatsheet
    url: ./neo4j
  - title: Create indexes
    url: https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/create-indexes/
  - title: Full-text indexes
    url: https://neo4j.com/docs/cypher-manual/current/indexes/search-indexes/full-text-indexes/
  - title: Show indexes
    url: https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/list-indexes/
---

## Creating indexes
<!-- {: .-snippets} -->

### Add a range index
<!-- {: .-snippet} -->

```cypher
CREATE INDEX person_name IF NOT EXISTS
FOR (p:Person) ON (p.name)
```
<!-- {: data-highlight="CREATE INDEX"} -->

**Indexes one property.** The default range index speeds `=`, ranges, `IN`, and `STARTS WITH` lookups on `Person.name`. See [Create indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/create-indexes/).

### Index composite properties
<!-- {: .-snippet} -->

```cypher
CREATE INDEX person_city_age IF NOT EXISTS
FOR (p:Person) ON (p.city, p.age)
```
<!-- {: data-highlight="(p.city, p.age)"} -->

**Covers multiple properties.** Put the equality-filtered property first; a composite index serves queries using the leading property or both. See [Create indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/create-indexes/).

### Index relationship properties
<!-- {: .-snippet} -->

```cypher
CREATE INDEX works_since IF NOT EXISTS
FOR ()-[r:WORKS_AT]-() ON (r.since)
```
<!-- {: data-highlight="()-[r:WORKS_AT]-()"} -->

**Indexes edges too.** Relationship indexes use the same `FOR` syntax with a relationship type and property. See [Create indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/create-indexes/).

### Create a full-text index
<!-- {: .-snippet} -->

#### Index

```cypher
CREATE FULLTEXT INDEX person_search
  IF NOT EXISTS
  FOR (n:Person) ON EACH [n.name, n.bio]
```
<!-- {: data-highlight="FULLTEXT INDEX"} -->

#### Query

```cypher
MATCH (n:Person)
  SEARCH n IN (
    FULLTEXT INDEX person_search
    FOR 'Ada'
    LIMIT 5
  )
  SCORE AS score
RETURN n.name, score
```
<!-- {: data-highlight="SEARCH"} -->

**Searches text with relevance.** Query the index with the `SEARCH ... FULLTEXT INDEX` clause; results include a relevance score. See [Full-text indexes](https://neo4j.com/docs/cypher-manual/current/indexes/search-indexes/full-text-indexes/).

### Check index state
<!-- {: .-snippet} -->

```cypher
SHOW INDEXES
YIELD name, type, state, populationPercent
```
<!-- {: data-highlight="SHOW INDEXES"} -->

**Shows build progress.** An index is usable once `state` is `ONLINE`; `POPULATING` means it is still building. See [Show indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/list-indexes/).
