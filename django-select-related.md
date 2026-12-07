---
title: How to avoid extra queries with select_related in Django
link_title: Django select_related
subtitle: Loading related objects efficiently
logo: { set: icon-park-outline, name: link }
category: Python
layout: snippet
parent: /django
description: 'Use `select_related("category")` to join a foreign key in one query, or `prefetch_related("tags")` for many-to-many fields.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Database optimization
    url: https://docs.djangoproject.com/en/6.1/topics/db/optimization/
  - title: Django cheatsheet
    url: /django
---

## Related objects
<!-- {: .-snippets} -->

### Join a foreign key
<!-- {: .-snippet} -->

```python
products = Product.objects.select_related(
    "category"
)
product = products.first()
product.category.name
# "Tools"
```
<!-- {: data-highlight="select_related("} -->

**Fetches in one query.** An SQL join loads the related category with each row; without it, each product needs its own lookup. See [select_related](https://docs.djangoproject.com/en/6.1/ref/models/querysets/#select-related).

### Prefetch many-to-many
<!-- {: .-snippet} -->

```python
products = Product.objects.prefetch_related(
    "tags"
)
tags = products.first().tags.all()
[t.name for t in tags]
# ['sale', 'new']
```
<!-- {: data-highlight="prefetch_related("} -->

**Adds one query.** The relation is loaded in a second query, not once per product. See [prefetch_related](https://docs.djangoproject.com/en/6.1/ref/models/querysets/#prefetch-related).

### Spot the N+1 pattern
<!-- {: .-snippet} -->

```python
for product in Product.objects.all():
    print(product.category.name)
```
<!-- {: data-highlight="product.category.name"} -->

**Runs a query per row.** Accessing a forward key on a fresh instance without `select_related()` hits the database for each product. See [Database optimization](https://docs.djangoproject.com/en/6.1/topics/db/optimization/).
