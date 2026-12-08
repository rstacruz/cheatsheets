---
title: How to combine DataFrames in pandas
link_title: Combine DataFrames in pandas
subtitle: Combine rows by keys
description: '`left.merge(right, on="id")` matches rows on a shared column; `join()` uses index labels and `concat()` stacks DataFrames.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: Merging guide
    url: https://pandas.pydata.org/docs/user_guide/merging.html
  - title: DataFrame.merge API
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html
  - title: pandas cheatsheet
    url: /pandas
---

## Combining DataFrames
<!-- {: .-snippets} -->

### Merge on a column
<!-- {: .-snippet} -->

```python
left = pd.DataFrame({
    "id": [1, 2],
    "name": ["Ann", "Bo"],
})
right = pd.DataFrame({
    "id": [1, 2],
    "score": [90, 85],
})

left.merge(right, on="id")
#    id name  score
# 0   1  Ann     90
# 1   2   Bo     85
```
<!-- {: data-highlight="merge("} -->

**Matches shared keys.** `on=` names a column in both frames; the default inner join keeps only matching keys. See [Merging guide](https://pandas.pydata.org/docs/user_guide/merging.html).

### Join on index labels
<!-- {: .-snippet} -->

```python
a = pd.DataFrame({"score": [90, 85]},
                 index=["Ann", "Bo"])
b = pd.DataFrame({"city": ["NY", "LA"]},
                 index=["Ann", "Bo"])

a.join(b)
#     score city
# Ann     90   NY
# Bo      85   LA
```
<!-- {: data-highlight="join("} -->

**Aligns row labels.** `join()` matches on the index by default; add `on=` to match a column instead. See [DataFrame.join](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.join.html).

### Stack rows
<!-- {: .-snippet} -->

```python
one = pd.DataFrame({"id": [1], "score": [90]})
two = pd.DataFrame({"id": [2], "score": [85]})

pd.concat([one, two], ignore_index=True)
#    id  score
# 0   1     90
# 1   2     85
```
<!-- {: data-highlight="pd.concat("} -->

**Appends DataFrames.** `concat()` stacks rows and aligns columns by name; merges combine columns using keys. See [concat](https://pandas.pydata.org/docs/reference/api/pandas.concat.html).

### Keep unmatched rows
<!-- {: .-snippet} -->

```python
l = pd.DataFrame({"id": [1, 2],
                  "name": ["Ann", "Bo"]})
r = pd.DataFrame({"id": [1], "score": [90]})

l.merge(r, how="left")
#    id name  score
# 0   1  Ann   90.0
# 1   2   Bo    NaN
```
<!-- {: data-highlight='how="left"'} -->

**Keeps every left row.** `how="left"` fills missing columns with `NaN`; use `"outer"` to keep both sides. See [Merge guide](https://pandas.pydata.org/docs/user_guide/merging.html).
