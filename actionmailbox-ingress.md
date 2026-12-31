---
title: How to configure an inbound email ingress in Rails
link_title: Configure an email ingress
subtitle: Receive email from providers
layout: snippet
parent: /actionmailbox
category: Rails
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "Rails 8.1.4.1."
description: 'Set `config.action_mailbox.ingress = :postmark` and add provider credentials to receive inbound email in a Rails app.'
links:
  - title: Ingress configuration guide
    url: https://guides.rubyonrails.org/action_mailbox_basics.html#ingress-configuration
  - title: Configuring Action Mailbox
    url: https://guides.rubyonrails.org/action_mailbox_basics.html#postmark
---

## Ingress
<!-- {: .-snippets} -->

### Postmark
<!-- {: .-snippet} -->

```ruby
config.action_mailbox.ingress = :postmark
```
<!-- {: data-highlight=":postmark"} -->

**Accepts Postmark webhooks.** Point the webhook at `/rails/action_mailbox/postmark/inbound_emails` and include raw email content in the payload. See [Postmark](https://guides.rubyonrails.org/action_mailbox_basics.html#postmark).

### SendGrid
<!-- {: .-snippet} -->

```ruby
config.action_mailbox.ingress = :sendgrid
```
<!-- {: data-highlight=":sendgrid"} -->

**Accepts Inbound Parse.** Enable "Post the raw, full MIME message" in SendGrid. See [SendGrid](https://guides.rubyonrails.org/action_mailbox_basics.html#sendgrid).

### Mailgun
<!-- {: .-snippet} -->

```ruby
config.action_mailbox.ingress = :mailgun
```
<!-- {: data-highlight=":mailgun"} -->

**Accepts Mailgun routes.** Forward mail to `/rails/action_mailbox/mailgun/inbound_emails/mime`. See [Mailgun](https://guides.rubyonrails.org/action_mailbox_basics.html#mailgun).

### Relay
<!-- {: .-snippet} -->

```ruby
config.action_mailbox.ingress = :relay
```
<!-- {: data-highlight=":relay"} -->

**Accepts Exim, Postfix, or Qmail.** Pipe messages to the matching `action_mailbox:ingress:*` task. See [Exim](https://guides.rubyonrails.org/action_mailbox_basics.html#exim).
