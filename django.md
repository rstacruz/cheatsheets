---
title: Django
subtitle: Python web framework
logo: { set: simple-icons, name: django }
category: Python
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Django 6.1.4."
tier: t2
fragments:
  - "startproject"
  - "startapp"
  - "makemigrations"
  - "python manage.py"
  - "models.Model"
  - "CharField("
  - "auto_now_add"
  - ".objects.filter("
  - "select_related("
  - "prefetch_related"
  - "Q(price__"
  - 'F("stock")'
  - 'path("",'
  - "reverse("
  - "{% extends "
  - "{{ product."
  - "ModelForm"
  - "@login_required"
  - "list_display"
  - "collectstatic"
keywords: [Django, Django ORM, Python web framework, ModelForm, migrations, Django templates]
intro: |
  Django is a Python web framework for building database-backed sites with an ORM, templates, forms, and admin.
links:
  - title: Django documentation
    url: https://docs.djangoproject.com/en/6.1/
  - title: Getting started
    url: https://docs.djangoproject.com/en/6.1/intro/
  - title: GitHub repository
    url: https://github.com/django/django
---

## Get started
<!-- {: .-three-column} -->

### Create a project

```sh
pip install django
django-admin startproject mysite
cd mysite
python manage.py startapp shop
```
<!-- {: data-highlight="django-admin startproject"} -->

`django-admin` works outside a project; `manage.py` reads the project's settings.

