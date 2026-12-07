---
title: How to render @mentions as Action Text attachments
link_title: Render Action Text mentions
subtitle: Signed GlobalID mentions
layout: snippet
parent: /actiontext
category: Rails
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Rails 8.1.4.1."
description: 'Make a model attachable, embed `user.attachable_sgid` in `<action-text-attachment>`, and define `to_attachable_partial_path` for the mention.'
links:
  - title: Signed GlobalID attachments
    url: https://guides.rubyonrails.org/action_text_overview.html#signed-globalid
  - title: ActionText::Attachable
    url: https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/Attachable.html
---

## Render mentions
<!-- {: .-snippets} -->

### Make the model attachable
<!-- {: .-snippet} -->

```ruby
class User < ApplicationRecord
  include ActionText::Attachable
end
```
<!-- {: data-highlight="ActionText::Attachable"} -->

**Resolves signed IDs.** The module lets Action Text find and render the mentioned record. See [Attachable](https://api.rubyonrails.org/v8.1.4.1/classes/ActionText/Attachable.html).

### Insert the mention
<!-- {: .-snippet} -->

```ruby
sgid = user.attachable_sgid
html = <<~HTML
  <action-text-attachment sgid="#{sgid}">
  </action-text-attachment>
HTML
article.content.body = html
```
<!-- {: data-highlight="attachable_sgid"} -->

**Stores the mention.** Action Text resolves the SGID whenever the body renders. See [Signed GlobalID](https://guides.rubyonrails.org/action_text_overview.html#signed-globalid).

### Render the published mention
<!-- {: .-snippet} -->

#### app/views/users/_user.html.erb

```erb
<%= link_to "@#{user.name}", user %>
```

**Renders a link.** The default partial path is `users/user`, with the record as its local. See [rendering attachments](https://guides.rubyonrails.org/action_text_overview.html#rendering-an-action-text-attachment).

### Handle deleted users
<!-- {: .-snippet} -->

```ruby
class User < ApplicationRecord
  def self.to_missing_attachable_partial_path
    "users/missing_mention"
  end
end
```
<!-- {: data-highlight="to_missing_attachable_partial_path"} -->

**Handles missing records.** Define it as a class method; the partial replaces deleted mentions. See [missing attachment partial](https://guides.rubyonrails.org/action_text_overview.html#rendering-a-partial-for-an-unresolved-instance-or-missing-action-text-attachment).
