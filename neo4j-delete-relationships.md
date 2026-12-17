---
title: How to delete relationships in Neo4j
link_title: Delete Neo4j relationships
subtitle: Remove edges without deleting nodes
logo: { src: /assets/logos/neo4j.svg }
category: Databases
layout: snippet
parent: /neo4j
description: "Use `MATCH (p:Person)-[r:WORKS_AT]->() DELETE r` to remove a relationship while keeping both nodes."
last_verified_with: "Neo4j 2026.11.0, Cypher 25."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Neo4j cheatsheet
    url: ./neo4j
  - title: DELETE
    url: https://neo4j.com/docs/cypher-manual/current/clauses/delete/
---

## Deleting relationships
<!-- {: .-snippets} -->

### Delete by type
<!-- {: .-snippet} -->

```cypher
MATCH (p:Person)-[r:WORKS_AT]->()
DELETE r
```
<!-- {: data-highlight="DELETE r"} -->

**Removes matching edges.** The relationship variable `r` deletes only the edge; both `Person` and the target node remain. See [DELETE](https://neo4j.com/docs/cypher-manual/current/clauses/delete/).

### Delete between two nodes
<!-- {: .-snippet} -->

```cypher
MATCH (:Person {name: 'Ada'})-[r:WORKS_AT]->
  (:Company {name: 'Acme'})
DELETE r
```
<!-- {: data-highlight="(:Person {name: 'Ada'});(:Company {name: 'Acme'})"} -->

**Targets both endpoints.** Bind both nodes and the relationship type when only one specific connection should go. See [DELETE](https://neo4j.com/docs/cypher-manual/current/clauses/delete/).

### Delete all node relationships
<!-- {: .-snippet} -->

```cypher
MATCH (:Person {name: 'Ada'})-[r]-()
DELETE r
```
<!-- {: data-highlight="-[r]-()"} -->

**Drops every attached edge.** Omitting the relationship type and direction matches relationships in either direction. See [DELETE](https://neo4j.com/docs/cypher-manual/current/clauses/delete/).

### Detach delete a node
<!-- {: .-snippet} -->

```cypher
MATCH (p:Person {name: 'Ada'})
DETACH DELETE p
```
<!-- {: data-highlight="DETACH DELETE"} -->

**Deletes node and edges.** Plain `DELETE` fails while relationships exist; `DETACH DELETE` removes them first. See [DELETE](https://neo4j.com/docs/cypher-manual/current/clauses/delete/).
