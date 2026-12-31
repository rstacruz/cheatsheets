---
title: How to select rows and columns in pandas by label or position
link_title: Select by label or position
subtitle: Label and position indexing
description: 'Use `df.loc[2, "score"]` for labels and `df.iloc[2, 2]` for positions; label slices include both endpoints, position slices exclude the end.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: Indexing documentation
    url: https://pandas.pydata.org/docs/user_guide/indexing.html
  - title: pandas cheatsheet
    url: /pandas
---

## Selection
<!-- {: .-snippets} -->

### Select by label
<!-- {: .-snippet} -->

```python
df = pd.DataFrame({
    "id": [1, 2, 3],
    "city": ["NY", "LA", "NY"],
    "score": [90, 85, 70],
})

df.loc[2, "score"]
# 70
```
<!-- {: data-highlight="df.loc"} -->

**Uses index labels.** The first argument is the row label, the second the column name. See [loc](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.loc.html).

### Select by position
<!-- {: .-snippet} -->

```python
df.iloc[2, 2]
# 70
```
<!-- {: data-highlight="df.iloc"} -->

**Uses 0-based positions.** Negative positions count from the end. See [iloc](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.iloc.html).

### Slice by label
<!-- {: .-snippet} -->

```python
df.loc[1:2, "city"]
# 1    LA
# 2    NY
# Name: city, dtype: str
```
<!-- {: data-highlight='df.loc[1:2, "city"]'} -->

**Includes both endpoints.** Label slices differ from Python list slices here. See [slicing ranges](https://pandas.pydata.org/docs/user_guide/indexing.html#slicing-ranges).

### Slice by position
<!-- {: .-snippet} -->

```python
df.iloc[1:2, 2]
# 1    85
# Name: score, dtype: int64
```
<!-- {: data-highlight="df.iloc[1:2, 2]"} -->

**Excludes the end position.** The result follows Python's usual slice rules. See [iloc](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.iloc.html).
