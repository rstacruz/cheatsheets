---
title: How to multiply matrices in NumPy
link_title: Multiply matrices
subtitle: Matrix product with @
description: 'Use `C = A @ B` to multiply matrices in NumPy; it is the modern spelling of `np.dot(A, B)`.'
layout: snippet
parent: /numpy
category: Python
logo: { src: /assets/logos/numpy.svg, mono: true }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "NumPy 2.5.5, Python 3.14."
links:
  - title: matmul API
    url: https://numpy.org/doc/stable/reference/generated/numpy.matmul.html
  - title: NumPy cheatsheet
    url: /numpy
---

## Multiplying matrices
<!-- {: .-snippets} -->

### Multiply two matrices

<!-- {: .-snippet} -->

```python
A = np.array([[1.0, 2.0],
              [3.0, 4.0]])
B = np.array([[5.0, 6.0],
              [7.0, 8.0]])

A @ B
# array([[19., 22.],
#        [43., 50.]])
```

**Contracts inner axes.** `(2, 2) @ (2, 2)` needs matching inner sizes; `*` would multiply element-wise instead. See [matmul](https://numpy.org/doc/stable/reference/generated/numpy.matmul.html).

### Multiply a matrix by a vector

<!-- {: .-snippet} -->

```python
A = np.array([[1.0, 2.0],
              [3.0, 4.0]])
v = np.array([10.0, 20.0])

A @ v
# array([ 50., 110.])
```

**Contracts a vector.** `(2, 2) @ (2,)` returns one value per row; `v @ A` contracts the other way. See [matmul](https://numpy.org/doc/stable/reference/generated/numpy.matmul.html).
