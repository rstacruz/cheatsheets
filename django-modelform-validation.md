---
title: How to validate a ModelForm in Django
link_title: Django ModelForm validation
subtitle: Field and cross-field checks
logo: { set: icon-park-outline, name: check-one }
category: Python
layout: snippet
parent: /django
description: 'Override `clean_price()` for field checks and `clean()` for cross-field checks, then read `form.errors` after `is_valid()`.'
last_verified_with: "Django 6.1.4."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: ModelForm validation
    url: https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/#overriding-the-clean-method
  - title: Django cheatsheet
    url: /django
---

## Form validation
<!-- {: .-snippets} -->

### Validate one field
<!-- {: .-snippet} -->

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

**Returns the cleaned value.** Raising `ValidationError` attaches the message to `price`; a form with `price="0"` fails validation. See [Cleaning and validating](https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/#overriding-the-clean-method).

### Validate across fields
<!-- {: .-snippet} -->

```python
def clean(self):
    data = super().clean()
    if data.get("name") == "Gadget" \
            and data.get("price", 0) > 500:
        self.add_error(
            "price", "Gadget is too expensive"
        )
    return data
```
<!-- {: data-highlight="add_error("} -->

**Checks the whole form.** `add_error()` keeps the message on a field; a bare `ValidationError` attaches it to `__all__`. See [Cleaning and validating](https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/#overriding-the-clean-method).

### Show validation errors
<!-- {: .-snippet} -->

```python
form = ProductForm(
    data={"name": "Widget", "price": "0"}
)
form.is_valid()
form.errors["price"]
# ['Price must be positive']
```
<!-- {: data-highlight="form.errors["} -->

**Attaches messages per field.** Run `is_valid()` before reading `errors`; each `clean_<field>()` failure appears under its own key. See [Cleaning and validating](https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/#overriding-the-clean-method).
