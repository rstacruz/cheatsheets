---
title: How to test an inbound email in Rails
link_title: Test an inbound email
subtitle: Simulate email in ActionMailbox::TestCase
layout: snippet
parent: /actionmailbox
category: Rails
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "Rails 8.1.4.1."
description: 'Call `receive_inbound_email_from_mail` in an `ActionMailbox::TestCase` to route a simulated inbound email through your mailboxes.'
links:
  - title: Testing guide
    url: https://guides.rubyonrails.org/action_mailbox_basics.html#local-development-and-testing
  - title: ActionMailbox::TestHelper
    url: https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html
---

## Testing mail
<!-- {: .-snippets} -->

### Simulate a message
<!-- {: .-snippet} -->

```ruby
receive_inbound_email_from_mail(
  to: "save@example.com",
  subject: "Idea",
  body: "Hello"
)
```
<!-- {: data-highlight="receive_inbound_email_from_mail"} -->

**Creates and routes the mail.** Use it inside an `ActionMailbox::TestCase` test. See [TestHelper#receive_inbound_email_from_mail](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-receive_inbound_email_from_mail).

### Use an .eml fixture
<!-- {: .-snippet} -->

```ruby
receive_inbound_email_from_fixture \
  "forward.eml"
```
<!-- {: data-highlight="receive_inbound_email_from_fixture"} -->

**Loads a saved message.** `.eml` fixtures live in `test/fixtures/files/`. See [TestHelper#receive_inbound_email_from_fixture](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-receive_inbound_email_from_fixture).

### Use raw MIME
<!-- {: .-snippet} -->

```ruby
receive_inbound_email_from_source \
  file_fixture("email.eml").read
```
<!-- {: data-highlight="receive_inbound_email_from_source"} -->

**Routes raw RFC 822 text.** Useful when headers or attachments matter. See [TestHelper#receive_inbound_email_from_source](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-receive_inbound_email_from_source).

### Build a multipart message
<!-- {: .-snippet} -->

```ruby
create_inbound_email_from_mail do |mail|
  mail.subject "Welcome"
  mail.text_part { |p| p.body "Hi" }
  mail.html_part { |p| p.body "<b>Hi</b>" }
end
```
<!-- {: data-highlight="create_inbound_email_from_mail"} -->

**Creates without routing.** Call `receive_inbound_email_from_mail` when the mailbox should process it. See [TestHelper#create_inbound_email_from_mail](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-create_inbound_email_from_mail).
