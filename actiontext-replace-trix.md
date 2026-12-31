---
title: How to replace Trix with Lexxy in Rails
link_title: Replace Trix with Lexxy
subtitle: Rails rich text editor
layout: snippet
parent: /actiontext
category: Rails
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Rails 8.1.4.1, Lexxy 0.9.21."
description: 'Install the `lexxy` gem and import it; on Rails 8.0 and 8.1 forms render Lexxy instead of Trix with `form.rich_text_area`.'
links:
  - title: Lexxy installation
    url: https://lexxy.dev/docs/
  - title: Action Text integration
    url: https://lexxy.dev/docs/#integration-with-action-text
---

## Install Lexxy
<!-- {: .-snippets} -->

### Add the gem
<!-- {: .-snippet} -->

#### Gemfile

```ruby
gem "lexxy", "~> 0.9.21"
```
<!-- {: data-highlight="lexxy"} -->

#### Terminal

```bash
bundle install
```

**Adds the editor gem.** Lexxy 0.9.x supports Rails 8.0 and 8.1. See [installation](https://lexxy.dev/docs/).

### Import with import maps
<!-- {: .-snippet} -->

#### config/importmap.rb

```ruby
pin "lexxy", to: "lexxy.js"
pin "@rails/activestorage",
  to: "activestorage.esm.js"
```

#### app/javascript/application.js

```js
import "lexxy"
```

**Wires the editor.** Action Text uploads also need the Active Storage import. See [installation](https://lexxy.dev/docs/).

### Use the form helper
<!-- {: .-snippet} -->

```erb
<%= form.rich_text_area :content %>
```
<!-- {: data-highlight="rich_text_area"} -->

**Renders Lexxy automatically.** The gem overrides Action Text's helper on Rails 8.0 and 8.1. See [integration](https://lexxy.dev/docs/#integration-with-action-text).

### Select the editor
<!-- {: .-snippet} -->

```ruby
config.action_text.editor = :lexxy
```
<!-- {: data-highlight=":lexxy"} -->

**Sets the default editor.** Rails versions with the editor adapter read this setting. See [editor adapter](https://lexxy.dev/docs/#rails-with-the-action-text-editor-adapter).

### Keep Trix available
<!-- {: .-snippet} -->

#### config/application.rb

```ruby
config.lexxy.override_action_text_defaults =
  false
```
<!-- {: data-highlight="override_action_text_defaults"} -->

#### app/views/articles/_form.html.erb

```erb
<%= form.lexxy_rich_text_area :content %>
```

**Opts out of the override.** Choose Lexxy per field while other editors stay on Trix. See [opting out](https://lexxy.dev/docs/#rails-8-0-and-8-1).
