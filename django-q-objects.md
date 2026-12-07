---
title: How to combine Q objects in Django filters
link_title: Django Q objects
subtitle: OR, AND and NOT filters
logo: { set: icon-park-outline, name: branch }
category: Python
layout: snippet
parent: /django
description: 'Use `Q(price__lt=100) | Q(stock__gt=100)` for OR conditions and `~Q(status="old")` for NOT in queryset filters.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Q objects
    url: https://docs.djangoproject.com/en/6.1/ref/models/querysets/#q-objects
  - title: Django cheatsheet
    url: /django
---

## Q objects
<!-- {: .-snippets} -->

### Combine with OR
<!-- {: .-snippet} -->

```python
from django.db.models import Q

matched = Product.objects.filter(
    Q(price__lt=100) | Q(stock__gt=100)
)
list(matched.values_list("name", flat=True))
# ['Widget']
```
<!-- {: data-highlight="Q(price__lt=100) | Q(stock__gt=100)"} -->

**Matches either condition.** `|` combines expressions with OR; keyword arguments to `filter()` stay ANDed. See [Q objects](https://docs.djangoproject.com/en/6.1/ref/models/querysets/#q-objects).

### Negate a condition
<!-- {: .-snippet} -->

```python
list(Product.objects.filter(
    ~Q(status="old")
).values_list("name", flat=True))
# ['Widget', 'Gadget']
```
<!-- {: data-highlight="~Q("} -->

**Excludes matching rows.** `~` wraps a condition in SQL `NOT`; `exclude()` is the equivalent for simple keyword filters. See [Q objects](https://docs.djangoproject.com/en/6.1/ref/models/querysets/#q-objects).

### Group mixed conditions
<!-- {: .-snippet} -->

```python
q = Q(price__lt=100) | Q(stock__gt=100)
matched = Product.objects.filter(
    q & Q(status="new")
)
list(matched.values_list("name", flat=True))
# ['Widget']
```
<!-- {: data-highlight='q & Q(status="new")'} -->

**Controls grouping.** Keeping the OR in a named expression lets `&` apply AND to the whole group. See [Q objects](https://docs.djangoproject.com/en/6.1/ref/models/querysets/#q-objects).
