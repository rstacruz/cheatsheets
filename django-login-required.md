---
title: How to require login for a Django view
link_title: Django login required
subtitle: Restricting views to signed-in users
logo: { set: icon-park-outline, name: lock }
category: Python
layout: snippet
parent: /django
description: 'Apply `@login_required` to a function view or `LoginRequiredMixin` to a class-based view to redirect anonymous users.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Authentication
    url: https://docs.djangoproject.com/en/6.1/topics/auth/default/
  - title: Django cheatsheet
    url: /django
---

## Login required
<!-- {: .-snippets} -->

### Protect a function view
<!-- {: .-snippet} -->

```python
from django.contrib.auth.decorators import (
    login_required
)

@login_required
def profile(request):
    return render(request, "profile.html")
```
<!-- {: data-highlight="@login_required"} -->

**Redirects anonymous users.** The response goes to `LOGIN_URL` with a `?next=` parameter pointing at the original path. See [login_required](https://docs.djangoproject.com/en/6.1/topics/auth/default/#the-login-required-decorator).

### Protect a class-based view
<!-- {: .-snippet} -->

```python
from django.contrib.auth.mixins import (
    LoginRequiredMixin
)
from django.views.generic import TemplateView

class ProfileView(
    LoginRequiredMixin, TemplateView
):
    template_name = "profile.html"
```
<!-- {: data-highlight="LoginRequiredMixin"} -->

**Applies the same check.** Put the mixin first in the base-class list so its dispatch runs before the view. See [LoginRequiredMixin](https://docs.djangoproject.com/en/6.1/topics/auth/default/#django.contrib.auth.mixins.LoginRequiredMixin).

### Set the login URL
<!-- {: .-snippet} -->

#### settings.py

```python
LOGIN_URL = "/login/"
```
<!-- {: data-highlight="LOGIN_URL"} -->

**Changes the redirect target.** Point this at your login route; the default is `/accounts/login/`, and `?next=/profile/` is added automatically. See [LOGIN_URL](https://docs.djangoproject.com/en/6.1/ref/settings/#login-url).
