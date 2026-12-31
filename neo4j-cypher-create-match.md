---
title: How to create and match nodes in Neo4j
link_title: Create and match nodes
subtitle: Create patterns and query them
logo: { src: /assets/logos/neo4j.svg }
category: Databases
layout: snippet
parent: /neo4j
description: "Use `CREATE (p:Person {name: 'Ada', age: 36})` to add a node, then `MATCH (p:Person {name: 'Ada'}) RETURN p` to read it back."
last_verified_with: "Neo4j 2026.11.0, Cypher 25."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Neo4j cheatsheet
    url: ./neo4j
  - title: CREATE
    url: https://neo4j.com/docs/cypher-manual/current/clauses/create/
  - title: MATCH
    url: https://neo4j.com/docs/cypher-manual/current/clauses/match/
---

## Creating and matching
<!-- {: .-snippets} -->

### Create a node
<!-- {: .-snippet} -->

```cypher
CREATE (p:Person {name: 'Ada', age: 36})
```
<!-- {: data-highlight="CREATE"} -->

**Adds a new node.** Labels classify nodes and properties store values; running `CREATE` twice adds two nodes. See [CREATE](https://neo4j.com/docs/cypher-manual/current/clauses/create/).

### Create a relationship
<!-- {: .-snippet} -->

```cypher
CREATE (ada:Person {name: 'Ada'})
  -[:WORKS_AT {since: 2020}]->
  (acme:Company {name: 'Acme'})
```
<!-- {: data-highlight="[:WORKS_AT {since: 2020}]"} -->

**Links two new nodes.** A relationship has one type and a direction; the arrow defines which node is the start. See [CREATE](https://neo4j.com/docs/cypher-manual/current/clauses/create/).

### Match a node
<!-- {: .-snippet} -->

```cypher
MATCH (p:Person {name: 'Ada'})
RETURN p
```
<!-- {: data-highlight="MATCH"} -->

**Reads matching nodes.** Anchor a pattern on a label and use property filters in braces to select the node. See [MATCH](https://neo4j.com/docs/cypher-manual/current/clauses/match/).

### Traverse relationships
<!-- {: .-snippet} -->

```cypher
MATCH (p:Person)-[:WORKS_AT]->(c:Company)
RETURN p.name AS person, c.name AS company
```
<!-- {: data-highlight="[:WORKS_AT]"} -->

**Traverses matching relationships.** Parentheses match nodes and arrows match directed relationships; `RETURN` projects fields. See [MATCH](https://neo4j.com/docs/cypher-manual/current/clauses/match/).

### Filter matches
<!-- {: .-snippet} -->

```cypher
MATCH (p:Person)-[:WORKS_AT]->(c:Company)
WHERE p.age >= 30
RETURN p.name, c.name
```
<!-- {: data-highlight="WHERE"} -->

**Filters matched rows.** Use `WHERE` with comparisons, `IN`, or `STARTS WITH`; it belongs to the preceding `MATCH`. See [WHERE](https://neo4j.com/docs/cypher-manual/current/clauses/where/).
