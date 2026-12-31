---
title: How to stack arrays in NumPy
link_title: Stack arrays
subtitle: Join arrays along an axis
description: 'Use `np.concatenate([a, b])` to join arrays along an axis; `np.vstack` and `np.column_stack` promote 1-d inputs to rows or columns.'
layout: snippet
parent: /numpy
category: Python
logo: { src: /assets/logos/numpy.svg, mono: true }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "NumPy 2.5.5, Python 3.14."
links:
  - title: Array manipulation
    url: https://numpy.org/doc/stable/reference/routines.array-manipulation.html
  - title: NumPy cheatsheet
    url: /numpy
---

## Stacking arrays
<!-- {: .-snippets} -->

### Join along an axis

<!-- {: .-snippet} -->

```python
p = np.array([1, 2])
q = np.array([3, 4])

np.concatenate([p, q])
# array([1, 2, 3, 4])
```

**Concatenates existing axes.** `concatenate` joins along `axis=0` by default; pass `axis=1` to join side by side. See [concatenate](https://numpy.org/doc/stable/reference/generated/numpy.concatenate.html).

### Stack as rows or columns

<!-- {: .-snippet} -->

```python
p = np.array([1, 2])
q = np.array([3, 4])

np.vstack([p, q])
# array([[1, 2],
#        [3, 4]])

np.column_stack([p, q])
# array([[1, 3],
#        [2, 4]])

np.stack([p, q])
# array([[1, 2],
#        [3, 4]])
```

**Promotes 1-d inputs.** `vstack` makes each input a row; `column_stack` makes each a column; `stack` adds a new axis (`axis=0` by default). See [joining arrays](https://numpy.org/doc/stable/reference/routines.array-manipulation.html#joining-arrays).
