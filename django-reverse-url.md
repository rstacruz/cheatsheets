---
title: How to reverse a named URL in Django
link_title: Django reverse URL
subtitle: Building paths from route names
logo: { set: icon-park-outline, name: undo }
category: Python
layout: snippet
parent: /django
description: 'Call `reverse("shop:detail", args=["widget"])` to build `/shop/products/widget/` from a named URL pattern.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: reverse()
    url: https://docs.djangoproject.com/en/6.1/ref/urlresolvers/#django.urls.reverse
  - title: Django cheatsheet
    url: /django
---

## Named URLs
<!-- {: .-snippets} -->

### Reverse with arguments
<!-- {: .-snippet} -->

```python
from django.urls import reverse

reverse("shop:detail", args=["widget"])
# "/shop/products/widget/"
```
<!-- {: data-highlight="args="} -->

**Builds the path.** Positional `args` fill URL converters in order; use `kwargs={"slug": "widget"}` for named captures. See [reverse()](https://docs.djangoproject.com/en/6.1/ref/urlresolvers/#django.urls.reverse).

### Reverse without arguments
<!-- {: .-snippet} -->

```python
reverse("shop:list")
# "/shop/"
```
<!-- {: data-highlight='reverse("shop:list")'} -->

**Resolves the route name.** The namespace prefix comes from `app_name` in the app's `urls.py`. See [URL namespaces](https://docs.djangoproject.com/en/6.1/topics/http/urls/#url-namespaces).

### Reverse in a template
<!-- {: .-snippet} -->

```html
<a href="{% url 'shop:detail' 'widget' %}">
  Widget
</a>
```
<!-- {: data-highlight="{% url"} -->

**Uses the same lookup.** The `{% url %}` tag accepts the same arguments as `reverse()`. See [url](https://docs.djangoproject.com/en/6.1/ref/templates/builtins/#url).
