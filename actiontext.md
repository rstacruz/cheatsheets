---
title: Action Text
subtitle: Rails rich text framework
logo: { set: icon-park-outline, name: text-style }
category: Rails
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
last_verified_with: "Rails 8.1.4.1."
tier: t2
fragments:
  - "action_text:ins"
  - "db:migrate"
  - "has_rich_text"
  - "rich_textarea"
  - "params.expect("
  - "@article.content"
  - ".to_plain_text"
  - "with_rich_text_"
  - ".embeds"
  - ".attachables"
  - "attachable_sgid"
  - "trix-before-init"
  - "trix-change"
  - "trix-file-accept"
  - "fill_in_rich_te"
  - "rich_texts.yml"
  - "FixtureSet.att"
keywords: [Action Text, Rails rich text, Trix editor, has_rich_text, ActionText::Attachable]
intro: |
  Action Text stores rich text in Rails models and renders it with the Trix editor, attachments, and Active Storage.
links:
  - title: Action Text overview
    url: https://guides.rubyonrails.org/action_text_overview.html
  - title: ActionText API
    url: https://api.rubyonrails.org/v8.1.4.1/classes/ActionText.html
  - title: Trix editor
    url: https://trix-editor.org/
---

## Everyday use
<!-- {: .-three-column} -->

### Install

```bash
bin/rails action_text:install
bin/rails db:migrate
```

