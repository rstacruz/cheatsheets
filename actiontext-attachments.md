---
title: How to fix Action Text images that never save
link_title: Fix Action Text images
subtitle: Troubleshoot Trix uploads
layout: snippet
parent: /actiontext
category: Rails
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Rails 8.1.4.1."
description: 'Run `bin/rails action_text:install`, import `@rails/actiontext`, and install `libvips` when Trix images preview but never save.'
links:
  - title: Action Text installation
    url: https://guides.rubyonrails.org/action_text_overview.html#installation
  - title: Active Storage requirements
    url: https://guides.rubyonrails.org/active_storage_overview.html#requirements
---

## Fix uploads
<!-- {: .-snippets} -->

### Re-run the installer
<!-- {: .-snippet} -->

```bash
bin/rails action_text:install
bin/rails db:migrate
```

**Creates storage tables.** Uploads need both Action Text and Active Storage tables. See [installation](https://guides.rubyonrails.org/action_text_overview.html#installation).

### Load the JavaScript
<!-- {: .-snippet} -->

#### app/javascript/application.js

```js
import "trix"
import "@rails/actiontext"
```
<!-- {: data-highlight="@rails/actiontext"} -->

**Wires direct uploads.** Without it, Trix previews files but never attaches them. See [Active Storage](https://guides.rubyonrails.org/action_text_overview.html#active-storage).

### Add an image processor
<!-- {: .-snippet} -->

#### Gemfile

```ruby
gem "image_processing", "~> 1.2"
```
<!-- {: data-highlight="image_processing"} -->

**Processes image variants.** Install `libvips` or MiniMagick too; missing processors break previews. See [requirements](https://guides.rubyonrails.org/active_storage_overview.html#requirements).

### Purge orphan blobs
<!-- {: .-snippet} -->

#### lib/tasks/active_storage.rake

```ruby
namespace :active_storage do
  task purge_unattached: :environment do
    ActiveStorage::Blob.unattached
      .where(created_at: ..2.days.ago)
      .find_each(&:purge_later)
  end
end
```

**Removes orphan blobs.** Direct uploads that never attach stay in storage; purge them regularly. See [purging](https://guides.rubyonrails.org/active_storage_overview.html#purging-unattached-uploads).
