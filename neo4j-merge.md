---
title: How to upsert nodes with MERGE in Neo4j
link_title: Upsert with MERGE
subtitle: Match or create without duplicates
logo: { src: /assets/logos/neo4j.svg }
category: Databases
layout: snippet
parent: /neo4j
description: "Use `MERGE (p:Person {email: 'ada@example.com'})` to match or create a node, then branch with `ON CREATE` and `ON MATCH`."
last_verified_with: "Neo4j 2026.11.0, Cypher 25."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Neo4j cheatsheet
    url: ./neo4j
  - title: MERGE
    url: https://neo4j.com/docs/cypher-manual/current/clauses/merge/
  - title: Create constraints
    url: https://neo4j.com/docs/cypher-manual/current/schema/constraints/create-constraints/
---

## Merging nodes
<!-- {: .-snippets} -->

### Merge a node
<!-- {: .-snippet} -->

```cypher
MERGE (p:Person {email: 'ada@example.com'})
RETURN p
```
<!-- {: data-highlight="MERGE"} -->

**Matches or creates once.** Running the same `MERGE` again reuses the existing `Person` node instead of adding a duplicate. See [MERGE](https://neo4j.com/docs/cypher-manual/current/clauses/merge/).

### Set fields by outcome
<!-- {: .-snippet} -->

```cypher
MERGE (p:Person {email: 'ada@example.com'})
  ON CREATE SET p.createdAt = datetime()
  ON MATCH SET p.seenAt = datetime()
RETURN p
```
<!-- {: data-highlight="ON CREATE; ON MATCH"} -->

**Branches on the result.** `ON CREATE` runs only when the node is inserted; `ON MATCH` runs when it already exists. See [MERGE](https://neo4j.com/docs/cypher-manual/current/clauses/merge/).

### Merge a relationship
<!-- {: .-snippet} -->

```cypher
MATCH (p:Person {email: 'ada@example.com'}),
  (c:Company {name: 'Acme'})
MERGE (p)-[:WORKS_AT]->(c)
```
<!-- {: data-highlight="MATCH"} -->

**Binds endpoints before merging.** Matching both nodes first stops `MERGE` from creating duplicate `Company` nodes. See [MERGE](https://neo4j.com/docs/cypher-manual/current/clauses/merge/).

### Make MERGE safe
<!-- {: .-snippet} -->

```cypher
CREATE CONSTRAINT person_email_unique
  IF NOT EXISTS
FOR (p:Person) REQUIRE p.email IS UNIQUE
```
<!-- {: data-highlight="IS UNIQUE"} -->

**Indexes the merge lookup.** The uniqueness constraint creates a backing index and stops concurrent writes from adding duplicate emails. See [Create constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/create-constraints/).
