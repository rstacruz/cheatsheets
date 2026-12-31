---
title: NumPy
subtitle: Array library for numeric Python
category: Python
tier: t2
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
last_verified_with: "NumPy 2.5.5, Python 3.14."
logo: { src: /assets/logos/numpy.svg, mono: true }
fragments:
  - "np.array([1, 2])"
  - "np.arange(10)"
  - "np.zeros((2, 3))"
  - "a.reshape(2, 3)"
  - "a[1:, ::-1]"
  - "a @ b"
  - "a.sum(axis=0)"
  - "np.mean(a)"
  - "x.astype(int)"
  - "np.sort(a)"
  - "a.T"
  - ".astype(float)"
  - "default_rng()"
  - "np.concatenate"
  - "np.sqrt(a)"
intro: |
  [NumPy](https://numpy.org/) is the fundamental Python library for numerical computing. This reference covers arrays, indexing, broadcasting, ufuncs, reductions, linear algebra, and random numbers.
keywords: [numpy, ndarray, array, broadcasting, ufunc]
links:
  - title: NumPy documentation
    url: https://numpy.org/doc/stable/
  - title: NumPy quickstart
    url: https://numpy.org/doc/stable/user/quickstart.html
  - title: API reference
    url: https://numpy.org/doc/stable/reference/routines.html
---

## Install

### Install with pip

```bash
pip install numpy
```

Installs the `numpy` package with prebuilt wheels for most platforms.

See: [installing](https://numpy.org/install/)

### Verify the install

```python
import numpy as np

np.__version__
# '2.5.5'
```

Prints the installed version; `np.show_config()` reports build details.

See: [installation](https://numpy.org/install/)

## Essentials
<!-- {: .-three-column} -->

### Create an array

```python
import numpy as np

a = np.array([1, 2, 3])
b = np.arange(6).reshape(2, 3)
# array([[0, 1, 2],
#        [3, 4, 5]])
```
<!-- {: data-highlight="np.array; np.arange"} -->

`array()` wraps Python lists; `arange()` counts like `range()`; `.reshape(2, 3)` regroups six values into two rows of three.

See: [array creation](https://numpy.org/doc/stable/reference/routines.array-creation.html)

### Select rows and columns

![The first slice keeps rows from index 1 onward and the second keeps columns before index 2, selecting 4, 5, 7 and 8](/assets/illustrations/numpy-slicing.svg "a[1:, :2] keeps rows 1 onward and columns 0–1 — the 2×2 block 4, 5, 7, 8")
<!-- {: .-figure } -->

```python
a = np.array([[1, 2, 3],
              [4, 5, 6]])

a[0]          # array([1, 2, 3])
a[:, 1]       # array([2, 5])
a[1:, :2]     # array([[4, 5]])
a[::-1]
# array([[4, 5, 6],
#        [1, 2, 3]])
```
<!-- {: data-highlight="a[0]; a[:, 1]; a[1:, :2]"} -->

Index per axis, slice with `:`, step with `a[::-1]` to reverse a whole axis.

See: [indexing](https://numpy.org/doc/stable/user/basics.indexing.html)

### Reshape and transpose

![Reshape re-reads the same six values row-major; transposing swaps the axes](/assets/illustrations/numpy-reshape.svg "Reshape re-reads the same values in a new shape; .T swaps the last two axes")
<!-- {: .-figure } -->

```python
x = np.arange(6)

x.reshape(2, 3)
# array([[0, 1, 2],
#        [3, 4, 5]])

x.reshape(2, 3).T
# array([[0, 3],
#        [1, 4],
#        [2, 5]])
```
<!-- {: data-highlight=".reshape(; .T"} -->

`reshape` re-reads row-major data in a new shape; `.T` transposes the last two axes.

See: [shape manipulation](https://numpy.org/doc/stable/reference/routines.array-manipulation.html)

### Do math element-wise

```python
x = np.array([1.0, 2.0, 3.0])

x * 2      # array([2., 4., 6.])
x + x      # array([2., 4., 6.])
x ** 2     # array([1., 4., 9.])
np.sqrt(np.array([1.0, 4.0]))
# array([1., 2.])
```
<!-- {: data-highlight="x * 2; x + x; x ** 2; np.sqrt("} -->

Operators and ufuncs apply per element; no Python loop is needed. A *ufunc* is a built-in function applied element-wise to arrays.

See: [ufuncs](https://numpy.org/doc/stable/reference/ufuncs.html)

### Reduce along an axis

![Collapsing each column downward gives [5, 7, 9], while collapsing each row rightward gives [6, 15]](/assets/illustrations/numpy-reduce.svg "axis=0 sums each column downward; axis=1 sums each row across")
<!-- {: .-figure } -->

```python
m = np.array([[1, 2, 3],
              [4, 5, 6]])

m.sum()          # 21
m.sum(axis=0)    # array([5, 7, 9])
m.sum(axis=1)    # array([6, 15])
m.max(axis=0)    # array([4, 5, 6])
```
<!-- {: data-highlight=".sum(; .max("} -->

`axis=0` collapses rows, `axis=1` collapses columns; omit `axis` for one scalar.

See: [math operations](https://numpy.org/doc/stable/reference/routines.math.html)

### Broadcast against a column

![A (3,1) column and a (1,4) row stretch into a (3,4) grid where each cell is the column value plus the row value](/assets/illustrations/numpy-broadcasting.svg "Each result cell adds its column value to its row value")
<!-- {: .-figure } -->

```python
a = np.arange(3)[:, None]
b = np.arange(4)[None, :]

a + b
# array([[0, 1, 2, 3],
#        [1, 2, 3, 4],
#        [2, 3, 4, 5]])
```
<!-- {: data-highlight="[:, None]; [None, :]"} -->

`None` adds a length-1 axis, so a column and a row broadcast to a grid.

See: [broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)

## Indexing in depth
<!-- {: .-three-column} -->

### Filter with a boolean mask

![Applying m greater than 3 keeps only the values above 3, so m[mask] returns the single row 4, 5, 6](/assets/illustrations/numpy-mask.svg "m > 3 marks the bottom row — indexing with the mask keeps 4, 5, 6 and drops the rest")
<!-- {: .-figure } -->

```python
m = np.array([[1, 2, 3],
              [4, 5, 6]])

m[m > 3]
# array([4, 5, 6])
```
<!-- {: data-highlight="m > 3"} -->

The mask keeps elements where the condition holds; assign through it to mutate in place.

See: [boolean indexing](https://numpy.org/doc/stable/user/basics.indexing.html#boolean-array-indexing)

### Index with lists of positions

![Index 2 picks 30 once, while index 0 picks the same 10 twice, so x[[2, 0, 0]] becomes [30, 10, 10]](/assets/illustrations/numpy-fancy.svg "A list of positions gathers elements in list order — repeats are allowed")
<!-- {: .-figure } -->

```python
x = np.array([10, 20, 30, 40])

x[[2, 0, 0]]
# array([30, 10, 10])
```
<!-- {: data-highlight="[[2, 0, 0]]"} -->

Fancy indexing reads and repeats elements; the result is always a copy.

See: [fancy indexing](https://numpy.org/doc/stable/user/basics.indexing.html#advanced-indexing)

### Copy to detach a view

![A reshape shares x's buffer, so writes through the view rewrite x; a copy gets its own buffer, so writes through it stay local](/assets/illustrations/numpy-views.svg "Views point at the original buffer; copies point at their own — detach with .copy() before mutating")
<!-- {: .-figure } -->

```python
x = np.arange(6)
v = x.reshape(2, 3)
c = v.copy()

c[0, 0] = 99
x
# array([0, 1, 2, 3, 4, 5])

v[0, 0] = 99
x
# array([99, 1, 2, 3, 4, 5])
```
<!-- {: data-highlight="v[0, 0]"} -->

Reshapes and slices are views onto the same buffer; use `.copy()` to detach.

See: [views and copies](https://numpy.org/doc/stable/user/basics.indexing.html#slicing-and-striding)

## Dtypes and conversion

### Pick a dtype

| Call | Result dtype |
| --- | --- |
| `np.array([1, 2])` | `int64` (platform) |
| `np.array([1.0, 2.0])` | `float64` |
| `np.array([1, 2], dtype=np.int32)` | `int32` |
| `np.zeros(3, dtype=bool)` | `bool` |
<!-- {: .-headers} -->

Defaults follow the Python types; pass `dtype=` for fixed-width arrays.

See: [data types](https://numpy.org/doc/stable/user/basics.types.html), [scalars](https://numpy.org/doc/stable/reference/arrays.scalars.html)

### Convert with astype

```python
x = np.array([1.9, 2.1])

x.astype(int)
# array([1, 2])

x.astype(np.float32).dtype
# dtype('float32')
```
<!-- {: data-highlight=".astype("} -->

`astype` truncates toward zero for float-to-int; it returns a new array by default.

See: [astype](https://numpy.org/doc/stable/reference/generated/numpy.ndarray.astype.html)

### Check limits and promotion

```python
np.iinfo(np.int8).max
# 127

np.result_type(np.float32, np.int64)
# dtype('float64')
```
<!-- {: data-highlight="np.iinfo(; np.result_type("} -->

`iinfo`/`finfo` report ranges; `result_type` predicts promotion of mixed operands.

See: [types and promotion](https://numpy.org/doc/stable/user/basics.types.html)

## Broadcasting and ufuncs

### Align trailing axes

```python
np.ones((3,)) + np.ones((3, 1))
# array([[2., 2., 2.],
#        [2., 2., 2.],
#        [2., 2., 2.]])
```
<!-- {: data-highlight="np.ones((3,)); np.ones((3, 1))"} -->

Align trailing axes; a missing or length-1 axis stretches. `(3,)` with `(2,)` raises `ValueError`.

See: [broadcasting rules](https://numpy.org/doc/stable/user/basics.broadcasting.html#general-broadcasting-rules)

### Apply common ufuncs

| Ufunc | Applies to |
| --- | --- |
| `np.sqrt(x)`, `np.exp(x)` | square root, `e^x` |
| `np.log(x)`, `np.log10(x)` | natural, base-10 log |
| `np.sin(x)`, `np.cos(x)` | radians |
| `np.abs(x)`, `np.sign(x)` | magnitude, sign |
| `np.clip(x, lo, hi)` | clamp values |
<!-- {: .-headers} -->

Ufuncs are vectorized and accept `out=` to reuse a buffer.

See: [available ufuncs](https://numpy.org/doc/stable/reference/ufuncs.html)

### Reduce with a ufunc

![Each input folded in keeps the running product: 1, then ×2 = 2, then ×3 = 6, then ×4 = 24](/assets/illustrations/numpy-accumulate.svg "accumulate returns every running total, so the last value is the full product.")
<!-- {: .-figure } -->

```python
np.add.reduce(np.array([1, 2, 3]))
# 6

np.multiply.accumulate(np.array([1, 2, 3, 4]))
# array([1, 2, 6, 24])
```
<!-- {: data-highlight="np.add.reduce; np.multiply.accumulate"} -->

Binary ufuncs expose `reduce` and `accumulate`; `reduce` folds to one value, `accumulate` returns every running total.

See: [ufunc methods](https://numpy.org/doc/stable/reference/generated/numpy.ufunc.html)

## Stacking and splitting

### Join arrays

![Same p=[1,2] and q=[3,4] become rows with vstack, columns with column_stack, and one flat row with concatenate](/assets/illustrations/numpy-join.svg "vstack keeps each input as a row, column_stack makes each input a column, and concatenate flattens them into one row.")
<!-- {: .-figure } -->

```python
p = np.array([1, 2])
q = np.array([3, 4])

np.concatenate([p, q])   # array([1, 2, 3, 4])
np.vstack([p, q])        # array([[1, 2], [3, 4]])
np.column_stack([p, q])  # array([[1, 3], [2, 4]])
```
<!-- {: data-highlight="np.concatenate(; np.vstack(; np.column_stack("} -->

`concatenate` joins along an axis; `vstack`/`column_stack` promote 1-d inputs to rows/columns.

See: [joining arrays](https://numpy.org/doc/stable/reference/routines.array-manipulation.html#joining-arrays)

### Split arrays

![One strip [0,1,2,3,4,5] cut after 1 and after 3 becomes three equal pieces [0,1], [2,3], and [4,5]](/assets/illustrations/numpy-split.svg "Cuts between 1|2 and 3|4 drop each pair straight down into its own piece — the middle piece, tinted, is array([2, 3]).")
<!-- {: .-figure } -->

```python
x = np.arange(6)

np.split(x, 3)
# [array([0, 1]), array([2, 3]), array([4, 5])]

np.split(x, [2, 5])
# [array([0, 1]), array([2, 3, 4]), array([5])]
```
<!-- {: data-highlight="np.split("} -->

Split evenly by count or at given indices; `hsplit`/`vsplit` target an axis.

See: [splitting arrays](https://numpy.org/doc/stable/reference/routines.array-manipulation.html#splitting-arrays)

## Linear algebra
<!-- {: .-three-column} -->

### Multiply matrices

![A 2×3 matrix times a 3×2 matrix gives a 2×2 matrix: the inner 3s match and contract away](/assets/illustrations/numpy-matmul.svg "Inner dimensions must match (3 = 3); the outer dimensions 2 and 2 become the result's shape.")
<!-- {: .-figure } -->

```python
A = np.array([[1.0, 2.0],
              [3.0, 4.0]])
B = np.array([[5.0, 6.0],
              [7.0, 8.0]])

A @ B
# array([[19., 22.],
#        [43., 50.]])

A.T @ A
# array([[10., 14.],
#        [14., 20.]])
```
<!-- {: data-highlight="@ B; @ A"} -->

`@` is matrix multiplication; `*` stays element-wise. Vectors contract: a 1-d `@` 1-d gives a scalar.

See: [matrix product](https://numpy.org/doc/stable/reference/generated/numpy.matmul.html), [linalg](https://numpy.org/doc/stable/reference/routines.linalg.html)

### Solve and invert

```python
A = np.array([[1.0, 2.0],
              [3.0, 4.0]])

b = np.array([5.0, 11.0])

np.linalg.solve(A, b)
# array([1., 2.])

np.linalg.inv(A)
# array([[-2. ,  1. ],
#        [ 1.5, -0.5]])
```
<!-- {: data-highlight="np.linalg.solve(; np.linalg.inv("} -->

`solve` finds `x` in `Ax = b`; prefer it over forming an inverse explicitly.

See: [solve](https://numpy.org/doc/stable/reference/generated/numpy.linalg.solve.html)

### Compute norms and determinant

```python
A = np.array([[2.0, 0.0],
              [0.0, 3.0]])

np.linalg.norm(np.array([3.0, 4.0]))
# 5.0

np.linalg.det(A)
# 6.0
```
<!-- {: data-highlight="np.linalg.norm(; np.linalg.det("} -->

`norm` defaults to the Euclidean length.

See: [linalg routines](https://numpy.org/doc/stable/reference/routines.linalg.html)

## Random numbers
<!-- {: .-three-column} -->

### Seed a generator

```python
rng = np.random.default_rng(42)

rng.random(2)
# array([0.77395605, 0.43887844])
```
<!-- {: data-highlight="default_rng("} -->

`default_rng(seed)` gives reproducible streams; the legacy global functions still work.

See: [random](https://numpy.org/doc/stable/reference/random/index.html), [Generator](https://numpy.org/doc/stable/reference/random/generator.html)

### Draw values

```python
rng = np.random.default_rng(42)

rng.integers(0, 10, size=3)
# array([0, 7, 6])

rng.normal(size=2)
# array([ 0.7504512 , 0.94056472])

rng.choice([10, 20, 30], size=2)
# array([20, 10])
```
<!-- {: data-highlight="rng.integers(; rng.normal(; rng.choice("} -->

`random` is `[0, 1)` uniform; `integers` excludes the high bound; `choice` samples with replacement.

See: [Generator methods](https://numpy.org/doc/stable/reference/random/generator.html)

### Shuffle in place

```python
rng = np.random.default_rng(0)
x = np.array([1, 2, 3, 4, 5])

rng.shuffle(x)
x
# array([3, 5, 4, 1, 2])
```
<!-- {: data-highlight="rng.shuffle("} -->

`shuffle` permutes in place; `rng.permutation(x)` returns a shuffled copy.

See: [shuffling](https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.shuffle.html)

## Sorting and searching

### Sort and argsort

![`argsort` returns where each sorted value came from, not the values](/assets/illustrations/numpy-argsort.svg "Indices ride along under their values, so `x[np.argsort(x)]` sorts `x`")
<!-- {: .-figure } -->

```python
x = np.array([3, 1, 2])

np.sort(x)
# array([1, 2, 3])

np.argsort(x)
# array([1, 2, 0])
```
<!-- {: data-highlight="np.sort(; np.argsort("} -->

`sort` returns sorted values; `argsort` returns the indices that would sort them.

See: [sorting routines](https://numpy.org/doc/stable/reference/routines.sort.html)

### Select and deduplicate

![Second copies dimmed and dropped, leaving one sorted copy of each value](/assets/illustrations/numpy-unique.svg "`np.unique` keeps one copy of each value and sorts the rest")
<!-- {: .-figure } -->

```python
m = np.array([[1, 2, 3],
              [4, 5, 6]])

np.where(m > 3, m, 0)
# array([[0, 0, 0],
#        [4, 5, 6]])

np.unique(np.array([1, 1, 2, 3, 3]))
# array([1, 2, 3])
```
<!-- {: data-highlight="np.where(; np.unique("} -->

`where` picks element-wise from two arrays; `unique` returns sorted distinct values.

See: [searching](https://numpy.org/doc/stable/reference/routines.sort.html#searching)
