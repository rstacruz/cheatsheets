---
title: Action Mailbox
subtitle: Inbound email for Rails
logo: { set: icon-park-outline, name: inbox }
category: Rails
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
last_verified_with: "Rails 8.1.4.1."
tier: t2
fragments:
  - "mailbox:install"
  - "db:migrate"
  - "generate mailbox"
  - "ForwardsMailbox"
  - "routing /^save@/"
  - "routing :all"
  - "def process"
  - "mail.subject"
  - "mail.decoded"
  - "mail.attachments"
  - "bounced!"
  - "bounce_with"
  - "before_processin"
  - "receive_inbound"
  - "assert_differenc"
  - ":postmark"
  - "file_fixture("
  - "30.days"
keywords: [Action Mailbox, Rails inbound email, InboundEmail, mailboxes, routing, ActionMailbox::TestCase]
intro: |
  Action Mailbox receives inbound email and routes it to Rails mailboxes for processing.
links:
  - title: Action Mailbox basics
    url: https://guides.rubyonrails.org/action_mailbox_basics.html
  - title: ActionMailbox::Base
    url: https://api.rubyonrails.org/classes/ActionMailbox/Base.html
  - title: ActionMailbox::TestHelper
    url: https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html
---

## Everyday actions
<!-- {: .-three-column} -->

### Install

```bash
bin/rails action_mailbox:install
bin/rails db:migrate
```

