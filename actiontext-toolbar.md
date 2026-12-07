---
title: How to customize the Trix toolbar
link_title: Customize Trix toolbar
subtitle: Trix editor buttons
layout: snippet
parent: /actiontext
category: Rails
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Trix 2.1.19, Rails 8.1.4.1."
description: 'Add a `data-trix-action` button with `trix-initialize`, handle `trix-action-invoke`, and remove unwanted buttons from the Trix toolbar.'
links:
  - title: Trix custom actions
    url: https://github.com/basecamp/trix#invoking-external-custom-actions
  - title: Trix attachments
    url: https://github.com/basecamp/trix#storing-attached-files
---

## Customize the toolbar
<!-- {: .-snippets} -->

### Append a button
<!-- {: .-snippet} -->

```js
document.addEventListener(
  "trix-initialize",
  (event) => {
    const row = event.target.toolbarElement
      .querySelector(".trix-button-row")
    const button =
      document.createElement("button")
    button.type = "button"
    button.dataset.trixAction = "x-log"
    button.textContent = "Log"
    row.append(button)
  }
)
```
<!-- {: data-highlight="trix-initialize"} -->

**Adds a toolbar button.** The `x-` prefix marks an external action. See [custom actions](https://github.com/basecamp/trix#invoking-external-custom-actions).

### Handle the click
<!-- {: .-snippet} -->

```js
document.addEventListener(
  "trix-action-invoke",
  (event) => {
    if (event.actionName === "x-log") {
      console.log(event.target.id)
    }
  }
)
```
<!-- {: data-highlight="trix-action-invoke"} -->

**Handles custom actions.** The event exposes `target`, `invokingElement`, and `actionName`. See [custom actions](https://github.com/basecamp/trix#invoking-external-custom-actions).

### Remove the file button
<!-- {: .-snippet} -->

```js
document.addEventListener(
  "trix-initialize",
  (event) => {
    const selector =
      '[data-trix-action="attachFiles"]'
    event.target.toolbarElement
      .querySelector(selector)?.remove()
  }
)
```
<!-- {: data-highlight="attachFiles"} -->

**Hides file uploads.** Also prevent `trix-file-accept` to stop drops and pastes. See [attachments](https://github.com/basecamp/trix#storing-attached-files).
