---
title: How to bounce an inbound email in Rails
link_title: Bounce an inbound email
subtitle: Reject mail from a mailbox
layout: snippet
parent: /actionmailbox
category: Rails
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "Rails 8.1.4.1."
description: 'Call `bounced!` in a `before_processing` callback to stop an inbound email, or `bounce_with` to also email the sender.'
links:
  - title: ActionMailbox::Base
    url: https://api.rubyonrails.org/classes/ActionMailbox/Base.html
  - title: Example mailbox
    url: https://guides.rubyonrails.org/action_mailbox_basics.html#example
---

## Bouncing mail
<!-- {: .-snippets} -->

### Stop processing
<!-- {: .-snippet} -->

```ruby
before_processing :require_sender

def require_sender
  bounced! unless User.exists?(
    email: mail.from
  )
end
```
<!-- {: data-highlight="bounced!"} -->

**Halts silently.** The email gets the `bounced` status with no reply to the sender. See [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html).

### Send a bounce
<!-- {: .-snippet} -->

```ruby
bounce_with UserRequiredMailer.missing(
  inbound_email
)
```
<!-- {: data-highlight="bounce_with"} -->

**Emails the sender later.** Rails enqueues the mail with `deliver_later`. See [bounce_with](https://api.rubyonrails.org/classes/ActionMailbox/Base.html#method-i-bounce_with).

### Bounce right away
<!-- {: .-snippet} -->

```ruby
bounce_now_with BounceMailer.rejected(
  inbound_email
)
```
<!-- {: data-highlight="bounce_now_with"} -->

**Delivers immediately.** Use `deliver_now` semantics when a queued bounce is too slow. See [bounce_now_with](https://api.rubyonrails.org/classes/ActionMailbox/Base.html#method-i-bounce_now_with).

### Bounce on an error
<!-- {: .-snippet} -->

```ruby
rescue_from(VerificationError) { bounced! }
```
<!-- {: data-highlight="rescue_from"} -->

**Handles exceptions at class level.** A rescued error bounces instead of marking the email `failed`. See [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html).
