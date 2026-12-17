---
title: Neo4j
subtitle: Graph database with Cypher
logo: { src: /assets/logos/neo4j.svg }
category: Databases
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "Neo4j 2026.11.0, Cypher 25, cypher-shell 2026.11.0, Docker 29.10.1."
tier: t2
fragments:
  - "docker run"
  - "cypher-shell"
  - "CREATE (ada:Pers"
  - "MATCH (p:Person"
  - "MERGE (p:Person"
  - "WHERE p.age >="
  - "ORDER BY p.age"
  - "count(*)"
  - "OPTIONAL MATCH"
  - "NOT EXISTS {"
  - "SET p.age = 37"
  - "REMOVE p.seenAt"
  - "DELETE r"
  - "DETACH DELETE p"
  - "CREATE INDEX"
  - "FULLTEXT INDEX"
  - "IS UNIQUE"
  - "SHOW INDEXES"
  - "DROP CONSTRAINT"
keywords:
  - Neo4j cheatsheet
  - Cypher cheatsheet
  - Neo4j Cypher queries
  - Neo4j Docker
  - Neo4j indexes
intro: |
  [Neo4j](https://neo4j.com/docs/) is a graph database queried with Cypher. This reference covers Docker setup, graph patterns, MERGE, indexes, and constraints.
links:
  - title: Neo4j documentation
    url: https://neo4j.com/docs/
  - title: Cypher manual
    url: https://neo4j.com/docs/cypher-manual/current/
  - title: Cypher cheat sheet
    url: https://neo4j.com/docs/cypher-manual/current/cheat-sheet/
  - title: Docker image
    url: https://hub.docker.com/_/neo4j
---

## Get started
<!-- {: .-three-column} -->

### Start with Docker

```bash
docker run --name neo4j -d \
  -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/password \
  -v neo4j-data:/data \
  neo4j:2026.11.0
```
<!-- {: data-highlight="docker run"} -->

`NEO4J_AUTH` sets the initial password; the named volume keeps `/data` across restarts. Ports `7474` (Browser) and `7687` (Bolt) are published.

See: [Neo4j in Docker](https://neo4j.com/docs/operations-manual/current/docker/introduction/)

### Connect with cypher-shell

```bash
docker exec -it neo4j cypher-shell \
  -u neo4j -p password
```
<!-- {: data-highlight="cypher-shell"} -->

`cypher-shell` runs Cypher over Bolt; append a quoted query to run non-interactively.

See: [Cypher Shell](https://neo4j.com/docs/operations-manual/current/cypher-shell/)

### Use Neo4j Browser

```text
http://localhost:7474
```

Sign in as `neo4j` with the password from `NEO4J_AUTH`; Browser runs Cypher and draws graphs.

See: [Neo4j Browser](https://neo4j.com/docs/browser/)

## Create and match

### Create a pattern

![A Person node for Ada connected by a WORKS_AT relationship to a Company node for Acme](/assets/illustrations/neo4j-pattern.svg "Nodes carry labels and properties; a relationship has one type and a direction.")
<!-- {: .-figure } -->

```cypher
CREATE (ada:Person {name: 'Ada', age: 36})
  -[:WORKS_AT {since: 2020}]->
  (acme:Company {name: 'Acme'})
```
<!-- {: data-highlight="CREATE"} -->

A node has labels and properties; a relationship has one type and a direction. `CREATE` always inserts a new pattern.

See: [CREATE](https://neo4j.com/docs/cypher-manual/current/clauses/create/)

### Match patterns

```cypher
MATCH (p:Person)-[:WORKS_AT]->(c:Company)
RETURN p.name AS person, c.name AS company
```
<!-- {: data-highlight="MATCH"} -->

Patterns use parentheses for nodes and arrows for relationships; `RETURN` projects the columns.

See: [MATCH](https://neo4j.com/docs/cypher-manual/current/clauses/match/)

### Filter with WHERE

```cypher
MATCH (p:Person)
WHERE p.age >= 30 AND p.name STARTS WITH 'A'
RETURN p.name, p.age
ORDER BY p.age DESC
```
<!-- {: data-highlight="WHERE"} -->

`WHERE` attaches to the preceding `MATCH` and filters patterns before later clauses.

See: [WHERE](https://neo4j.com/docs/cypher-manual/current/clauses/where/)

### Merge nodes and relationships

#### Node

```cypher
MERGE (p:Person {email: 'ada@example.com'})
  ON CREATE SET p.createdAt = datetime()
  ON MATCH SET p.seenAt = datetime()
```
<!-- {: data-highlight="MERGE"} -->

#### Relationship

```cypher
MATCH (p:Person {email: 'ada@example.com'}),
  (c:Company {name: 'Acme'})
MERGE (p)-[:WORKS_AT]->(c)
```
<!-- {: data-highlight="MERGE"} -->

`MERGE` matches or creates; add a uniqueness constraint so the lookup uses an index. Bind endpoints first so it never creates duplicate nodes.

See: [MERGE](https://neo4j.com/docs/cypher-manual/current/clauses/merge/)

## Shape results
<!-- {: .-three-column} -->

### Sort and limit

```cypher
MATCH (p:Person)
RETURN p.name, p.age
ORDER BY p.age DESC, p.name
LIMIT 10
```
<!-- {: data-highlight="ORDER BY; LIMIT"} -->

`ORDER BY` sorts ascending by default; `DESC` reverses it, and `LIMIT` caps rows.

See: [ORDER BY](https://neo4j.com/docs/cypher-manual/current/clauses/order-by/), [LIMIT](https://neo4j.com/docs/cypher-manual/current/clauses/limit/)

### Count and group

```cypher
MATCH (p:Person)-[:WORKS_AT]->(c:Company)
RETURN c.name AS company,
  count(*) AS people
ORDER BY people DESC
```
<!-- {: data-highlight="count(*)"} -->

Rows group by the non-aggregated return items; `count(*)` counts each group's rows.

See: [Aggregating functions](https://neo4j.com/docs/cypher-manual/current/functions/aggregating/)

### Optional match

```cypher
MATCH (p:Person)
OPTIONAL MATCH (p)-[:WORKS_AT]->
  (c:Company)
RETURN p.name, c.name AS company
```
<!-- {: data-highlight="OPTIONAL MATCH"} -->

`OPTIONAL MATCH` keeps the left row and returns `null` when the pattern is missing.

See: [OPTIONAL MATCH](https://neo4j.com/docs/cypher-manual/current/clauses/optional-match/)

### Find isolated nodes

```cypher
MATCH (p:Person)
WHERE NOT EXISTS {
  MATCH (p)--()
}
RETURN p.name
```
<!-- {: data-highlight="NOT EXISTS"} -->

`NOT EXISTS { ... }` keeps nodes with no matching pattern; `(p)--()` checks any relationship in either direction.

See: [EXISTS subqueries](https://neo4j.com/docs/cypher-manual/current/subqueries/existential/)

## Change data
<!-- {: .-three-column} -->

### Set properties

```cypher
MATCH (p:Person {
  email: 'ada@example.com'
})
SET p.age = 37, p:Employee
RETURN p
```
<!-- {: data-highlight="SET"} -->

`SET` replaces properties and adds labels; `SET p += {...}` merges a map, and `null` removes a property.

See: [SET](https://neo4j.com/docs/cypher-manual/current/clauses/set/)

### Remove properties and labels

```cypher
MATCH (p:Person {
  email: 'ada@example.com'
})
REMOVE p.seenAt, p:Employee
RETURN p
```
<!-- {: data-highlight="REMOVE"} -->

`REMOVE` deletes properties and labels; deleting nodes or relationships uses `DELETE`.

See: [REMOVE](https://neo4j.com/docs/cypher-manual/current/clauses/remove/)

### Delete relationships

```cypher
MATCH (:Person {email: 'ada@example.com'})
  -[r:WORKS_AT]->()
DELETE r
```
<!-- {: data-highlight="DELETE"} -->

`DELETE` on a relationship removes the edge and keeps both nodes.

See: [DELETE](https://neo4j.com/docs/cypher-manual/current/clauses/delete/)

### Detach delete nodes

```cypher
MATCH (p:Person {
  email: 'ada@example.com'
})
DETACH DELETE p
```
<!-- {: data-highlight="DETACH DELETE"} -->

`DETACH DELETE` removes the node and every relationship attached to it; plain `DELETE` fails if any remain.

See: [DELETE](https://neo4j.com/docs/cypher-manual/current/clauses/delete/)

## Indexes and constraints

### Create an index

```cypher
CREATE INDEX person_name IF NOT EXISTS
FOR (p:Person) ON (p.name)
```
<!-- {: data-highlight="CREATE INDEX"} -->

The default range index speeds equality, range, and `STARTS WITH` lookups; `IF NOT EXISTS` makes creation idempotent.

See: [Create indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/create-indexes/)

### Composite index

```cypher
CREATE INDEX person_city_age IF NOT EXISTS
FOR (p:Person) ON (p.city, p.age)
```
<!-- {: data-highlight="(p.city, p.age)"} -->

A composite index covers queries that filter on the leading property or both properties together.

See: [Create indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/create-indexes/)

### Full-text index

#### Create

```cypher
CREATE FULLTEXT INDEX person_search IF NOT EXISTS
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

Full-text indexes find terms across text properties and return a relevance score. The `SEARCH` clause requires Cypher 25 and Neo4j 2026.09 or later.

See: [Full-text indexes](https://neo4j.com/docs/cypher-manual/current/indexes/search-indexes/full-text-indexes/)

### Enforce uniqueness

```cypher
CREATE CONSTRAINT person_email_unique IF NOT EXISTS
FOR (p:Person) REQUIRE p.email IS UNIQUE
```
<!-- {: data-highlight="IS UNIQUE"} -->

A uniqueness constraint rejects duplicate values and creates a backing range index. Existence, key, and property-type constraints require Enterprise Edition.

See: [Create constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/create-constraints/)

### Show schema

#### Indexes

```cypher
SHOW INDEXES
YIELD name, type, labelsOrTypes, properties, state
```
<!-- {: data-highlight="SHOW INDEXES"} -->

#### Constraints

```cypher
SHOW CONSTRAINTS
YIELD name, type, labelsOrTypes, properties
```
<!-- {: data-highlight="SHOW CONSTRAINTS"} -->

Index `state` is `ONLINE` when usable; indexes backing constraints appear in both lists.

See: [Show indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/list-indexes/), [Show constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/list-constraints/)

### Drop schema

#### Index

```cypher
DROP INDEX person_name IF EXISTS
```
<!-- {: data-highlight="DROP INDEX"} -->

#### Constraint

```cypher
DROP CONSTRAINT person_email_unique IF EXISTS
```
<!-- {: data-highlight="DROP CONSTRAINT"} -->

Dropping a uniqueness constraint also removes its backing index; `IF EXISTS` keeps the command idempotent.

See: [Drop indexes](https://neo4j.com/docs/cypher-manual/current/indexes/performance-indexes/drop-indexes/), [Drop constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/drop-constraints/)

## Also see

- [PostgreSQL cheatsheet](./postgresql)
- [MongoDB cheatsheet](./mongodb)
- [Redis cheatsheet](./redis)
