---
title: How to create and apply Django migrations
link_title: Django migrations
subtitle: Applying database changes
logo: { set: icon-park-outline, name: data-server }
category: Python
layout: snippet
parent: /django
description: 'Run `python manage.py makemigrations shop` then `python manage.py migrate` to apply model changes to the database.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Migrations
    url: https://docs.djangoproject.com/en/6.1/topics/migrations/
  - title: Django cheatsheet
    url: /django
---

## Migrations
<!-- {: .-snippets} -->

### Create and apply
<!-- {: .-snippet} -->

#### Generate

```sh
python manage.py makemigrations shop
```
<!-- {: data-highlight="makemigrations shop"} -->

#### Apply

```sh
python manage.py migrate
```
<!-- {: data-highlight="manage.py migrate"} -->

**Generates and applies migrations.** Run both after editing models; the second command updates the database. See [Migrations](https://docs.djangoproject.com/en/6.1/topics/migrations/).

### Inspect status
<!-- {: .-snippet} -->

```sh
python manage.py showmigrations shop
```
<!-- {: data-highlight="showmigrations"} -->

#### Output

```text
shop
 [X] 0001_initial
```

**Shows applied files.** `[X]` marks a migration already applied to the database. See [django-admin](https://docs.djangoproject.com/en/6.1/ref/django-admin/#django-admin-showmigrations).

### Reverse a migration
<!-- {: .-snippet} -->

```sh
python manage.py migrate shop zero
```
<!-- {: data-highlight="shop zero"} -->

**Unapplies an app's migrations.** Give a migration name instead of `zero` to roll back to that point. See [migrate](https://docs.djangoproject.com/en/6.1/ref/django-admin/#django-admin-migrate).
