---
title: How to reshape a pandas DataFrame from wide to long and back
link_title: Reshape wide and long
subtitle: Melt and pivot
description: 'Use `wide.melt(id_vars="id")` to turn columns into rows and `long.pivot(index="id", columns="key", values="val")` to reverse it.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: Reshaping documentation
    url: https://pandas.pydata.org/docs/user_guide/reshaping.html
  - title: pandas cheatsheet
    url: /pandas
---

## Reshaping
<!-- {: .-snippets} -->

### Wide to long
<!-- {: .-snippet} -->

```python
wide = pd.DataFrame({
    "id": [1, 2],
    "a": [10, 20],
    "b": [30, 40],
})

long = wide.melt(
    id_vars="id",
    value_vars=["a", "b"],
    var_name="key", value_name="val",
)
long
#    id key  val
# 0   1   a   10
# 1   2   a   20
# 2   1   b   30
# 3   2   b   40
```
<!-- {: data-highlight="melt"} -->

**Stacks columns into rows.** `id_vars` columns stay fixed; the rest become key/value pairs. See [melt](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.melt.html).

### Long to wide
<!-- {: .-snippet} -->

```python
long.pivot(
    index="id", columns="key",
    values="val",
)
# key   a   b
# id
# 1    10  30
# 2    20  40
```
<!-- {: data-highlight="pivot"} -->

**Turns key/value pairs into columns.** `index` and `columns` must be unique together. See [pivot](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot.html).

### Aggregate duplicate keys
<!-- {: .-snippet} -->

```python
long = pd.DataFrame({
    "id": [1, 1, 2, 2],
    "key": ["a", "a", "b", "b"],
    "val": [10, 20, 30, 40],
})

long.pivot_table(
    index="id", columns="key",
    values="val", aggfunc="sum",
)
# key     a     b
# id
# 1    30.0   NaN
# 2     NaN  70.0
```
<!-- {: data-highlight="pivot_table"} -->

**Collapses repeated pairs.** `pivot_table()` aggregates with `aggfunc`, which defaults to mean. See [pivot_table](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot_table.html).
