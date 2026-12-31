---
title: How to parse dates in pandas
link_title: Parse dates in pandas
subtitle: Parse date strings
description: '`pd.to_datetime(s, format="%Y-%m-%d")` parses a date column; `errors="coerce"` turns invalid values into NaT.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: to_datetime API
    url: https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html
  - title: read_csv API
    url: https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html
  - title: pandas cheatsheet
    url: /pandas
---

## Parsing dates
<!-- {: .-snippets} -->

### Parse with a format
<!-- {: .-snippet} -->

```python
s = pd.Series(["2024-01-05", "2024-02-10"])

pd.to_datetime(s, format="%Y-%m-%d")
# 0   2024-01-05
# 1   2024-02-10
# dtype: datetime64[us]
```
<!-- {: data-highlight='format="%Y-%m-%d"'} -->

**Fixes the expected layout.** `format=` skips guessing and speeds up parsing when dates share one pattern. See [to_datetime](https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html).

### Coerce invalid dates
<!-- {: .-snippet} -->

```python
s = pd.Series(["2024-01-05", "not a date"])

pd.to_datetime(s, errors="coerce")
# 0   2024-01-05
# 1          NaT
# dtype: datetime64[us]
```
<!-- {: data-highlight='errors="coerce"'} -->

**Turns bad values into NaT.** `errors="coerce"` avoids exceptions on messy input; the default raises. See [to_datetime](https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html).

### Parse while reading CSV
<!-- {: .-snippet} -->

```python
from io import StringIO

csv = (
    "date,value\n"
    "2024-01-05,10\n"
    "2024-02-10,20\n"
)
df = pd.read_csv(
    StringIO(csv), parse_dates=["date"]
)

df.dtypes
# date     datetime64[us]
# value             int64
# dtype: object
```
<!-- {: data-highlight="parse_dates="} -->

**Converts on import.** `parse_dates` parses named columns during `read_csv`, so the result is datetime64. See [read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html).

### Access date parts
<!-- {: .-snippet} -->

```python
dates = pd.to_datetime(
    pd.Series(["2024-01-05", "2024-02-10"])
)

dates.dt.year
# 0    2024
# 1    2024
# dtype: int32
```
<!-- {: data-highlight=".dt.year"} -->

**Accesses components.** `.dt` exposes parts like `year` and `month` on a datetime Series. See [Time series](https://pandas.pydata.org/docs/user_guide/timeseries.html).
