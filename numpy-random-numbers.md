---
title: How to generate random numbers in NumPy
link_title: Generate random numbers
subtitle: Reproducible draws with default_rng
description: 'Use `np.random.default_rng(42)` for reproducible random numbers; draw with `rng.random()`, `rng.integers()`, and `rng.normal()`.'
layout: snippet
parent: /numpy
category: Python
logo: { src: /assets/logos/numpy.svg, mono: true }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "NumPy 2.5.5, Python 3.14."
links:
  - title: Random reference
    url: https://numpy.org/doc/stable/reference/random/index.html
  - title: NumPy cheatsheet
    url: /numpy
---

## Generating random numbers
<!-- {: .-snippets} -->

### Seed a generator

<!-- {: .-snippet} -->

```python
rng = np.random.default_rng(42)

rng.random(3)
# array([0.77395605, 0.43887844, 0.85859792])
```

**Seeds one stream.** Passing the same seed to `default_rng` replays the same sequence; omit it for fresh entropy. See [random reference](https://numpy.org/doc/stable/reference/random/index.html).

### Draw integers and normals

<!-- {: .-snippet} -->

```python
rng = np.random.default_rng(42)

rng.integers(0, 10, size=3)
# array([0, 7, 6])

rng.normal(size=2)
# array([ 0.7504512 , 0.94056472])
```

**Draws from distributions.** `integers` excludes the high bound; `normal` defaults to mean 0 and standard deviation 1. See [Generator](https://numpy.org/doc/stable/reference/random/generator.html).