See: [Setup](https://guides.rubyonrails.org/action_mailbox_basics.html#setup)

### Generate a mailbox

```bash
bin/rails generate mailbox forwards
```
<!-- {: data-highlight="generate mailbox"} -->

See: [Create a mailbox](https://guides.rubyonrails.org/action_mailbox_basics.html#create-a-mailbox)

### Route an address

#### app/mailboxes/application_mailbox.rb

```ruby
class ApplicationMailbox < \
  ActionMailbox::Base
  routing(/^save@/i => :forwards)
end
```
<!-- {: data-highlight="routing(/^save@/i => :forwards)"} -->

See: [Configure routing](https://guides.rubyonrails.org/action_mailbox_basics.html#configure-routing)

### Process mail

```ruby
class ForwardsMailbox < \
  ApplicationMailbox
  def process
    body = mail.text_part&.decoded ||
      mail.decoded
    Note.create!(title: mail.subject,
                 body: body)
  end
end
```
<!-- {: data-highlight="def process"} -->

See: [Process email](https://guides.rubyonrails.org/action_mailbox_basics.html#process-email)

### Test a mailbox

```ruby
class NotesMailboxTest < \
  ActionMailbox::TestCase
  test "creates a note" do
    assert_difference "Note.count" do
      receive_inbound_email_from_mail(
        to: "save@example.com",
        body: "Hello"
      )
    end
  end
end
```
<!-- {: data-highlight="receive_inbound_email_from_mail"} -->

See: [Local development and testing](https://guides.rubyonrails.org/action_mailbox_basics.html#local-development-and-testing)

## Routing
<!-- {: .-three-column} -->

### Match a recipient

```ruby
routing(/^replies@/i => :replies)
```
<!-- {: data-highlight="routing(/^replies@/i => :replies)"} -->

Tests `to`, `cc`, and `bcc` recipients.

See: [Configure routing](https://guides.rubyonrails.org/action_mailbox_basics.html#configure-routing)

### Match an exact address

```ruby
routing("help@example.com" => :help)
```
<!-- {: data-highlight='"help@example.com"'} -->

See: [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html)

### Match with a callable

```ruby
routing(
  ->(e) { e.mail.to.size > 2 } => :many
)
```
<!-- {: data-highlight="->(e)"} -->

Procs receive `inbound_email`; other objects implement `match?(inbound_email)`.

See: [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html)

### Fall back to one mailbox

```ruby
routing :all => :backstop
```
<!-- {: data-highlight=":all"} -->

Unmatched email goes to `BackstopMailbox`.

See: [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html)

## Processing
<!-- {: .-three-column} -->

### Read email fields

```ruby
mail.subject
mail.from
mail.date
mail.decoded
```
<!-- {: data-highlight="mail.subject; mail.from; mail.date; mail.decoded"} -->

See: [InboundEmail#mail](https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html#method-i-mail)

### Read a multipart body

```ruby
mail.text_part&.decoded
mail.html_part&.decoded
```
<!-- {: data-highlight="mail.text_part&.decoded; mail.html_part&.decoded"} -->

`decoded` raises on multipart mail; pick a part.

See: [InboundEmail#mail](https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html#method-i-mail)

### Read attachments

```ruby
mail.attachments.each do |a|
  a.filename
  a.decoded
end
```
<!-- {: data-highlight="mail.attachments"} -->

See: [Mail::Message](https://github.com/mikel/mail)

### Read raw source

```ruby
inbound_email.source
```
<!-- {: data-highlight="inbound_email.source"} -->

The source is the full RFC 822 message.

See: [InboundEmail#source](https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html#method-i-source)

### Check the status

```ruby
inbound_email.processed?
```
<!-- {: data-highlight="inbound_email.processed?"} -->

See: [InboundEmail#processed?](https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html#method-i-processed-3F)

## Callbacks
<!-- {: .-three-column} -->

### Reject a sender

```ruby
before_processing :require_sender

def require_sender
  bounced! unless User.exists?(
    email: mail.from
  )
end
```
<!-- {: data-highlight="bounced!"} -->

See: [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html)

### Send a bounce

```ruby
bounce_with UserRequiredMailer.missing(
  inbound_email
)
```
<!-- {: data-highlight="bounce_with"} -->

Enqueues a bounce email and marks the message bounced.

See: [bounce_with](https://api.rubyonrails.org/classes/ActionMailbox/Base.html#method-i-bounce_with)

### Bounce immediately

```ruby
bounce_now_with BounceMailer.rejected(
  inbound_email
)
```
<!-- {: data-highlight="bounce_now_with"} -->

See: [bounce_now_with](https://api.rubyonrails.org/classes/ActionMailbox/Base.html#method-i-bounce_now_with)

### Run before and after

```ruby
before_processing :check_sender
after_processing :log_result
around_processing :with_timer
```
<!-- {: data-highlight="before_processing; after_processing; around_processing"} -->

See: [ActionMailbox::Callbacks](https://api.rubyonrails.org/classes/ActionMailbox/Callbacks.html)

### Rescue an error

```ruby
rescue_from(VerificationError) do
  bounced!
end
```
<!-- {: data-highlight="rescue_from"} -->

See: [ActionMailbox::Base](https://api.rubyonrails.org/classes/ActionMailbox/Base.html)

## Lifecycle

### Status values
<!-- {: .-full-width} -->

| Status       | Meaning                     |
| ------------ | --------------------------- |
| `pending`    | Waiting to be routed        |
| `processing` | Running a mailbox           |
| `delivered`  | Processed successfully      |
| `failed`     | Processing raised an error  |
| `bounced`    | Mailbox rejected the mail   |
<!-- {: .-headers} -->

See: [InboundEmail](https://api.rubyonrails.org/classes/ActionMailbox/InboundEmail.html)

### Incinerate processed mail

#### config/environments/production.rb

```ruby
config.action_mailbox.incinerate_after = 30.days
```
<!-- {: data-highlight="incinerate_after"} -->

Processed mail is deleted after 30 days by default.

See: [Incineration](https://guides.rubyonrails.org/action_mailbox_basics.html#incineration-of-inboundemails)

## Ingress
<!-- {: .-three-column} -->

### Relay

```ruby
config.action_mailbox.ingress = :relay
```
<!-- {: data-highlight=":relay"} -->

Use with Exim, Postfix, or Qmail.

See: [Exim](https://guides.rubyonrails.org/action_mailbox_basics.html#exim)

### Postmark

```ruby
config.action_mailbox.ingress = :postmark
```
<!-- {: data-highlight=":postmark"} -->

See: [Postmark](https://guides.rubyonrails.org/action_mailbox_basics.html#postmark)

### SendGrid

```ruby
config.action_mailbox.ingress = :sendgrid
```
<!-- {: data-highlight=":sendgrid"} -->

See: [SendGrid](https://guides.rubyonrails.org/action_mailbox_basics.html#sendgrid)

### Mailgun

```ruby
config.action_mailbox.ingress = :mailgun
```
<!-- {: data-highlight=":mailgun"} -->

See: [Mailgun](https://guides.rubyonrails.org/action_mailbox_basics.html#mailgun)

### Mandrill

```ruby
config.action_mailbox.ingress = :mandrill
```
<!-- {: data-highlight=":mandrill"} -->

See: [Mandrill](https://guides.rubyonrails.org/action_mailbox_basics.html#mandrill)

### Store credentials

```yaml
# bin/rails credentials:edit
action_mailbox:
  ingress_password: ...
```

#### Credentials

| Credential            | Ingresses                 |
| --------------------- | ------------------------- |
| `ingress_password`    | Relay, Postmark, SendGrid |
| `mailgun_signing_key` | Mailgun                   |
| `mandrill_api_key`    | Mandrill                  |
<!-- {: .-headers} -->

Env vars use `RAILS_INBOUND_EMAIL_PASSWORD`, `MAILGUN_INGRESS_SIGNING_KEY`, and `MANDRILL_INGRESS_API_KEY`.

See: [Postmark](https://guides.rubyonrails.org/action_mailbox_basics.html#postmark)

### Inspect locally

```bash
bin/rails server
```

Open `/rails/conductor/action_mailbox/inbound_emails` to create a test email.

See: [Local development and testing](https://guides.rubyonrails.org/action_mailbox_basics.html#local-development-and-testing)

## Testing
<!-- {: .-three-column} -->

### Simulate a message

```ruby
receive_inbound_email_from_mail(
  to: "save@example.com",
  subject: "Idea",
  body: "Hello"
)
```

Creates and routes the email in one call.

See: [TestHelper#receive_inbound_email_from_mail](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-receive_inbound_email_from_mail)

### Use an .eml fixture

```ruby
receive_inbound_email_from_fixture \
  "forward.eml"
```
<!-- {: data-highlight="receive_inbound_email_from_fixture"} -->

Fixtures live in `test/fixtures/files/`.

See: [TestHelper#receive_inbound_email_from_fixture](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-receive_inbound_email_from_fixture)

### Use raw MIME

```ruby
receive_inbound_email_from_source \
  file_fixture("email.eml").read
```
<!-- {: data-highlight="receive_inbound_email_from_source"} -->

See: [TestHelper#receive_inbound_email_from_source](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-receive_inbound_email_from_source)

### Build a multipart email

```ruby
create_inbound_email_from_mail do |mail|
  mail.subject "Welcome"
  mail.text_part do |part|
    part.body "Hi"
  end
end
```
<!-- {: data-highlight="create_inbound_email_from_mail"} -->

Creates the record without routing it.

See: [TestHelper#create_inbound_email_from_mail](https://api.rubyonrails.org/classes/ActionMailbox/TestHelper.html#method-i-create_inbound_email_from_mail)
