---
title: HTML
seo_title: HTML cheatsheet — structure, elements, metadata
description: "HTML documents use doctypes, metadata, landmarks, inline semantics, media, images, scripts, and accessible structure."
subtitle: Document markup language
logo: { src: /assets/logos/html.svg }
category: HTML
last_verified_with: "WHATWG HTML Living Standard, MDN Web Docs."
created_at: 2012-03-16
updated: 2026-11-28
tier: t3
intro: |
  How to write HTML documents: doctype, metadata, landmarks, media, forms, and tables.
links:
  - title: MDN HTML reference
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference
  - title: WHATWG HTML Standard
    url: https://html.spec.whatwg.org/multipage/
---

## Document

### Skeleton

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Page title</title>
  </head>
  <body>
    <h1>Hello</h1>
  </body>
</html>
```

The doctype is not an element and comes first; `<meta charset>` belongs in the first 1024 bytes.

See: [Doctype](https://developer.mozilla.org/en-US/docs/Glossary/Doctype)

### Viewport

```html
<meta name="viewport"
  content="width=device-width, initial-scale=1">
```
<!-- {: data-highlight='name="viewport"'} -->

Match the device width, and leave out `user-scalable=no`, which blocks zoom. `viewport-fit=cover` extends the page under a notch.

See: [viewport meta](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport)

### Icons

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```
<!-- {: data-highlight='rel="icon"'} -->

Browsers pick the best match; the 180×180 PNG is the iOS home screen icon, and the `-precomposed` suffix is gone since iOS 7.

