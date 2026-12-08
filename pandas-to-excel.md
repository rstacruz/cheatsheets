---
title: How to read and write Excel files with pandas
link_title: Read and write Excel files
subtitle: Read and write sheets
description: '`df.to_excel("out.xlsx", index=False)` writes the sheet; `sheet_name="Sales"` names it and `pd.read_excel("out.xlsx")` reads it.'
layout: snippet
parent: /pandas
category: Python
logo: { src: /assets/logos/pandas.svg, mono: true }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "pandas 3.1.2."
links:
  - title: to_excel API
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html
  - title: read_excel API
    url: https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html
  - title: pandas cheatsheet
    url: /pandas
---

## Excel files
<!-- {: .-snippets} -->

### Write without the index
<!-- {: .-snippet} -->

```python
df = pd.DataFrame({
    "name": ["Ann", "Bo"],
    "score": [90, 85],
})

df.to_excel("out.xlsx", index=False)
```
<!-- {: data-highlight="index=False"} -->

**Writes an .xlsx file.** `index=False` leaves out row labels; writing `.xlsx` needs `openpyxl` installed. See [to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html).

### Name the sheet
<!-- {: .-snippet} -->

```python
df.to_excel(
    "out.xlsx", sheet_name="Sales",
    index=False,
)
```
<!-- {: data-highlight='sheet_name="Sales"'} -->

**Sets the tab title.** `sheet_name` names the worksheet; without it pandas uses `Sheet1`. See [to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html).

### Read a sheet
<!-- {: .-snippet} -->

```python
pd.read_excel(
    "out.xlsx", sheet_name="Sales"
)
#   name  score
# 0  Ann     90
# 1   Bo     85
```
<!-- {: data-highlight="pd.read_excel("} -->

**Reads back a sheet.** `sheet_name` selects the worksheet by title; omit it to read the first one. See [read_excel](https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html).

### Read every sheet
<!-- {: .-snippet} -->

#### Write two sheets

```python
with pd.ExcelWriter("out.xlsx") as xw:
    df.to_excel(xw, sheet_name="Sales",
                index=False)
    df.head(1).to_excel(
        xw, sheet_name="Top", index=False
    )
```

#### Read all sheets

```python
pd.read_excel(
    "out.xlsx", sheet_name=None
).keys()
# dict_keys(['Sales', 'Top'])
```
<!-- {: data-highlight="sheet_name=None"} -->

**Reads all sheets.** `ExcelWriter` writes several sheets into one workbook; `sheet_name=None` returns a dict keyed by worksheet name. See [read_excel](https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html).
