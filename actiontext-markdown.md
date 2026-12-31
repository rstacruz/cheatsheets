---
title: How to convert Action Text to Markdown in Rails
link_title: Convert Action Text to Markdown
subtitle: Rich text conversion
layout: snippet
parent: /actiontext
category: Rails
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Rails main (8.2 development)."
description: 'Call `message.content.to_markdown` to turn stored rich text into `"# Hello\n\nThis is **bold**"` on Rails versions that ship the converter.'
links:
  - title: Action Text CHANGELOG
    url: https://github.com/rails/rails/blob/main/actiontext/CHANGELOG.md
  - title: Markdown conversion source
    url: https://github.com/rails/rails/blob/main/actiontext/lib/action_text/markdown_conversion.rb
---

## Convert to Markdown
<!-- {: .-snippets} -->

### Convert rich text
<!-- {: .-snippet} -->

```ruby
message.content.to_markdown
# => "# Hello\n\nThis is **bold**"
```
<!-- {: data-highlight=".to_markdown"} -->

**Converts stored HTML.** The method is on Rails main, not 8.1.4.1; check your version. See [CHANGELOG](https://github.com/rails/rails/blob/main/actiontext/CHANGELOG.md).

### Convert a fragment
<!-- {: .-snippet} -->

```ruby
ActionText::Content
  .new("<h1>Hello</h1>")
  .to_markdown
# => "# Hello"
```

**Converts fragments.** Pass `attachment_links: true` in a rendering context to link blobs. See [Content source](https://github.com/rails/rails/blob/main/actiontext/lib/action_text/content.rb).

### Customize attachment output
<!-- {: .-snippet} -->

```ruby
def attachable_markdown_representation(
  caption, attachment_links: false
)
  url = Rails.application.routes.url_helpers
    .person_url(self)
  ActionText::MarkdownConversion
    .markdown_link(caption.to_s, url)
end
```
<!-- {: data-highlight="attachable_markdown_representation"} -->

**Overrides attachments.** `markdown_link` escapes the title and rejects unsafe URLs. See [Attachment source](https://github.com/rails/rails/blob/main/actiontext/lib/action_text/attachment.rb).
