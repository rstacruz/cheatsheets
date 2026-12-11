---
title: How to sort a NumPy array
link_title: Sort an array
subtitle: Sorted values and sort indices
description: 'Use `np.sort(x)` for sorted values and `np.argsort(x)` for the indices that sort `x` without changing it.'
layout: snippet
parent: /numpy
category: Python
logo: { src: /assets/logos/numpy.svg, mono: true }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "NumPy 2.5.5, Python 3.14."
links:
  - title: Sorting guide
    url: https://numpy.org/doc/stable/user/numpy.lib.recfunctions.html
  - title: NumPy cheatsheet
    url: /numpy
---

## Sorting an array
<!-- {: .-snippets} -->

### Sort values

<!-- {: .-snippet} -->

```python
x = np.array([3, 1, 2])

np.sort(x)
# array([1, 2, 3])
```

**Returns a sorted copy.** `np.sort` leaves `x` untouched; `x.sort()` sorts in place and returns `None`. See [sort routines](https://numpy.org/doc/stable/reference/routines.sort.html).

### Get sort indices

<!-- {: .-snippet} -->

```python
x = np.array([3, 1, 2])

np.argsort(x)
# array([1, 2, 0])

x[np.argsort(x)]
# array([1, 2, 3])
```

**Keeps the original positions.** `argsort` is the index array that sorts `x`, handy for sorting rows of a table together. See [argsort](https://numpy.org/doc/stable/reference/generated/numpy.argsort.html).