See: [Installation](https://guides.rubyonrails.org/action_text_overview.html#installation)

### Add to a model

#### app/models/article.rb

```ruby
class Article < ApplicationRecord
  has_rich_text :content
end
```
<!-- {: data-highlight="has_rich_text :content"} -->

See: [Creating rich text content](https://guides.rubyonrails.org/action_text_overview.html#creating-rich-text-content)

### Render a form field

```erb
<%= form_with model: @article do |form| %>
  <%= form.rich_textarea :content %>
<% end %>
```
<!-- {: data-highlight="form.rich_textarea"} -->

See: [rich_textarea](https://api.rubyonrails.org/v8.1.4.1/classes/ActionView/Helpers/FormHelper.html#method-i-rich_textarea)

### Render stored text

```erb
<%= @article.content %>
```
<!-- {: data-highlight="@article.content"} -->

See: [Rendering rich text content](https://guides.rubyonrails.org/action_text_overview.html#rendering-rich-text-content)

### Permit the parameter

```ruby
params.expect(article: [:title, :content])
```
<!-- {: data-highlight="params.expect"} -->

See: [Creating rich text content](https://guides.rubyonrails.org/action_text_overview.html#creating-rich-text-content)

## Rendering

### Output sanitized HTML

```ruby
@article.content.to_s
```
<!-- {: data-highlight=".to_s"} -->

Renders sanitized markup in a `div.trix-content` wrapper.

See: [RichText#to_s](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/RichText.html#method-i-to_s)

### Output plain text

```ruby
@article.content.to_plain_text
# => "Hello"
```
<!-- {: data-highlight=".to_plain_text"} -->

Plain text is not HTML safe; render it as text.

See: [RichText#to_plain_text](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/RichText.html#method-i-to_plain_text)

### Check for content

```ruby
@article.content?
```
<!-- {: data-highlight=".content?"} -->

See: [has_rich_text](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/Attribute.html#method-i-has_rich_text)

### Extract links

```ruby
@article.content.body.links
# => ["https://example.com"]
```
<!-- {: data-highlight=".links"} -->

See: [Content#links](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/Content.html#method-i-links)

### Preload embeds

```ruby
Article.all.with_rich_text_content_and_embeds
```
<!-- {: data-highlight="with_rich_text_content_and_embeds"} -->

Use `with_rich_text_content` for the body alone.

See: [Avoiding N+1 queries](https://guides.rubyonrails.org/action_text_overview.html#avoiding-n-1-queries)

## Attachments

### List embedded files

```ruby
@article.content.embeds.blobs.each do |blob|
  blob.filename
  blob.byte_size
end
```
<!-- {: data-highlight=".embeds"} -->

See: [RichText#embeds](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/RichText.html#method-i-embeds)

### Read attachables

```ruby
@article.content.body.attachables
```
<!-- {: data-highlight=".attachables"} -->

An attachable is any record an `<action-text-attachment>`'s `sgid` resolves to, including blobs.

See: [Content#attachables](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/Content.html#method-i-attachables)

### Make a model attachable

```ruby
class Person < ApplicationRecord
  include ActionText::Attachable
end

person.attachable_sgid
```
<!-- {: data-highlight="ActionText::Attachable; attachable_sgid"} -->

See: [Attachable#attachable_sgid](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/Attachable.html#method-i-attachable_sgid)

### Embed a signed GlobalID

```html
<action-text-attachment
  sgid="<%= person.attachable_sgid %>">
</action-text-attachment>
```
<!-- {: data-highlight="sgid"} -->

See: [Signed GlobalID](https://guides.rubyonrails.org/action_text_overview.html#signed-globalid)

### Add an attachment via API

```ruby
body = article.content.body
article.content.body = body.append_attachables([blob])
```
<!-- {: data-highlight=".append_attachables"} -->

See: [Content#append_attachables](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/Content.html#method-i-append_attachables)

## Attachment rendering

### Render a custom partial

```ruby
class User < ApplicationRecord
  def to_attachable_partial_path
    "users/attachable"
  end
end
```
<!-- {: data-highlight="to_attachable_partial_path"} -->

The model is available as the partial's local.

See: [Different attachment partial](https://guides.rubyonrails.org/action_text_overview.html#rendering-a-different-partial-for-the-action-text-attachment)

### Render a missing attachment

```ruby
class User < ApplicationRecord
  def self.to_missing_attachable_partial_path
    "users/missing_attachable"
  end
end
```
<!-- {: data-highlight="to_missing_attachable_partial_path"} -->

Used when the signed GlobalID no longer resolves.

See: [Missing attachment partial](https://guides.rubyonrails.org/action_text_overview.html#rendering-a-partial-for-an-unresolved-instance-or-missing-action-text-attachment)

### Customize the blob template

#### app/views/active_storage/blobs/_blob.html.erb

```erb
<%= image_tag blob.representation(
  resize_to_limit: [1024, 768]) %>
```

The installer creates this template for inline images.

See: [Embedded images and attachments](https://guides.rubyonrails.org/action_text_overview.html#customizing-html-for-embedded-images-and-attachments)

## Trix editor

### Override styles

#### app/assets/stylesheets/actiontext.css

```css
.trix-content h1 {
  color: rebeccapurple;
}
```

See: [Trix styles](https://guides.rubyonrails.org/action_text_overview.html#removing-or-adding-trix-styles)

### Change the wrapper

#### app/views/layouts/action_text/contents/_content.html.erb

```erb
<div class="trix-content">
  <%= yield %>
</div>
```

See: [Editor container](https://guides.rubyonrails.org/action_text_overview.html#customizing-the-editor-container)

### Remove the toolbar

```js
document.addEventListener("trix-before-initialize", () => {
  Trix.config.toolbar.getDefaultHTML = () => ""
})
```
<!-- {: data-highlight="getDefaultHTML"} -->

See: [Creating a toolbar](https://github.com/basecamp/trix#creating-a-toolbar)

### React to edits

```js
document.addEventListener("trix-change", (event) => {
  console.log(event.target.value)
})
```
<!-- {: data-highlight="trix-change"} -->

See: [Trix validation](https://github.com/basecamp/trix#validating-the-editor)

### Block dropped files

```js
document.addEventListener("trix-file-accept", (event) => {
  event.preventDefault()
})
```
<!-- {: data-highlight="trix-file-accept"} -->

See: [Trix attachments](https://github.com/basecamp/trix#storing-attached-files)

### Watch upload errors

```js
document.addEventListener("direct-upload:error", (event) => {
  console.log(event.detail.error)
})
```
<!-- {: data-highlight="direct-upload:error"} -->

See: [Direct upload events](https://guides.rubyonrails.org/action_text_overview.html#attachment-direct-upload-javascript-events)

## Testing

### Add a rich text fixture

#### test/fixtures/action_text/rich_texts.yml

```yaml
first:
  record: first (Article)
  name: content
  body: <div>Hello, world.</div>
```

See: [ActionText::FixtureSet](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/FixtureSet.html)

### Fixture an attachment

```erb
<%= ActionText::FixtureSet.attachment("articles", :first) %>
```
<!-- {: data-highlight="FixtureSet.attachment"} -->

Place the call inside a fixture's `body:`.

See: [FixtureSet.attachment](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/FixtureSet.html#method-c-attachment)

### Fill a Trix field

```ruby
fill_in_rich_textarea "Content", with: "<em>Hello</em>"
```
<!-- {: data-highlight="fill_in_rich_textarea"} -->

Included in Rails system tests; finds editors by id, label, placeholder, aria-label, or input name.

See: [SystemTestHelper](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/SystemTestHelper.html#method-i-fill_in_rich_textarea)

### Assert rendered content

```ruby
assert_includes article.content.to_s, "<h1>Hello</h1>"
```
<!-- {: data-highlight="assert_includes"} -->

See: [RichText#to_s](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/RichText.html#method-i-to_s)
