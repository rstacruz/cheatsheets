---
title: pandas
subtitle: Python data analysis library
category: Python
tier: t2
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
last_verified_with: "pandas 3.1.2."
logo: { src: /assets/logos/pandas.svg, mono: true }
fragments:
  - "pd.read_csv"
  - "df.head()"
  - "df.dtypes"
  - "df['city']"
  - "df.loc[1:2]"
  - "df.iloc[:2]"
  - "df.query()"
  - "groupby()"
  - ".agg(total="
  - "transform()"
  - ".melt()"
  - ".pivot_table()"
  - ".isna().sum()"
  - ".fillna()"
  - ".dropna()"
  - "to_csv()"
  - "read_excel()"
  - "pd.concat()"
intro: |
  [pandas](https://pandas.pydata.org/) is a Python library for working with labeled and relational data. This reference covers DataFrames, selection, aggregation, reshaping, missing data, and file IO.
keywords: [pandas, DataFrame, Series, groupby, read_csv]
links:
  - title: pandas documentation
    url: https://pandas.pydata.org/docs/
  - title: 10 minutes to pandas
    url: https://pandas.pydata.org/docs/user_guide/10min.html
  - title: pandas API reference
    url: https://pandas.pydata.org/docs/reference/index.html
---

## Essentials
<!-- {: .-three-column} -->

### Load a CSV

```python
import pandas as pd

df = pd.read_csv("data.csv")
df.head(2)
#    id city  score
# 0   1   NY     90
# 1   2   LA     85
```
<!-- {: data-highlight="pd.read_csv"} -->

`head()` returns the first rows; `tail()` returns the last ones.

See: [read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)

### Inspect a DataFrame

```python
df.shape
# (4, 3)

df.dtypes
# id       int64
# city       str
# score    int64
# dtype: object
```
<!-- {: data-highlight="df.dtypes"} -->

`shape` is a `(rows, columns)` tuple; `info()` prints a fuller summary.

See: [DataFrame](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html)

### Select columns

```python
df["city"]
# 0    NY
# 1    LA
# 2    NY
# 3    LA
# Name: city, dtype: str

df[["city", "score"]]
```
<!-- {: data-highlight="city; score"} -->

One key gives a Series; a list of keys gives a DataFrame.

See: [Indexing basics](https://pandas.pydata.org/docs/user_guide/indexing.html)

### Filter rows

```python
df[df["score"] > 80]
#    id city  score
# 0   1   NY     90
# 1   2   LA     85
# 3   4   LA     95
```
<!-- {: data-highlight="> 80"} -->

Combine conditions with `&` and `|`, each wrapped in parentheses.

See: [Boolean indexing](https://pandas.pydata.org/docs/user_guide/indexing.html#boolean-indexing)

### Save a CSV

```python
df.to_csv("clean.csv", index=False)
# writes clean.csv
```
<!-- {: data-highlight="to_csv"} -->

`index=False` omits the index column; use `sep="\t"` for TSV.

See: [to_csv](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html)

## Indexing
<!-- {: .-three-column} -->

### Select by label

```python
df.loc[1, "score"]
# 85

df.loc[1:2, ["city", "score"]]
#   city  score
# 1   LA     85
# 2   NY     70
```
<!-- {: data-highlight="df.loc"} -->

A label slice includes both endpoints.

See: [loc](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.loc.html)

### Select by position

```python
df.iloc[0]
# id        1
# city     NY
# score    90
# Name: 0, dtype: object

df.iloc[:2, 1:]
```
<!-- {: data-highlight="df.iloc"} -->

`iloc` uses 0-based positions and excludes the end of a slice.

See: [iloc](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.iloc.html)

### Filter with a query

```python
df.query(
    "city == 'NY' and score > 80"
)
#    id city  score
# 0   1   NY     90
```
<!-- {: data-highlight="df.query"} -->

`query()` takes a string expression; column names can be used directly.

See: [query](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.query.html)

### Set an index

```python
by_id = df.set_index("id")
by_id.loc[2, "score"]
# 85

by_id.reset_index()
```
<!-- {: data-highlight="set_index"} -->

`set_index()` replaces the row labels; `reset_index()` restores a column.

See: [set_index](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.set_index.html)

### Update selected cells

```python
df.loc[df["score"] > 80, "score"] = 100
df
#    id city  score
# 0   1   NY    100
# 1   2   LA    100
# 2   3   NY     70
# 3   4   LA    100
```
<!-- {: data-highlight=".loc"} -->

Chained assignment like `df["score"][mask] = 100` no longer works in pandas 3.

See: [Copy-on-Write](https://pandas.pydata.org/docs/user_guide/migration.html#copy-on-write)

## Data structures
<!-- {: .-three-column} -->

### Series

```python
s = pd.Series([1, 2, 3],
              index=["a", "b", "c"],
              name="x")

s
# a    1
# b    2
# c    3
# Name: x, dtype: int64
```
<!-- {: data-highlight="pd.Series"} -->

A Series pairs values with labels; `s.loc["b"]` selects by label.

See: [Series](https://pandas.pydata.org/docs/reference/api/pandas.Series.html)

### DataFrame

```python
small = pd.DataFrame({
    "city": ["NY", "LA"],
    "score": [90, 85],
})

small.columns
# Index(['city', 'score'], dtype='str')
```
<!-- {: data-highlight="pd.DataFrame"} -->

A DataFrame is a table of labeled columns, each backed by a Series.

See: [DataFrame](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html)

### Convert column types

```python
df.astype({"score": "float64"}).dtypes
# id       int64
# city         str
# score    float64
# dtype: object
```
<!-- {: data-highlight="astype"} -->

`astype()` returns a new frame; the original `df` keeps its own dtypes.

See: [dtypes](https://pandas.pydata.org/docs/user_guide/basics.html#dtypes)

## Aggregation
<!-- {: .-three-column} -->

### Summarize groups

```python
df.groupby("city")["score"].mean()
# city
# LA    90.0
# NY    80.0
# Name: score, dtype: float64
```
<!-- {: data-highlight="groupby"} -->

Group keys become the result index; groupby skips missing keys by default.

See: [Group by](https://pandas.pydata.org/docs/user_guide/groupby.html)

### Name aggregations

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

See: [Named aggregation](https://pandas.pydata.org/docs/user_guide/groupby.html#named-aggregation)

### Compute within groups

```python
df.groupby("city")["score"].transform(
    "mean"
)
# 0    80.0
# 1    90.0
# 2    80.0
# 3    90.0
# Name: score, dtype: float64
```
<!-- {: data-highlight="transform"} -->

`transform()` returns one value per input row, aligned to the original index.

See: [transform](https://pandas.pydata.org/docs/user_guide/groupby.html#groupby-transformation-transform)

### Count values

```python
df["city"].value_counts()
# city
# NY    2
# LA    2
# Name: count, dtype: int64
```
<!-- {: data-highlight="value_counts"} -->

Add `normalize=True` for relative frequencies.

See: [value_counts](https://pandas.pydata.org/docs/reference/api/pandas.Series.value_counts.html)

### Sort by a column

```python
df.sort_values("score", ascending=False)
```
<!-- {: data-highlight="sort_values"} -->

Use a list of columns to break ties; `ignore_index=True` renumbers rows.

See: [sort_values](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sort_values.html)

## Reshaping
<!-- {: .-three-column} -->

### Wide to long

```python
wide = pd.DataFrame({
    "id": [1, 2],
    "a": [10, 20],
    "b": [30, 40],
})

wide.melt(
    id_vars="id", value_vars=["a", "b"],
    var_name="key", value_name="val",
)
#    id key  val
# 0   1   a   10
# 1   2   a   20
# 2   1   b   30
# 3   2   b   40
```
<!-- {: data-highlight="melt"} -->

`melt()` stacks columns into rows, keeping `id_vars` fixed.

See: [melt](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.melt.html)

### Long to wide

```python
long = pd.DataFrame({
    "id": [1, 1, 2, 2],
    "key": ["a", "b", "a", "b"],
    "val": [10, 30, 20, 40],
})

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

`pivot()` needs unique `index`/`columns` pairs; use `pivot_table()` otherwise.

See: [pivot](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot.html)

### Pivot with aggregation

```python
pt = pd.DataFrame({
    "city": ["NY", "NY", "NY",
             "LA", "LA"],
    "year": [2025, 2025, 2026,
             2025, 2026],
    "score": [80, 90, 95, 85, 100],
})

pt.pivot_table(
    index="city", columns="year",
    values="score", aggfunc="mean",
)
# year  2025   2026
# city
# LA    85.0  100.0
# NY    85.0   95.0
```
<!-- {: data-highlight="pivot_table"} -->

`pivot_table()` collapses duplicate keys with `aggfunc`, which defaults to mean.

See: [pivot_table](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot_table.html)

## Combine

### Concatenate rows

```python
pd.concat(
    [df.iloc[:2], df.iloc[2:]],
    ignore_index=True,
)
```
<!-- {: data-highlight="pd.concat"} -->

`concat()` stacks frames; `axis=1` aligns them side by side by index.

See: [concat](https://pandas.pydata.org/docs/reference/api/pandas.concat.html)

### Merge on a key

```python
other = pd.DataFrame({
    "city": ["NY", "LA", "SF"],
    "pop": [8, 4, 1],
})

df.merge(other, on="city")
#    id city  score  pop
# 0   1   NY     90    8
# 1   2   LA     85    4
# 2   3   NY     70    8
# 3   4   LA     95    4
```
<!-- {: data-highlight="df.merge"} -->

`how` selects inner, left, right, or outer joins; it defaults to inner.

See: [Merge](https://pandas.pydata.org/docs/user_guide/merging.html)

## Missing data
<!-- {: .-three-column} -->

### Find missing values

```python
missing = pd.DataFrame({
    "city": ["NY", None, "LA"],
    "score": [90, float("nan"), 80],
})

missing.isna().sum()
# city     1
# score    1
# dtype: int64
```
<!-- {: data-highlight="isna"} -->

`notna()` is the inverse; `isna()` also detects `pd.NA` and `NaT`.

See: [Missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)

### Drop incomplete rows

```python
missing.dropna(subset=["score"])
#   city  score
# 0   NY   90.0
# 2   LA   80.0
```
<!-- {: data-highlight="dropna"} -->

Without `subset`, a row is dropped if any column is missing.

See: [dropna](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.dropna.html)

### Fill missing values

```python
missing.fillna(
    {"score": 0, "city": "Unknown"}
)
#       city  score
# 0       NY   90.0
# 1  Unknown    0.0
# 2       LA   80.0
```
<!-- {: data-highlight="fillna"} -->

Pass a dict to fill different columns with different values.

See: [fillna](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.fillna.html)

### Missing strings

```python
pd.Series(["a", None, "c"]).dtype
# str
```
<!-- {: data-highlight="str"} -->

Text columns use `str` dtype in pandas 3, so missing strings are `NaN`.

See: [String dtype](https://pandas.pydata.org/docs/user_guide/text.html)

## Input and output
<!-- {: .-three-column} -->

### Read selected columns

```python
pd.read_csv("data.csv",
            usecols=["id", "city"])
#    id city
# 0   1   NY
# 1   2   LA
# 2   3   NY
# 3   4   LA
```
<!-- {: data-highlight="usecols"} -->

Include a column in both `usecols` and `parse_dates` if you parse it.

See: [read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)

### Parse date columns

```python
from io import StringIO

csv = (
    "id,city,score,date\n"
    "1,NY,90,2026-01-01\n"
    "2,LA,,2026-01-02\n"
)
pd.read_csv(StringIO(csv),
            parse_dates=["date"]).dtypes
# id                int64
# city                str
# score           float64
# date     datetime64[us]
# dtype: object
```
<!-- {: data-highlight="parse_dates"} -->

`StringIO` keeps the example standalone; pass a file path to read a real CSV.

See: [to_datetime](https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html)

### Write to Excel or Parquet

```python
df.to_excel("out.xlsx", index=False)
df.to_parquet("out.parquet")
```
<!-- {: data-highlight="to_excel; to_parquet"} -->

Excel needs `openpyxl`; Parquet needs `pyarrow` or `fastparquet`.

See: [IO tools](https://pandas.pydata.org/docs/user_guide/io.html)

### Read Excel sheets

```python
pd.read_excel("book.xlsx",
              sheet_name="Sheet1")
```
<!-- {: data-highlight="read_excel"} -->

`sheet_name=None` returns a dict of all sheets, keyed by sheet name.

See: [read_excel](https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html)

## Also see

- [Python cheatsheet](./python)
- [PyTorch cheatsheet](./pytorch)