See: [rel="icon"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel#icon)

## Metadata

### Description and social cards

```html
<meta name="description" content="One-line page summary">
<meta property="og:title" content="Page title">
<meta property="og:description" content="One-line page summary">
<meta property="og:image" content="https://example.com/preview.png">
<meta property="og:url" content="https://example.com/page">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```
<!-- {: data-highlight='name="description"; property="og:title"; name="twitter:card"'} -->

Chat apps and social sites read the Open Graph tags; `twitter:card` picks the large image layout.

See: [The Open Graph protocol](https://ogp.me/)

### Scripts

```html
<script src="/app.js" defer></script>
<script type="module" src="/app.js"></script>
<script src="/analytics.js" async></script>
```
<!-- {: data-highlight='defer; type="module"; async'} -->

`defer` keeps execution order after parsing, `type="module"` defers as well and enables imports, and `async` runs whenever the file arrives.

See: [script element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)

### Preload and fonts

```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" href="/fonts/inter.woff2" as="font"
  type="font/woff2" crossorigin>
```
<!-- {: data-highlight='rel="preload"'} -->

A font preload needs `crossorigin` even for a same-origin file, or the browser fetches it twice.

See: [rel="preload"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload)

## Structure

### Landmarks

```html
<body>
  <header>...</header>
  <nav aria-label="Main">...</nav>
  <main>
    <article>
      <h1>Post title</h1>
      <section aria-labelledby="comments">...</section>
    </article>
    <aside>Related</aside>
  </main>
  <footer>...</footer>
</body>
```
<!-- {: data-highlight="<main>"} -->

Keep one `<main>` per page; a `<header>` or `<footer>` inside `<article>` belongs to that article.

See: [ARIA landmark roles](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/landmark_role)

### Inline semantics

```html
<p>
  Use <strong>bold</strong> for importance and <em>stress</em>.
  Press <kbd>Ctrl</kbd>+<kbd>C</kbd>.
  <abbr title="Application Programming Interface">API</abbr>
  shipped <time datetime="2026-11-24">today</time>.
  <mark>Highlight</mark> and <code>npm test</code>.
</p>
```
<!-- {: data-highlight="<strong>; <em>"} -->

`<b>` and `<i>` only change appearance; `<strong>` and `<em>` also carry meaning.

See: [Inline text semantics](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements#inline_text_semantics)

### Details and dialog

#### Disclosure

```html
<details>
  <summary>Shipping details</summary>
  <p>Free over $50.</p>
</details>
```
<!-- {: data-highlight="<details>"} -->

#### Modal

```html
<dialog id="confirm">
  <p>Delete this item?</p>
  <form method="dialog"><button>OK</button></form>
</dialog>
```
<!-- {: data-highlight="<dialog"} -->

#### Open it

```js
document.querySelector("#confirm").showModal()
```
<!-- {: data-highlight="showModal()"} -->

`showModal()` traps focus and adds a backdrop; `show()` opens it without the modal behaviour.

See: [dialog element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)

## Media

### Images

```html
<img src="/photo-800.jpg"
  srcset="/photo-400.jpg 400w, /photo-800.jpg 800w"
  sizes="(min-width: 40em) 50vw, 100vw"
  width="800" height="533" alt="A cat asleep">
```
<!-- {: data-highlight="srcset; sizes"} -->

Always give `width` and `height` to reserve space, and add `loading="lazy"` below the fold.

See: [Responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)

### Picture

```html
<picture>
  <source srcset="/hero.avif" type="image/avif">
  <img src="/hero.jpg" alt="Mountain at dawn">
</picture>
```
<!-- {: data-highlight="<picture>"} -->

The `<img>` inside is required: it renders when no `<source>` matches.

See: [picture element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture)

### Video

```html
<video controls playsinline poster="/poster.jpg">
  <source src="/clip.mp4" type="video/mp4">
  <track kind="captions" src="/clip-en.vtt" srclang="en" default>
</video>
```
<!-- {: data-highlight="<video"} -->

`playsinline` stops iOS from taking the video full screen; `crossorigin` is only needed to read frames in a canvas.

See: [video element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video)

### Links

```html
<a href="/pricing">Pricing</a>
<a href="/report.pdf" download>Report</a>
<a href="mailto:hi@example.com">Email us</a>
<a href="#faq">Skip to FAQ</a>
<a href="https://example.com" target="_blank"
  rel="noreferrer">External</a>
```
<!-- {: data-highlight="<a"} -->

`target="_blank"` already implies `noopener`; add `rel="noreferrer"` to hide the referrer too.

See: [a element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a)

## Forms

### Inputs

```html
<form action="/search" method="get">
  <label for="q">Search</label>
  <input id="q" name="q" type="search" placeholder="Docs">
  <label>
    <input type="checkbox" name="beta" checked> Beta
  </label>
  <button type="submit">Go</button>
</form>
```
<!-- {: data-highlight="<input"} -->

A wrapping `<label>` does not need `for`; the `id`/`for` pair covers the rest.

See: [form element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form)

### Input types

```html
<input type="email" name="email">
<input type="number" name="qty" min="1" step="1">
<input type="date" name="due">
<input type="range" name="volume" min="0" max="100">
<input type="color" name="brand">
<input type="file" name="photo" accept="image/*" multiple>
```
<!-- {: data-highlight="type="} -->

#### Common types

| Type | Use |
| --- | --- |
| `text` | Free text, the default |
| `email` | Address, checked on submit |
| `password` | Masked entry |
| `search` | Text with a clear button |
| --- | --- |
| `number` | Numeric stepper |
| `range` | Slider between min and max |
| `date` | Year, month, and day picker |
| `color` | Color picker, `#rrggbb` |
| `file` | File picker, `accept` filters types |

See: [input element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input)

### Validation

```html
<input type="password" minlength="12" autocomplete="new-password">
<input type="text" pattern="[A-Z]{3}-\d{4}" title="ABC-1234">
<input type="url" name="site" inputmode="url" required>
```
<!-- {: data-highlight="minlength; pattern; required"} -->

Validation runs on submit; `novalidate` on the form opts out, and `:invalid` styles a failing field.

See: [Constraint validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)

### Select and datalist

#### Select

```html
<select name="plan">
  <option value="free">Free</option>
  <option value="pro" selected>Pro</option>
</select>
```
<!-- {: data-highlight="<select"} -->

#### Datalist

```html
<input list="cities" name="city">
<datalist id="cities">
  <option value="Lisbon">
  <option value="Oslo">
</datalist>
```
<!-- {: data-highlight="<datalist"} -->

A `<select>` limits the choice; a `<datalist>` only suggests values and still accepts free text.

See: [select element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select)

## Tables

### Basic table

```html
<table>
  <caption>Q3 revenue</caption>
  <thead>
    <tr><th scope="col">Region</th><th scope="col">Total</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">EU</th><td>12k</td></tr>
  </tbody>
</table>
```
<!-- {: data-highlight="<table>"} -->

`<caption>` names the table; `scope` binds each header to its row or column.

See: [table element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table)

### Spanning cells

```html
<tr>
  <td colspan="2">Merged across two columns</td>
</tr>
<tr>
  <td rowspan="2">Spans two rows</td>
  <td>Next to it</td>
</tr>
```
<!-- {: data-highlight="colspan; rowspan"} -->

Keep spans small: layout tables and deep nesting confuse screen readers.

See: [td element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/td)

