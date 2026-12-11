---
title: How to preprocess numeric and categorical columns in scikit-learn
link_title: Preprocess columns
subtitle: Separate column preprocessing
description: '`ColumnTransformer` routes numeric columns to `StandardScaler` and text columns to `OneHotEncoder`, then concatenates the results in order.'
layout: snippet
parent: /scikit-learn
category: Python
logo: { src: /assets/logos/scikit-learn.svg }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "scikit-learn 1.10.0."
links:
  - title: ColumnTransformer API
    url: https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html
  - title: Pipeline guide
    url: https://scikit-learn.org/stable/modules/compose.html
  - title: scikit-learn cheatsheet
    url: /scikit-learn
---

## Preprocessing columns
<!-- {: .-snippets} -->

### Route columns by name

<!-- {: .-snippet} -->

```python
import pandas as pd

from sklearn.compose import (
    ColumnTransformer,
)
from sklearn.preprocessing import (
    OneHotEncoder, StandardScaler,
)

frame = pd.DataFrame({
    "age": [20, 30, 40, 50],
    "city": ["NY", "LA", "NY", "LA"],
    "score": [90., 80., 70., 60.],
})

prep = ColumnTransformer([
    ("num", StandardScaler(),
     ["age", "score"]),
    ("cat", OneHotEncoder(
        handle_unknown="ignore"),
     ["city"]),
])
prep.fit_transform(frame).round(3)
# array([[-1.342,  1.342, 0., 1.],
#        [-0.447,  0.447, 1., 0.],
#        [ 0.447, -0.447, 0., 1.],
#        [ 1.342, -1.342, 1., 0.]])
```
<!-- {: data-highlight="ColumnTransformer("} -->

**Routes columns by type.** Numeric columns go to the scaler and text columns to the encoder in one fitted transformer. See [ColumnTransformer](https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html).

### Read output column names

<!-- {: .-snippet} -->

```python
prep.get_feature_names_out()
# array(['num__age', 'num__score',
#        'cat__city_LA', 'cat__city_NY'],
#       dtype=object)
```
<!-- {: data-highlight="get_feature_names_out"} -->

**Names every output.** The prefix shows which transformer produced each column, in output order. See [ColumnTransformer](https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html).

### Handle unseen categories

<!-- {: .-snippet} -->

```python
new = pd.DataFrame({
    "age": [25],
    "city": ["SF"],
    "score": [85.],
})

prep.transform(new).round(3)
# array([[-0.894,  0.894, 0., 0.]])
```
<!-- {: data-highlight="prep.transform"} -->

**Zeroes unseen categories.** `handle_unknown="ignore"` encodes a new city as all zeros instead of raising. See [OneHotEncoder](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html).

### Fit a model pipeline

<!-- {: .-snippet} -->

```python
from sklearn.pipeline import Pipeline
from sklearn.linear_model import (
    LogisticRegression,
)

pipe = Pipeline([
    ("prep", prep),
    ("model", LogisticRegression(
        max_iter=1000)),
])
pipe.fit(frame, [0, 1, 0, 1])

pipe.predict(frame)
# array([0, 1, 0, 1])
```
<!-- {: data-highlight="Pipeline("} -->

**Preprocesses then predicts.** The pipeline fits preprocessing on training rows and applies it at prediction time. See [Pipeline](https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html).
