---
title: How to group and aggregate columns in pandas
link_title: Group and aggregate in pandas
subtitle: Summaries by group
description: 'Use `df.groupby("city").agg(total=("score", "sum"), avg=("score", "mean"))` to name aggregated columns in the result.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: Group by documentation
    url: https://pandas.pydata.org/docs/user_guide/groupby.html
  - title: pandas cheatsheet
    url: /pandas
---

## Aggregation
<!-- {: .-snippets} -->

### Summarize a column
<!-- {: .-snippet} -->

```python
df = pd.DataFrame({
    "city": ["NY", "LA", "NY", "LA"],
    "score": [90, 85, 70, 95],
})

df.groupby("city")["score"].mean()
# city
# LA    90.0
# NY    80.0
# Name: score, dtype: float64
```
<!-- {: data-highlight="groupby"} -->

**Groups before aggregating.** The group keys become the result index. See [groupby](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html).

### Name aggregated columns
<!-- {: .-snippet} -->

```python
df.groupby("city").agg(
    total=("score", "sum"),
    avg=("score", "mean"),
)
#       total   avg
# city
# LA      180  90.0
# NY      160  80.0
```
<!-- {: data-highlight="total=; avg="} -->

**Names each output column.** Keyword names become column labels. See [named aggregation](https://pandas.pydata.org/docs/user_guide/groupby.html#named-aggregation).

### Keep one value per row
<!-- {: .-snippet} -->

```python
df.groupby("city")["score"].transform("mean")
# 0    80.0
# 1    90.0
# 2    80.0
# 3    90.0
# Name: score, dtype: float64
```
<!-- {: data-highlight="transform"} -->

**Broadcasts back to every row.** Results keep the original index, so they can be added as a column. See [transform](https://pandas.pydata.org/docs/user_guide/groupby.html#groupby-transformation-transform).
