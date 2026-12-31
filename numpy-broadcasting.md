---
title: How to broadcast arrays in NumPy
link_title: Broadcast arrays
subtitle: Stretch shapes to one grid
description: 'Use `a[:, None] + b[None, :]` to broadcast a column against a row into a grid; trailing axes align and length-1 axes stretch.'
layout: snippet
parent: /numpy
category: Python
logo: { src: /assets/logos/numpy.svg, mono: true }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "NumPy 2.5.5, Python 3.14."
links:
  - title: Broadcasting guide
    url: https://numpy.org/doc/stable/user/basics.broadcasting.html
  - title: NumPy cheatsheet
    url: /numpy
---

## Broadcasting arrays
<!-- {: .-snippets} -->

### Broadcast a column and a row

<!-- {: .-snippet} -->

```python
a = np.arange(3)[:, None]
b = np.arange(4)[None, :]

a + b
# array([[0, 1, 2, 3],
#        [1, 2, 3, 4],
#        [2, 3, 4, 5]])
```

**Aligns trailing axes.** `None` adds a length-1 axis, so `(3, 1)` and `(1, 4)` stretch to `(3, 4)` without copying the operands. See [broadcasting rules](https://numpy.org/doc/stable/user/basics.broadcasting.html#general-broadcasting-rules).

### Broadcast a vector across rows

<!-- {: .-snippet} -->

```python
x = np.ones((2, 3))
x + np.array([10, 20, 30])
# array([[11., 21., 31.],
#        [11., 21., 31.]])
```

**Reuses one row.** A `(3,)` vector aligns with the trailing axis of `(2, 3)` and applies to every row. See [broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html).
