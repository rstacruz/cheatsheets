---
title: How to read an inbound email in Rails
link_title: Read an inbound email
subtitle: Parse inbound messages in mailboxes
layout: snippet
parent: /actionmailbox
category: Rails
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "Rails 8.1.4.1."
description: 'Use `mail.subject` and `mail.decoded` inside a Rails mailbox to read the subject and plain-text body of an inbound email.'
links:
  - title: Processing email guide
    url: https://guides.rubyonrails.org/action_mailbox_basics.html#process-email
  - title: ActionMailbox::InboundEmail
    url: https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html
---

## Reading mail
<!-- {: .-snippets} -->

### Read the fields
<!-- {: .-snippet} -->

```ruby
mail.subject
mail.from
mail.date
mail.decoded
mail.text_part&.decoded
```
<!-- {: data-highlight="mail.decoded; mail.text_part&.decoded"} -->

**Reads headers and body.** `decoded` works for single-part mail; use `mail.text_part&.decoded` for multipart. See [InboundEmail#mail](https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html#method-i-mail).

### Read attachments
<!-- {: .-snippet} -->

```ruby
mail.attachments.each do |a|
  a.filename
  a.decoded
end
```
<!-- {: data-highlight="mail.attachments"} -->

**Iterates over attachments.** Each part exposes its filename and decoded bytes. See [the Mail gem](https://github.com/mikel/mail).

### Read raw MIME
<!-- {: .-snippet} -->

```ruby
inbound_email.source
```
<!-- {: data-highlight="inbound_email.source"} -->

**Returns the original message.** Use it when the parsed form loses a header you need. See [InboundEmail#source](https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html#method-i-source).
