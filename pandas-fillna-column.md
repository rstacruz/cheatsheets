---
title: How to fill missing values in pandas
link_title: Fill missing values
subtitle: Replace missing column values
description: '`df["score"].fillna(0)` fills missing scores with a constant; pass a dict to `df.fillna()` to fill several columns at once.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: Missing data guide
    url: https://pandas.pydata.org/docs/user_guide/missing_data.html
  - title: Series.fillna API
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.fillna.html
  - title: pandas cheatsheet
    url: /pandas
---

## Filling missing values
<!-- {: .-snippets} -->

### Fill with a constant
<!-- {: .-snippet} -->

```python
df = pd.DataFrame({"score": [90, None, 85]})

df["score"].fillna(0)
# 0    90.0
# 1     0.0
# 2    85.0
# Name: score, dtype: float64
```
<!-- {: data-highlight="fillna(0)"} -->

**Fills one column.** Assign the result back to replace the original values. See [Series.fillna](https://pandas.pydata.org/docs/reference/api/pandas.Series.fillna.html).

### Fill with the mean
<!-- {: .-snippet} -->

```python
mean = df["score"].mean()

df["score"].fillna(mean)
# 0    90.0
# 1    87.5
# 2    85.0
# Name: score, dtype: float64
```
<!-- {: data-highlight="fillna(mean)"} -->

**Uses a column statistic.** Compute the mean first, then pass it to `fillna()`. See [fillna](https://pandas.pydata.org/docs/reference/api/pandas.Series.fillna.html).

### Fill several columns
<!-- {: .-snippet} -->

```python
df = pd.DataFrame({
    "score": [90, None, 85],
    "city": ["NY", "LA", None],
})

df.fillna({"score": 0, "city": "Unknown"})
#    score     city
# 0   90.0       NY
# 1    0.0       LA
# 2   85.0  Unknown
```
<!-- {: data-highlight="df.fillna("} -->

**Maps columns to fillers.** A dict on `DataFrame.fillna()` gives each column its own replacement value. See [DataFrame.fillna](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.fillna.html).

### Missing text values
<!-- {: .-snippet} -->

```python
df = pd.DataFrame({"city": ["NY", None, "LA"]})

df["city"].isna().sum()
# 1

df["city"].fillna("Unknown")
# 0         NY
# 1    Unknown
# 2         LA
# Name: city, dtype: str
```
<!-- {: data-highlight="Unknown"} -->

**Keeps NaN as missing.** pandas 3 infers `str` for text, so `isna()` finds gaps and `fillna()` replaces them. See [Missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html).
