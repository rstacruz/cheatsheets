---
title: How to create a constraint in Neo4j
link_title: Create a Neo4j constraint
subtitle: Enforce unique property values
logo: { src: /assets/logos/neo4j.svg }
category: Databases
layout: snippet
parent: /neo4j
description: "Use `CREATE CONSTRAINT person_email_unique FOR (p:Person) REQUIRE p.email IS UNIQUE` to reject duplicate property values."
last_verified_with: "Neo4j 2026.11.0, Cypher 25."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Neo4j cheatsheet
    url: ./neo4j
  - title: Create constraints
    url: https://neo4j.com/docs/cypher-manual/current/schema/constraints/create-constraints/
  - title: Show constraints
    url: https://neo4j.com/docs/cypher-manual/current/schema/constraints/list-constraints/
  - title: Drop constraints
    url: https://neo4j.com/docs/cypher-manual/current/schema/constraints/drop-constraints/
---

## Creating constraints
<!-- {: .-snippets} -->

### Require unique emails
<!-- {: .-snippet} -->

```cypher
CREATE CONSTRAINT person_email_unique
IF NOT EXISTS
FOR (p:Person) REQUIRE p.email IS UNIQUE
```
<!-- {: data-highlight="IS UNIQUE"} -->

**Rejects duplicate values.** The constraint also creates a backing range index, so `MERGE` lookups use an index. See [Create constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/create-constraints/).

### Enforce unique relationship
<!-- {: .-snippet} -->

```cypher
CREATE CONSTRAINT works_order_unique
IF NOT EXISTS
FOR ()-[r:WORKS_AT]-()
REQUIRE r.order IS UNIQUE
```
<!-- {: data-highlight="()-[r:WORKS_AT]-()"} -->

**Constrains relationship properties.** Relationship uniqueness uses `()-[r:TYPE]-()` around the pattern and accepts one property or a composite list. See [Create constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/create-constraints/).

### Require composite unique
<!-- {: .-snippet} -->

```cypher
CREATE CONSTRAINT person_name_unique
IF NOT EXISTS
FOR (p:Person)
REQUIRE (p.first, p.last) IS UNIQUE
```
<!-- {: data-highlight="(p.first, p.last)"} -->

**Requires a unique pair.** Composite uniqueness applies only when both properties are present; nodes missing a property are exempt. See [Create constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/create-constraints/).

### Show constraints
<!-- {: .-snippet} -->

```cypher
SHOW CONSTRAINTS
YIELD name, type, labelsOrTypes, properties
```
<!-- {: data-highlight="SHOW CONSTRAINTS"} -->

**Lists named constraints.** Use the `name` column with `DROP CONSTRAINT`; `type` identifies the constraint kind. See [Show constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/list-constraints/).

### Remove a constraint
<!-- {: .-snippet} -->

```cypher
DROP CONSTRAINT person_email_unique IF EXISTS
```
<!-- {: data-highlight="DROP CONSTRAINT"} -->

**Drops the rule and index.** Removing a uniqueness constraint also removes its backing index; `IF EXISTS` avoids an error when absent. See [Drop constraints](https://neo4j.com/docs/cypher-manual/current/schema/constraints/drop-constraints/).
