---
title: How to read a CSV file without a header in pandas
link_title: Read a headerless CSV
subtitle: Naming headerless data
description: 'Use `pd.read_csv("data.csv", header=None, names=["id", "city", "score"])` to name columns in a file with no header row.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: read_csv documentation
    url: https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html
  - title: pandas cheatsheet
    url: /pandas
---

## Reading CSV files
<!-- {: .-snippets} -->

### Add column names
<!-- {: .-snippet} -->

```python
pd.read_csv(
    "data.csv", header=None,
    names=["id", "city", "score"],
)
#    id city  score
# 0   1   NY     90
# 1   2   LA     85
```
<!-- {: data-highlight="names="} -->

**Skips header inference.** Without `names`, pandas uses integer column labels. See [read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html).

### Read only some columns
<!-- {: .-snippet} -->

```python
pd.read_csv(
    "data.csv", header=None,
    names=["id", "city", "score"],
    usecols=["city", "score"],
)
#   city  score
# 0   NY     90
# 1   LA     85
```
<!-- {: data-highlight="usecols"} -->

**Loads a subset of columns.** Names in `usecols` must also be in `names`. See [read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html).

### Use a column as the index
<!-- {: .-snippet} -->

```python
pd.read_csv(
    "data.csv", header=None,
    names=["id", "city", "score"],
    index_col="id",
)
#     city  score
# id
# 1     NY     90
# 2     LA     85
```
<!-- {: data-highlight="index_col"} -->

**Labels rows from file data.** `index_col` takes a name or a position. See [read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html).
