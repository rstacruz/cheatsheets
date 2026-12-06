---
title: How to route an incoming email in Rails
link_title: Route an inbound email
subtitle: Rails routing for inbound email
layout: snippet
parent: /actionmailbox
category: Rails
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "Rails 8.1.4.1."
description: 'Use `routing(/^save@/i => :forwards)` in ApplicationMailbox to send matching inbound email to a Rails mailbox.'
links:
  - title: Action Mailbox routing guide
    url: https://guides.rubyonrails.org/action_mailbox_basics.html#configure-routing
  - title: ActionMailbox::Base
    url: https://api.rubyonrails.org/classes/ActionMailbox/Base.html
---

## Routing
<!-- {: .-snippets} -->

### Match a recipient
<!-- {: .-snippet} -->

```ruby
routing(/^save@/i => :forwards)
```
<!-- {: data-highlight="routing(/^save@/i => :forwards)"} -->

**Matches any recipient.** The regexp tests `to`, `cc`, and `bcc`. See [routing](https://guides.rubyonrails.org/action_mailbox_basics.html#configure-routing).

### Match an exact address
<!-- {: .-snippet} -->

```ruby
routing("help@example.com" => :help)
```
<!-- {: data-highlight='"help@example.com"'} -->

**Matches one address.** A string must equal a recipient exactly. See [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html).

### Match with a callable
<!-- {: .-snippet} -->

```ruby
routing(
  ->(e) { e.mail.to.size > 2 } => :many
)
```
<!-- {: data-highlight="->(e)"} -->

**Routes with Ruby logic.** A proc receives the inbound email; other objects implement `match?(inbound_email)`. See [routing options](https://api.rubyonrails.org/classes/ActionMailbox/Base.html).

### Add a fallback
<!-- {: .-snippet} -->

```ruby
routing :all => :backstop
```
<!-- {: data-highlight=":all"} -->

**Catches unmatched mail.** Put `:all` last, after the specific routes. See [routing options](https://api.rubyonrails.org/classes/ActionMailbox/Base.html).