See: [Tutorial 1](https://docs.djangoproject.com/en/6.1/intro/tutorial01/)

### Run the dev server

```sh
python manage.py migrate
python manage.py runserver
```
<!-- {: data-highlight="manage.py runserver"} -->

Migrate first, then open `http://127.0.0.1:8000`.

See: [Tutorial 1](https://docs.djangoproject.com/en/6.1/intro/tutorial01/)

### Configure settings

```python
import os

SECRET_KEY = os.environ["SECRET_KEY"]
DEBUG = False
ALLOWED_HOSTS = ["example.com"]
INSTALLED_APPS += ["shop"]
```
<!-- {: data-highlight="SECRET_KEY"} -->

Keep secrets out of source control; never deploy with `DEBUG = True`.

See: [Deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)

## Models

### Define a model

```python
from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    price = models.DecimalField(
        max_digits=10, decimal_places=2
    )
    stock = models.IntegerField(default=0)
    status = models.CharField(
        max_length=20, default="new"
    )
    created = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.name
```
<!-- {: data-highlight="models.Model"} -->

`__str__` gives readable admin and shell output.

See: [Models](https://docs.djangoproject.com/en/6.1/topics/db/models/)

### Field options

| Option               | Effect                       |
| -------------------- | ---------------------------- |
| `null=True`          | Allows SQL `NULL`            |
| `blank=True`         | Allows an empty form value   |
| `db_index=True`      | Indexes a lookup field       |
| `unique=True`        | Enforces uniqueness          |
| `auto_now_add=True`  | Sets a timestamp on create   |
| `auto_now=True`      | Sets a timestamp on save     |
| `default=list`       | Supplies a default value     |
<!-- {: .-headers} -->

`blank` controls validation; `null` controls the database.

See: [Fields](https://docs.djangoproject.com/en/6.1/ref/models/fields/)

### Relationships

```python
class Category(models.Model):
    name = models.CharField(max_length=50)

class Tag(models.Model):
    name = models.CharField(max_length=50)

class Product(models.Model):
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name="products",
    )
    tags = models.ManyToManyField(Tag, blank=True)
```
<!-- {: data-highlight="ForeignKey("} -->

`related_name` sets the reverse accessor; `on_delete` is required.

See: [Relationships](https://docs.djangoproject.com/en/6.1/topics/db/models/#relationships)

### Meta options

```python
from django.db import models

class Meta:
    ordering = ["-created"]
    indexes = [
        models.Index(fields=["name"])
    ]
```
<!-- {: data-highlight="ordering"} -->

`ordering` supplies the default `order_by()` when a query has none.

See: [Model options](https://docs.djangoproject.com/en/6.1/ref/models/options/)

## Migrations
<!-- {: .-three-column} -->

### Create migrations

```sh
python manage.py makemigrations shop
python manage.py migrate
```
<!-- {: data-highlight="makemigrations shop"} -->

Generate changes after editing models, then apply them.

See: [Migrations](https://docs.djangoproject.com/en/6.1/topics/migrations/)

### Inspect migrations

```sh
python manage.py showmigrations shop
python manage.py migrate shop 0002
python manage.py migrate shop zero
```
<!-- {: data-highlight="showmigrations"} -->

Migrate to a named revision; `zero` unapplies all of an app's migrations.

See: [django-admin](https://docs.djangoproject.com/en/6.1/ref/django-admin/)

### Data migration

```python
from django.db import migrations


def set_slug(apps, schema_editor):
    Product = apps.get_model(
        "shop", "Product"
    )
    for product in Product.objects.all():
        product.slug = (
            product.name.lower()
        )
        product.save(
            update_fields=["slug"]
        )


class Migration(migrations.Migration):
    dependencies = [
        ("shop", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(
            set_slug,
            reverse_code=(
                migrations.RunPython.noop
            ),
        )
    ]
```
<!-- {: data-highlight="RunPython"} -->

Use the historical `apps` registry, not the current model classes.

See: [Writing migrations](https://docs.djangoproject.com/en/6.1/howto/writing-migrations/)

## Queries
<!-- {: .-three-column} -->

### Fetch rows

```python
Product.objects.all()
Product.objects.get(id=1)
Product.objects.filter(price__lt=100)
Product.objects.exclude(stock=0)
```

`get()` raises `DoesNotExist` when no row matches.

See: [QuerySets](https://docs.djangoproject.com/en/6.1/topics/db/queries/)

### Field lookups

```python
Product.objects.filter(
    name__icontains="widget"
)
Product.objects.filter(id__in=[1, 2])
Product.objects.filter(
    price__gte=10, price__lte=50
)
```
<!-- {: data-highlight="name__icontains; id__in; price__gte"} -->

Double underscores separate the field from the lookup.

See: [Field lookups](https://docs.djangoproject.com/en/6.1/ref/models/querysets/#field-lookups)

### Order and slice

```python
Product.objects.order_by("-created")[:10]
Product.objects.values("name", "price")
Product.objects.count()
```
<!-- {: data-highlight="order_by(; [:10]"} -->

Slicing maps to SQL `LIMIT`; `values()` returns dictionaries.

See: [QuerySets](https://docs.djangoproject.com/en/6.1/topics/db/queries/)

### Follow relations

```python
Product.objects.select_related("category")
Product.objects.prefetch_related("tags")
Category.objects.prefetch_related(
    "products"
)
```
<!-- {: data-highlight="select_related(; prefetch_related("} -->

`select_related` joins forward keys; `prefetch_related` uses a second query.

See: [Database optimization](https://docs.djangoproject.com/en/6.1/topics/db/optimization/)

### Aggregate

```python
from django.db.models import Avg, Count

Product.objects.aggregate(Avg("price"))
Category.objects.annotate(
    total=Count("products")
)
```
<!-- {: data-highlight="aggregate(; annotate("} -->

`aggregate()` returns one row; `annotate()` adds a value per row.

See: [Aggregation](https://docs.djangoproject.com/en/6.1/topics/db/aggregation/)

## Advanced queries
<!-- {: .-three-column} -->

### Combine with Q

```python
from django.db.models import Q

Product.objects.filter(
    Q(price__lt=10) | Q(stock__gt=100)
)
Product.objects.filter(~Q(status="old"))
```
<!-- {: data-highlight="Q("} -->

`|` is OR, `&` is AND, and `~` is NOT.

See: [Q objects](https://docs.djangoproject.com/en/6.1/ref/models/querysets/#q-objects)

### Update with F

```python
from django.db.models import F

Product.objects.filter(
    stock__lt=10
).update(stock=F("stock") + 1)
```
<!-- {: data-highlight="F("} -->

`F()` references a column in SQL, avoiding read-modify-write races.

See: [F expressions](https://docs.djangoproject.com/en/6.1/ref/models/expressions/#f-expressions)

### Bulk writes

```python
category = Category.objects.get(
    name="Tools"
)
Product.objects.bulk_create([
    Product(
        name="A", slug="a", price=1,
        category=category
    ),
    Product(
        name="B", slug="b", price=2,
        category=category
    ),
])
Product.objects.filter(
    id__in=[1, 2]
).update(status="active")
```
<!-- {: data-highlight="bulk_create("} -->

`bulk_create()` skips `save()` and signals; `update()` bypasses `save()` too.

See: [QuerySets](https://docs.djangoproject.com/en/6.1/ref/models/querysets/)

## Views and URLs
<!-- {: .-three-column} -->

### Function view

```python
from django.shortcuts import render

def product_list(request):
    products = Product.objects.all()
    return render(
        request, "shop/list.html",
        {"products": products},
    )
```
<!-- {: data-highlight="render("} -->

`render()` combines a template, a context, and the request.

See: [Shortcuts](https://docs.djangoproject.com/en/6.1/topics/http/shortcuts/)

### Detail view

```python
from django.shortcuts import (
    get_object_or_404
)

def product_detail(request, slug):
    product = get_object_or_404(
        Product, slug=slug
    )
    return render(
        request, "shop/detail.html",
        {"product": product},
    )
```
<!-- {: data-highlight="get_object_or_404("} -->

Returns 404 instead of raising `DoesNotExist`.

See: [Shortcuts](https://docs.djangoproject.com/en/6.1/topics/http/shortcuts/)

### Class-based view

```python
from django.views.generic import ListView

class ProductListView(ListView):
    model = Product
    template_name = "shop/list.html"
    paginate_by = 20
```
<!-- {: data-highlight="ProductListView(ListView)"} -->

Override `get_queryset()` to filter the rows the view lists.

See: [Generic display views](https://docs.djangoproject.com/en/6.1/topics/class-based-views/generic-display/)

### URL patterns

```python
from django.urls import path
from . import views

app_name = "shop"

urlpatterns = [
    path(
        "", views.product_list,
        name="list",
    ),
    path(
        "products/<slug:slug>/",
        views.product_detail,
        name="detail",
    ),
]
```
<!-- {: data-highlight="path("} -->

`name=` lets templates and `reverse()` refer to a route without hardcoding paths. Include this module as `path("shop/", include("shop.urls"))`.

See: [URL dispatcher](https://docs.djangoproject.com/en/6.1/topics/http/urls/)

### Path converters

| Converter | Matches                          |
| --------- | -------------------------------- |
| `str`     | Nonempty text without `/`        |
| `int`     | Zero or positive integer         |
| `slug`    | ASCII letters, digits, `-`, `_`  |
| `uuid`    | A formatted UUID                 |
| `path`    | Any nonempty string, including `/` |
<!-- {: .-headers} -->

Use `<int:pk>` to pass the value as an integer argument.

See: [Path converters](https://docs.djangoproject.com/en/6.1/topics/http/urls/#path-converters)

### Reverse URLs

```python
from django.urls import reverse

reverse("shop:detail", args=["widget"])
# "/shop/products/widget/"
```
<!-- {: data-highlight="reverse("} -->

`reverse()` resolves a route name; use `{% url %}` in templates. The `/shop/` prefix comes from the project's `include()`.

See: [reverse()](https://docs.djangoproject.com/en/6.1/ref/urlresolvers/#django.urls.reverse)

## Templates
<!-- {: .-three-column} -->

### Variables and filters

```html
{{ product.name }}
{{ product.price|floatformat:2 }}
{{ product.description|default:"None" }}
```
<!-- {: data-highlight="floatformat:2"} -->

Filters are separated by `|` and can take arguments after `:`.

See: [Template language](https://docs.djangoproject.com/en/6.1/ref/templates/language/)

### Tags

```html
{% if product.in_stock %}
  <p>Available</p>
{% endif %}

{% for product in products %}
  {{ product.name }}
{% empty %}
  <p>No products</p>
{% endfor %}
```
<!-- {: data-highlight="{% empty %}"} -->

`{% empty %}` renders when the loop has no items.

See: [Template language](https://docs.djangoproject.com/en/6.1/ref/templates/language/)

### Inheritance

#### Base

```html
<html>
  <body>
    {% block content %}{% endblock %}
  </body>
</html>
```

#### Child

```html
{% extends "base.html" %}
{% block content %}
  {{ product.name }}
{% endblock %}
```
<!-- {: data-highlight="{% extends "} -->

`extends` must be the first tag; `{% include %}` inserts a fragment.

See: [Template inheritance](https://docs.djangoproject.com/en/6.1/ref/templates/language/#template-inheritance)

### Static files

```html
{% load static %}
<link rel="stylesheet"
  href="{% static 'shop/style.css' %}">
```
<!-- {: data-highlight="{% static 'shop/style.css' %}"} -->

Static files live in `app/static/`; collect them for deployment.

See: [Static files](https://docs.djangoproject.com/en/6.1/howto/static-files/)

## Forms
<!-- {: .-three-column} -->

### ModelForm

```python
from django import forms
from .models import Product

class ProductForm(forms.ModelForm):
    class Meta:
        model = Product
        fields = ["name", "price"]
```
<!-- {: data-highlight="ModelForm"} -->

Prefer an explicit `fields` list over `fields = "__all__"`.

See: [ModelForms](https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/)

### Validate a field

```python
def clean_price(self):
    price = self.cleaned_data["price"]
    if price <= 0:
        raise forms.ValidationError(
            "Price must be positive"
        )
    return price
```
<!-- {: data-highlight="clean_price("} -->

`clean_<field>()` runs per field; `clean()` validates across fields.

See: [Cleaning and validating](https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/#overriding-the-clean-method)

### Save with commit=False

```python
form = ProductForm(request.POST)
if form.is_valid():
    product = form.save(commit=False)
    product.status = "active"
    product.save()
```
<!-- {: data-highlight="commit=False"} -->

Set extra fields before the write; call `save_m2m()` for many-to-many fields.

See: [The save() method](https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/#the-save-method)

### Render a form

```html
<form method="post">
  {% csrf_token %}
  {{ form.as_p }}
  <button type="submit">Save</button>
</form>
```
<!-- {: data-highlight="{% csrf_token %}"} -->

Include the token on every POST form; loop over fields for custom markup.

See: [CSRF protection](https://docs.djangoproject.com/en/6.1/howto/csrf/)

## Authentication
<!-- {: .-three-column} -->

### Log in and out

```python
from django.contrib.auth import (
    authenticate, login, logout
)

user = authenticate(
    request, username=name, password=pw
)
if user is not None:
    login(request, user)

logout(request)
```
<!-- {: data-highlight="login(request; logout(request"} -->

`login()` stores the user in the session; `logout()` clears it.

See: [Auth](https://docs.djangoproject.com/en/6.1/topics/auth/default/)

### Protect a view

```python
from django.contrib.auth.decorators \
    import login_required

@login_required
def profile(request):
    ...
```
<!-- {: data-highlight="@login_required"} -->

Anonymous requests redirect to `LOGIN_URL`; use `LoginRequiredMixin` for CBVs.

See: [login_required](https://docs.djangoproject.com/en/6.1/topics/auth/default/#the-login-required-decorator)

### Create a user

```python
from django.contrib.auth import (
    get_user_model
)

User = get_user_model()
user = User.objects.create_user(
    username="ada", password="secret"
)
```
<!-- {: data-highlight="create_user("} -->

`create_user()` hashes the password; `create_superuser()` sets staff flags.

See: [Creating users](https://docs.djangoproject.com/en/6.1/topics/auth/default/#creating-users)

## Admin
<!-- {: .-three-column} -->

### Register a model

```python
from django.contrib import admin
from .models import Product

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    pass
```
<!-- {: data-highlight="@admin.register("} -->

`admin.site.register(Product)` registers the model with its default display.

See: [Admin site](https://docs.djangoproject.com/en/6.1/ref/contrib/admin/)

### Customize the list

```python
class ProductAdmin(admin.ModelAdmin):
    list_display = [
        "name", "price", "stock"
    ]
    list_filter = ["status", "created"]
    search_fields = [
        "name", "description"
    ]
```
<!-- {: data-highlight="list_display"} -->

`list_editable` allows inline edits; `prepopulated_fields` can build slugs.

See: [ModelAdmin options](https://docs.djangoproject.com/en/6.1/ref/contrib/admin/#modeladmin-options)

### Inlines and actions

#### Inline

```python
class ProductInline(admin.TabularInline):
    model = Product
```
<!-- {: data-highlight="TabularInline"} -->

#### Action

```python
def archive(modeladmin, request,
            queryset):
    queryset.update(status="archived")
```
<!-- {: data-highlight="queryset.update("} -->

Set `inlines = [ProductInline]` on the parent admin and `actions = [archive]`.

See: [Admin inlines](https://docs.djangoproject.com/en/6.1/ref/contrib/admin/#inlinemodeladmin-objects)

## Testing
<!-- {: .-three-column} -->

### TestCase

```python
from django.test import TestCase
from .models import Category, Product

class ProductTests(TestCase):
    def setUp(self):
        cat = Category.objects.create(
            name="Tools"
        )
        Product.objects.create(
            name="Widget", price=10,
            slug="widget", category=cat
        )

    def test_price(self):
        self.assertEqual(
            Product.objects.get().price,
            10,
        )
```
<!-- {: data-highlight="ProductTests(TestCase)"} -->

`TestCase` wraps each test in a transaction and adds assertion helpers.

See: [Test tools](https://docs.djangoproject.com/en/6.1/topics/testing/tools/)

### Request client

```python
from django.test import Client

client = Client()
response = client.get("/")
assert response.status_code == 200
```
<!-- {: data-highlight="Client()"} -->

`client.post(path, data)` sends form data; `follow=True` follows redirects.

See: [The test client](https://docs.djangoproject.com/en/6.1/topics/testing/tools/#the-test-client)

### Run tests

```sh
python manage.py test shop
python manage.py test \
  shop.tests.ProductTests
python manage.py test --parallel
```
<!-- {: data-highlight="manage.py test"} -->

Discovery finds `test*.py` files under the current directory.

See: [Running tests](https://docs.djangoproject.com/en/6.1/topics/testing/overview/#running-tests)

## Deploy
<!-- {: .-three-column} -->

### Check the project

```sh
python manage.py check --deploy
```
<!-- {: data-highlight="check --deploy"} -->

Reports missing security settings before going live.

See: [Deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)

### Collect static files

```sh
python manage.py collectstatic
```
<!-- {: data-highlight="collectstatic"} -->

Copies files from `static/` into `STATIC_ROOT` for the web server.

See: [Deploying static files](https://docs.djangoproject.com/en/6.1/howto/static-files/deployment/)

### Serve with Gunicorn

```sh
gunicorn mysite.wsgi:application \
  --bind 0.0.0.0:8000
```
<!-- {: data-highlight="gunicorn"} -->

Put nginx in front for static files and TLS, and set `DEBUG = False`.

See: [Gunicorn](https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/gunicorn/)

## Also see

- [Flask cheatsheet](./flask)
- [FastAPI cheatsheet](./fastapi)
