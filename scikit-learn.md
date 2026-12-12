---
title: scikit-learn
subtitle: Python machine learning library
category: Python
tier: t2
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
last_verified_with: "scikit-learn 1.10.0."
logo: { src: /assets/logos/scikit-learn.svg }
fragments:
  - "load_iris"
  - "train_test_split"
  - ".fit(X_train"
  - ".predict("
  - "predict_proba("
  - "StandardScaler"
  - "OneHotEncoder"
  - "SimpleImputer"
  - "Pipeline("
  - "fit_predict("
  - "cross_val_score"
  - "confusion_matrix"
  - "GridSearchCV"
  - "joblib.dump("
  - "joblib.load("
  - "KMeans("
  - "clone("
  - "random_state=42"
intro: |
  [scikit-learn](https://scikit-learn.org/stable/) is a Python library for machine learning. This reference covers the estimator API, preprocessing, pipelines, evaluation, and model persistence.
keywords: [scikit-learn, sklearn, estimator, Pipeline, train_test_split, GridSearchCV]
links:
  - title: scikit-learn documentation
    url: https://scikit-learn.org/stable/
  - title: User guide
    url: https://scikit-learn.org/stable/user_guide.html
  - title: API reference
    url: https://scikit-learn.org/stable/modules/classes.html
---

## Essentials
<!-- {: .-three-column} -->

### Install

```bash
pip install scikit-learn
```

Installs scikit-learn with NumPy, SciPy, and joblib.

See: [Installing scikit-learn](https://scikit-learn.org/stable/install.html)

### Load a dataset

![load_iris bundles features and target together; return_X_y=True unpacks them into X (150, 4) and y (150,), aligned row by row](/assets/illustrations/scikit-learn-data.svg "One bundle in, X and y out — one row is one sample plus its label.")
<!-- {: .-figure } -->

```python
from sklearn.datasets import load_iris

X, y = load_iris(return_X_y=True)

X.shape
# (150, 4)

y[:3]
# array([0, 0, 0])
```
<!-- {: data-highlight="load_iris("} -->

`X` holds features, one row per sample; `y` holds the target for each row.

See: [load_iris](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_iris.html)

### Split train and test

![train_test_split with test_size=0.2 turns 150 rows into 120 training rows and 30 held-out test rows](/assets/illustrations/scikit-learn-split.svg "80% to train on, 20% held out for scoring.")
<!-- {: .-figure } -->

```python
from sklearn.model_selection import (
    train_test_split,
)

X_train, X_test, y_train, y_test = (
    train_test_split(
        X, y, test_size=0.2,
        random_state=42,
    )
)

X_test.shape
# (30, 4)
```
<!-- {: data-highlight="train_test_split("} -->

`test_size=0.2` holds out 20% for scoring; `random_state` makes the split repeatable.

See: [train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html)

### Fit a classifier

![fit() changes an unfitted estimator (parameters only) into a fitted one with learned coef_ and classes_](/assets/illustrations/scikit-learn-fit.svg "fit() is a state change: parameters in, learned attributes out.")
<!-- {: .-figure } -->

```python
from sklearn.linear_model import (
    LogisticRegression,
)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

model.score(X_test, y_test)
# 1.0
```
<!-- {: data-highlight=".fit("} -->

`fit()` learns from the training rows; `score()` reports accuracy on held-out rows.

See: [LogisticRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html)

### Predict labels and probabilities

![predict_proba returns one probability per class and predict picks the highest: class 1 at 0.828 wins over class 0 at 0.004 and class 2 at 0.168](/assets/illustrations/scikit-learn-proba.svg "One probability per class — predict picks the largest.")
<!-- {: .-figure } -->

```python
model.predict(X_test[:3])
# array([1, 0, 2])

model.predict_proba(X_test[:2]).round(3)
# array([[0.004, 0.828, 0.168],
#        [0.947, 0.053, 0.   ]])
```
<!-- {: data-highlight="predict(; predict_proba"} -->

`predict()` returns labels; `predict_proba()` returns one probability per class in `model.classes_`.

See: [LogisticRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html)

## Estimators
<!-- {: .-three-column} -->

### Train a regressor

```python
import numpy as np

from sklearn.linear_model import (
    LinearRegression,
)

x = np.array([[1.], [2.], [3.]])
y_reg = np.array([3., 5., 7.])

reg = LinearRegression()
reg.fit(x, y_reg)

reg.predict([[4.]])
# array([9.])
```
<!-- {: data-highlight="LinearRegression("} -->

A regressor predicts a number; `fit()` stores `coef_` and `intercept_` after training.

See: [LinearRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html)

### Cluster data

![KMeans groups four points into two clusters without labels; fit_predict returns cluster ids and learned centres](/assets/illustrations/scikit-learn-cluster.svg "No labels in — group ids and centres out.")
<!-- {: .-figure } -->

```python
from sklearn.cluster import KMeans

cluster = KMeans(
    n_clusters=2, n_init=10,
    random_state=42,
)
cluster.fit_predict(
    [[0, 0], [0, 1],
     [10, 10], [10, 11]]
)
# array([0, 0, 1, 1])
```
<!-- {: data-highlight="fit_predict"} -->

Clustering is unsupervised: `fit_predict()` returns a group label per row, with no target vector.

See: [KMeans](https://scikit-learn.org/stable/modules/generated/sklearn.cluster.KMeans.html)

### Copy an estimator

```python
from sklearn.base import clone

copy = clone(model)
copy.fit(X_train, y_train)

copy.get_params()["max_iter"]
# 1000
```
<!-- {: data-highlight="clone("} -->

`clone()` returns an unfitted estimator with the same parameters; the fitted original is untouched.

See: [clone](https://scikit-learn.org/stable/modules/generated/sklearn.base.clone.html)

### Set parameters

```python
model.set_params(max_iter=500)
# LogisticRegression(max_iter=500)

model.fit(X_train, y_train)
model.score(X_test, y_test)
# 1.0
```
<!-- {: data-highlight="set_params"} -->

`set_params()` changes constructor parameters in place; refit before scoring with the new values.

See: [LogisticRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html)

## Preprocessing
<!-- {: .-three-column} -->

### Scale numeric features

![StandardScaler rescales each column by its training mean and spread, so columns spanning 1-3 and 10-30 both centre on zero after fitting](/assets/illustrations/scikit-learn-scale.svg "Fit on train rows, then every column centres on zero.")
<!-- {: .-figure } -->

```python
import numpy as np

from sklearn.preprocessing import (
    StandardScaler,
)

data = np.array(
    [[1., 10.], [2., 20.],
     [3., 30.]]
)

scaler = StandardScaler()
scaler.fit(data)

scaler.transform([[4., 40.]]).round(3)
# array([[2.449, 2.449]])
```
<!-- {: data-highlight="StandardScaler("} -->

Scaling subtracts the training mean and divides by the training spread; fit on train rows only.

See: [StandardScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html)

### Encode categories

![OneHotEncoder turns one category column with values red, blue, red into two 0/1 columns, one per category](/assets/illustrations/scikit-learn-encode.svg "One text column becomes one 0/1 column per category.")
<!-- {: .-figure } -->

```python
from sklearn.preprocessing import (
    OneHotEncoder,
)

encoder = OneHotEncoder(
    sparse_output=False,
)
encoder.fit_transform(
    [["red"], ["blue"], ["red"]]
)
# array([[0., 1.],
#        [1., 0.],
#        [0., 1.]])
```
<!-- {: data-highlight="OneHotEncoder("} -->

Each category becomes its own 0/1 column; `sparse_output=False` returns a plain array.

See: [OneHotEncoder](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html)

### Impute missing values

![SimpleImputer with mean strategy fills the two NaN gaps with their column means, 4 and 2, giving a complete 3 by 2 array](/assets/illustrations/scikit-learn-impute.svg "Gaps are filled with each column's mean.")
<!-- {: .-figure } -->

```python
import numpy as np

from sklearn.impute import (
    SimpleImputer,
)

data = np.array(
    [[1., np.nan],
     [np.nan, 4.],
     [3., 4.]]
)

SimpleImputer(
    strategy="mean",
).fit_transform(data)
# array([[1., 4.],
#        [2., 4.],
#        [3., 4.]])
```
<!-- {: data-highlight="SimpleImputer("} -->

`strategy="mean"` fills gaps with each column's training mean; `"most_frequent"` suits categories.

See: [SimpleImputer](https://scikit-learn.org/stable/modules/generated/sklearn.impute.SimpleImputer.html)

## Pipelines
<!-- {: .-three-column} -->

### Build a pipeline

```python
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import (
    StandardScaler,
)
from sklearn.linear_model import (
    LogisticRegression,
)

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("model", LogisticRegression(
        max_iter=1000)),
])
pipe.fit(X_train, y_train)

pipe.score(X_test, y_test)
# 1.0
```
<!-- {: data-highlight="Pipeline("} -->

A pipeline chains transformers into a final estimator, so preprocessing refits and applies together.

See: [Pipeline](https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html)

### Preprocess columns

![ColumnTransformer routes the age column to StandardScaler and the city column to OneHotEncoder, then concatenates num_age, cat_city_LA and cat_city_NY](/assets/illustrations/scikit-learn-columns.svg "Each column group goes to its own preprocessor.")
<!-- {: .-figure } -->

```python
import pandas as pd

from sklearn.compose import (
    ColumnTransformer,
)
from sklearn.preprocessing import (
    OneHotEncoder, StandardScaler,
)

frame = pd.DataFrame({
    "age": [20, 30, 40],
    "city": ["NY", "LA", "NY"],
})

prep = ColumnTransformer([
    ("num", StandardScaler(), ["age"]),
    ("cat", OneHotEncoder(
        handle_unknown="ignore"),
     ["city"]),
])
prep.fit(frame)

prep.get_feature_names_out()
# array(['num__age', 'cat__city_LA',
#        'cat__city_NY'], dtype=object)
```
<!-- {: data-highlight="ColumnTransformer("} -->

`ColumnTransformer` sends named columns to different preprocessors, then combines the outputs.

See: [ColumnTransformer](https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html)

### Access pipeline steps

```python
list(pipe.named_steps)
# ['scaler', 'model']

pipe.named_steps["model"]
# LogisticRegression(max_iter=1000)
```
<!-- {: data-highlight="named_steps"} -->

`named_steps` maps step names to fitted objects; `pipe.steps` lists them in order.

See: [Pipeline](https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html)

## Evaluation
<!-- {: .-three-column} -->

### Cross-validate a model

![Cross-validation splits data into five folds, holds out a different fold as test in each round, and averages the five scores](/assets/illustrations/scikit-learn-cv.svg "Five rounds, each holding out a different fold.")
<!-- {: .-figure } -->

```python
from sklearn.model_selection import (
    cross_val_score,
)

scores = cross_val_score(
    model, X, y, cv=5,
)
scores.round(3)
# array([0.967, 1.   , 0.933,
#        0.967, 1.   ])

scores.mean().round(3)
# 0.973
```
<!-- {: data-highlight="cross_val_score("} -->

`cv=5` trains five times on four folds and scores on the held-out fifth; the mean is the headline estimate.

See: [cross_val_score](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.cross_val_score.html), [Model selection](https://scikit-learn.org/stable/model_selection.html)

### Score a classifier

```python
from sklearn.metrics import (
    accuracy_score, f1_score,
)

y_true = [0, 0, 1, 1, 2, 2]
y_pred = [0, 1, 1, 1, 2, 0]

accuracy_score(y_true, y_pred)
# 0.6666666666666666

round(f1_score(
    y_true, y_pred, average="weighted",
), 3)
# 0.656
```
<!-- {: data-highlight="accuracy_score(; f1_score("} -->

`accuracy_score` and `f1_score` both take true labels first, then predictions.

See: [accuracy_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.accuracy_score.html), [f1_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html)

### Classification metrics

| Function | Use for |
| --- | --- |
| `accuracy_score` | Fraction of correct labels |
| `precision_score` | Correct positives among predicted positives |
| `recall_score` | Found positives among actual positives |
| `f1_score` | Harmonic mean of precision and recall |

Add `average="weighted"` for multiclass precision, recall, and F1.

See: [Metrics](https://scikit-learn.org/stable/modules/model_evaluation.html), [classification_report](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.classification_report.html)

### Read a confusion matrix

![Confusion matrix with true labels as rows and predicted labels as columns; diagonal cells 1, 2, 1 are correct predictions and off-diagonal cells are mix-ups](/assets/illustrations/scikit-learn-confusion.svg "Diagonal is correct; off-diagonal is mix-ups.")
<!-- {: .-figure } -->

```python
import numpy as np

from sklearn.metrics import (
    confusion_matrix,
)

y_true = np.array([0, 0, 1, 1, 2, 2])
y_pred = np.array([0, 1, 1, 1, 2, 0])

confusion_matrix(y_true, y_pred)
# array([[1, 1, 0],
#        [0, 2, 0],
#        [1, 0, 1]])
```
<!-- {: data-highlight="confusion_matrix("} -->

Rows are true labels, columns are predicted labels; the diagonal counts correct predictions.

See: [confusion_matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html)

### Score a regressor

```python
from sklearn.metrics import (
    mean_absolute_error,
    r2_score,
    root_mean_squared_error,
)

y_true = [3., -0.5, 2., 7.]
y_pred = [2.5, 0., 2., 8.]

round(root_mean_squared_error(
    y_true, y_pred), 3)
# 0.612

round(mean_absolute_error(
    y_true, y_pred), 3)
# 0.5

round(r2_score(y_true, y_pred), 3)
# 0.949
```
<!-- {: data-highlight="root_mean_squared_error(; mean_absolute_error("} -->

RMSE penalizes large errors most; MAE reports the typical error size in target units. R² is the share of variance explained; 1.0 is a perfect fit.

See: [root_mean_squared_error](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.root_mean_squared_error.html), [mean_absolute_error](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_absolute_error.html), [r2_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.r2_score.html)

### Inspect feature importances

![Random forest feature importances rank petal length and petal width highest at 0.436 each, ahead of sepal length at 0.106 and sepal width at 0.022](/assets/illustrations/scikit-learn-importances.svg "Importances sum to 1 — petal features carry this forest.")
<!-- {: .-figure } -->

```python
from sklearn.ensemble import (
    RandomForestClassifier,
)

forest = RandomForestClassifier(
    n_estimators=100, random_state=42,
)
forest.fit(X, y)

forest.feature_importances_.round(3)
# array([0.106, 0.022, 0.436, 0.436])
```
<!-- {: data-highlight="feature_importances_"} -->

Importances sum to 1 across features; they rank `X` columns for this fitted forest only.

See: [RandomForestClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html)

## Tuning
<!-- {: .-three-column} -->

### Grid search

![GridSearchCV tries all four combinations of n_estimators 50 or 100 and max_depth None or 3, and the winner max_depth None with n_estimators 50 is refit on all rows](/assets/illustrations/scikit-learn-grid.svg "Every combo scored by CV — best refit on all rows.")
<!-- {: .-figure } -->

```python
from sklearn.ensemble import (
    RandomForestClassifier,
)
from sklearn.model_selection import (
    GridSearchCV,
)

search = GridSearchCV(
    RandomForestClassifier(
        random_state=42),
    {"n_estimators": [50, 100],
     "max_depth": [None, 3]},
    cv=3,
)
search.fit(X, y)

search.best_params_
# {'max_depth': None, 'n_estimators': 50}

round(search.best_score_, 3)
# 0.967
```
<!-- {: data-highlight="GridSearchCV("} -->

`GridSearchCV` tries every combination under cross-validation; `best_estimator_` is refit on all rows.

See: [GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html)

### Randomized search

```python
from scipy.stats import randint

from sklearn.ensemble import (
    RandomForestClassifier,
)
from sklearn.model_selection import (
    RandomizedSearchCV,
)

search = RandomizedSearchCV(
    RandomForestClassifier(
        random_state=42),
    {"n_estimators": randint(50, 200),
     "max_depth": [None, 3, 5]},
    n_iter=4, cv=3, random_state=42,
)
search.fit(X, y)

search.best_params_
# {'max_depth': 5, 'n_estimators': 142}
```
<!-- {: data-highlight="RandomizedSearchCV("} -->

`RandomizedSearchCV` samples `n_iter` combinations from distributions, which suits large search spaces.

See: [RandomizedSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.RandomizedSearchCV.html)

## Persistence
<!-- {: .-three-column} -->

### Save a fitted pipeline

```python
import joblib

joblib.dump(pipe, "model.joblib")
# ['model.joblib']
```
<!-- {: data-highlight="joblib.dump"} -->

Save the whole pipeline, not just the estimator, so preprocessing travels with the model.

See: [Model persistence](https://scikit-learn.org/stable/modules/model_persistence.html)

### Load a saved model

```python
loaded = joblib.load(
    "model.joblib",
)
loaded.predict(X_test[:3])
# array([1, 0, 2])
```
<!-- {: data-highlight="joblib.load"} -->

`load()` restores the fitted pipeline; it can predict on new rows without refitting.

See: [Model persistence](https://scikit-learn.org/stable/modules/model_persistence.html)
