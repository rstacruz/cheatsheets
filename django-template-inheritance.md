---
title: How to extend a base template in Django
link_title: Django template inheritance
subtitle: Sharing layout across pages
logo: { set: icon-park-outline, name: layers }
category: Python
layout: snippet
parent: /django
description: 'Put `{% block content %}{% endblock %}` in a base template, then use `{% extends "shop/base.html" %}` in a child.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Template inheritance
    url: https://docs.djangoproject.com/en/6.1/ref/templates/language/#template-inheritance
  - title: Django cheatsheet
    url: /django
---

## Template inheritance
<!-- {: .-snippets} -->

### Extend a base
<!-- {: .-snippet} -->

#### shop/templates/shop/child.html

```html
{% extends "shop/base.html" %}
{% block content %}
  <h1>{{ product.name }}</h1>
{% endblock %}
```
<!-- {: data-highlight="{% extends "} -->

**Replaces a block.** The child's `<h1>` fills the parent's `content` block; `extends` must be the first tag. See [Template inheritance](https://docs.djangoproject.com/en/6.1/ref/templates/language/#template-inheritance).

### Define the base
<!-- {: .-snippet} -->

#### shop/templates/shop/base.html

```html
<html>
  <body>
    {% block content %}{% endblock %}
  </body>
</html>
```
<!-- {: data-highlight="{% block content %}"} -->

**Marks the slots.** Each `{% block %}` is a section a child may replace. See [Template inheritance](https://docs.djangoproject.com/en/6.1/ref/templates/language/#template-inheritance).

### Include a fragment
<!-- {: .-snippet} -->

#### shop/templates/shop/page.html

```html
{% include "shop/part.html" %}
```
<!-- {: data-highlight="{% include "} -->

**Inserts shared markup.** Unlike `extends`, `include` does not set up a parent-child block relationship. See [include](https://docs.djangoproject.com/en/6.1/ref/templates/builtins/#include).
