---
title: Laravel Rust
subtitle: Full-stack Rust application framework
logo: { src: /assets/logos/laravel-rust.svg, mono: true }
category: C-like
created_at: 2026-12-10
updated: 2026-12-10
last_verified_at: 2026-12-10
last_verified_with: "Laravel Rust 0.3.0, Laravel CLI 0.5.2."
tier: t2
fragments:
  - "laravel new"
  - "laravel dev"
  - "route:list"
  - "route.get("
  - "Params<u64>"
  - "Valid<"
  - "required"
  - "Post::votes.gt("
  - "create!(Post {"
  - "timestamps()"
  - "props! { post }"
  - "inertia::defer("
  - "task::try_join!"
  - ".dispatch()"
  - "queue:work"
  - "run.step("
  - "run.wait_for"
  - "auth.attempt("
  - "app.get(\"/\")"
  - "assert_ok()"
keywords: [Laravel Rust, Axum, Inertia, typed models, workflows]
intro: |
  [Laravel Rust](https://laravel.com/rust) is a full-stack framework built on Axum, with typed models, Inertia pages, queues, and workflows.
links:
  - title: Laravel Rust documentation
    url: https://laravel.com/rust/docs
  - title: Installation
    url: https://laravel.com/rust/docs/0.x/installation
  - title: Routing
    url: https://laravel.com/rust/docs/0.x/routing
---

## Get started
<!-- {: .-three-column} -->

### Install the CLI

```sh
curl -fsSL \
  https://laravel.com/install.sh \
  | sh
```

Requires Rust 1.99+, Node.js, and Git.

See: [Installation](https://laravel.com/rust/docs/0.x/installation#installing-the-laravel-cli)

### Create an app

```sh
laravel new example-app
cd example-app
```
<!-- {: data-highlight="laravel new"} -->

Choose Rust when prompted, or pass `--rust`.

See: [Creating an application](https://laravel.com/rust/docs/0.x/installation#creating-your-application)

### Run locally

```sh
laravel migrate
laravel dev
```
<!-- {: data-highlight="laravel dev"} -->

`dev` starts the server, queue worker, and Vite.

See: [Running the application](https://laravel.com/rust/docs/0.x/installation#running-the-application)

## Routing

### Define routes
#### src/routes/web.rs

```rust
use laravel::prelude::*;

pub fn routes(route: &mut Router) {
    route.get("/posts", posts::index);
    route.post("/posts", posts::store);
}
```
<!-- {: data-highlight="route.get("} -->

Route files live in `src/routes` and receive a `Router`.

See: [Basic routing](https://laravel.com/rust/docs/0.x/routing#basic-routing)

### Read parameters

#### src/routes/web.rs

```rust
route.get("/users/{user}", users::show);
```

#### src/http/handlers/users.rs

```rust
pub async fn show(Params(id): Params<u64>) -> String {
    format!("User {id}")
}
```
<!-- {: data-highlight="Params<u64>"} -->

An unparseable parameter returns `404`.

See: [Route parameters](https://laravel.com/rust/docs/0.x/routing#route-parameters)

### Redirect routes

```rust
route.redirect("/here", "/there");
route.permanent_redirect("/posts/{post}", "/articles/{post}");
```
<!-- {: data-highlight="route.redirect(; route.permanent_redirect("} -->

Inertia pages render directly with `route.inertia("/pricing", "Pricing")`.

See: [Redirect routes](https://laravel.com/rust/docs/0.x/routing#redirect-routes)

## Validation

### Validate input

#### Input — src/http/handlers/posts.rs

```rust
#[laravel::input(fills = Post)]
#[validate(anyone)]
pub struct StorePost {
    #[validate(required, max_length(255), unique(Post::title))]
    title: String,
    #[validate(required)]
    body: String,
}
```
<!-- {: data-highlight="#[validate("} -->

#### Handler — src/http/handlers/posts.rs

```rust
pub async fn store(Valid(form): Valid<StorePost>)
    -> laravel::Result<Redirect>
{
    let post = create!(Post { ..form }).await?;

    Ok(redirect!(show, post.id))
}
```
<!-- {: data-highlight="Valid<"} -->

`Valid<T>` runs only when every rule passes.

See: [Validation quickstart](https://laravel.com/rust/docs/0.x/validation#validation-quickstart)

### Common rules

```rust
#[validate(required, email, unique(User::email))]
email: String,
#[validate(required, min_value(1), max_value(100))]
quantity: u32,
#[validate(required, one_of("draft", "published"))]
status: String,
```

Every input must declare `anyone`, `authenticated`, or an authorize hook.

See: [Available rules](https://laravel.com/rust/docs/0.x/validation#rules)

### Partial updates

```rust
#[laravel::input]
#[validate(authenticated)]
pub struct EditProfile {
    pub name: Sometimes<String>,
    pub bio: Sometimes<Option<String>>,
}
```
<!-- {: data-highlight="Sometimes<"} -->

`Sometimes` distinguishes a missing field from a blank one.

See: [Fields a request may leave out](https://laravel.com/rust/docs/0.x/validation#fields-a-request-may-leave-out)

## Typed models

### Declare a model
#### src/models/post.rs

```rust
#[model]
pub struct Post {
    pub id: i64,
    pub user_id: i64,
    pub title: String,
    pub body: Option<String>,
    #[default]
    pub votes: i64,
    pub published_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
```
<!-- {: data-highlight="#[model]"} -->

Fields map to columns; `Option<T>` marks nullable columns.

See: [Declaring models](https://laravel.com/rust/docs/0.x/models#declaring-models)

### Query typed columns

```rust
let posts = Post::query()
    .filter(Post::votes.gt(100) & Post::published_at.is_not_null())
    .order_by(Post::published_at.desc())
    .get()
    .await?;
```
<!-- {: data-highlight="Post::votes.gt("} -->

A wrong column type fails to compile.

See: [Filtering with typed columns](https://laravel.com/rust/docs/0.x/models#filtering-with-typed-columns)

### Write a model

#### Create

```rust
let mut post = create!(Post {
    user_id: user.id,
    title: "Hello",
}).await?;
```
<!-- {: data-highlight="create!"} -->

#### Update

```rust
update!(post { title: "Updated" }).await?;
```
<!-- {: data-highlight="update!"} -->

Timestamps update automatically on writes.

See: [Creating models](https://laravel.com/rust/docs/0.x/models#creating-models)

## Migrations

### Generate and run

```sh
laravel make:migration create_posts_table
laravel migrate
```
<!-- {: data-highlight="make:migration; laravel migrate"} -->

Each file defines one `migrate` function.

See: [Generating migrations](https://laravel.com/rust/docs/0.x/migrations#generating-migrations)

### Define a table
#### database/migrations/2026_12_10_create_posts_table.rs

```rust
pub async fn migrate(
    tx: &mut Transaction<'_>,
) -> laravel::Result<()> {
    tx.schema().create("posts", |table| {
        table.id();
        table.foreign_id("user_id").constrained();
        table.string("title");
        table.timestamp("published_at").nullable();
        table.timestamps();
        table.index(["user_id", "title"]);
    }).await
}
```
<!-- {: data-highlight="tx.schema().create("} -->

The schema builder generates SQL for each supported database.

See: [Migration structure](https://laravel.com/rust/docs/0.x/migrations#migration-structure)

### Reset locally

```sh
laravel migrate:fresh --seed
```
<!-- {: data-highlight="migrate:fresh"} -->

Drops every table, then reruns all migrations.

See: [Rebuilding the database](https://laravel.com/rust/docs/0.x/migrations#rebuilding-the-database)

## Inertia pages

### How Inertia works
![The first visit boots the whole frontend from a full HTML root view; later visits fetch only JSON page data and replace the component in the same slot](/assets/illustrations/laravel-rust-inertia-pages.svg "One HTML document boots the app; later visits swap just the page component's data.")
<!-- {: .-figure } -->

Inertia renders a React, Vue, or Svelte page component from a Rust handler, so routes return page props instead of a separate JSON API.

- First visit: an HTML root view boots the frontend.
- Later visits: JSON page data swaps the component in place.

See: [Inertia](https://laravel.com/rust/docs/0.x/inertia#introduction)

### Render a page
#### src/http/handlers/posts.rs

```rust
pub async fn show(post: Post) -> Page {
    inertia::render("Posts/Show", props! { post })
}
```
<!-- {: data-highlight="inertia::render("} -->

`Posts/Show` maps to `resources/js/pages/Posts/Show.tsx`.

See: [Rendering pages](https://laravel.com/rust/docs/0.x/inertia#rendering-pages)

### Defer slow props
#### src/http/handlers/users.rs

```rust
inertia::render("Users/Show", props! {
    user,
    posts => inertia::defer(async move || {
        Post::query().get().await
    }),
})
```
<!-- {: data-highlight="inertia::defer("} -->

Inertia fetches deferred props after the page mounts.

See: [Deferred props](https://laravel.com/rust/docs/0.x/inertia#deferred-props)

### Flash a message
#### src/http/handlers/posts.rs

```rust
inertia::flash("toast", "User created!")?;
```
<!-- {: data-highlight="inertia::flash"} -->

Flashed values appear in `usePage().flash` on the next page.

See: [Flash data](https://laravel.com/rust/docs/0.x/inertia#flash-data)

## Concurrency

### Join operations

```rust
let (users, orders) = task::try_join!(
    db::table("users").count(),
    db::table("orders").count(),
)?;
```
<!-- {: data-highlight="task::try_join!"} -->

Pass futures without `.await`; the first error wins.

See: [Concurrent operations](https://laravel.com/rust/docs/0.x/tasks#concurrent-operations)

### Limit fan-out

```rust
let profiles = task::map(orgs, 5, async |org| {
    client::get("https://api.github.com/orgs/{org}")
        .url_parameters([("org", org)])
        .await?
        .json::<Value>()
}).await?;
```
<!-- {: data-highlight="task::map"} -->

Results keep the input order; errors cancel the rest.

See: [Limiting concurrency](https://laravel.com/rust/docs/0.x/tasks#limiting-concurrency)

### Run background work

```rust
task::background(async move {
    client::post("https://example.com/webhook")
        .ensure_successful()
        .await?;

    Ok(())
})?;
```
<!-- {: data-highlight="task::background"} -->

Background tasks are not retried and are lost on a crash.

See: [Background work](https://laravel.com/rust/docs/0.x/tasks#managed-background-work)

## Queues

### Define a job
#### src/jobs/process_podcast.rs

```rust
#[derive(Queueable)]
pub struct ProcessPodcast {
    pub podcast_id: i64,
}

#[job]
impl ProcessPodcast {
    async fn handle(self) -> laravel::Result<()> {
        // Process the podcast...

        Ok(())
    }
}
```
<!-- {: data-highlight="#[job]"} -->

Place jobs in `src/jobs`, one struct per file.

See: [Creating jobs](https://laravel.com/rust/docs/0.x/queues#creating-jobs)

### Dispatch a job
#### src/http/handlers/podcasts.rs

```rust
ProcessPodcast { podcast_id }
    .dispatch()
    .on_queue("podcasts")
    .delay(10.minutes())
    .await?;
```
<!-- {: data-highlight=".dispatch()"} -->

`dispatch` returns a `JobId` once the job is queued.

See: [Dispatching jobs](https://laravel.com/rust/docs/0.x/queues#dispatching-jobs)

### Run a worker

```sh
laravel queue:work --queue=high,default
```
<!-- {: data-highlight="queue:work"} -->

Workers poll connections for jobs and run `handle`.

See: [Running the worker](https://laravel.com/rust/docs/0.x/queues#running-the-worker)

## Workflows

### Define a workflow
#### src/workflows/onboard_user.rs

```rust
#[derive(Queueable)]
pub struct OnboardUser { pub user_id: i64 }

#[workflow]
impl OnboardUser {
    async fn handle(self, run: &Run) -> laravel::Result<()> {
        run.step("welcome", self.send_welcome()).await?;
        run.sleep(3.days()).await?;
        run.step("tips", self.send_tips()).await?;

        Ok(())
    }
}
```
<!-- {: data-highlight="run.step("} -->

Steps run once and persist their results across sleeps.

See: [Defining workflows](https://laravel.com/rust/docs/0.x/workflows#defining-workflows)

### Start a run
#### src/http/handlers/users.rs

```rust
OnboardUser { user_id: user.id }
    .start()
    .on_queue("workflows")
    .unique(format!("users.{}", user.id))
    .await?;
```
<!-- {: data-highlight=".start()"} -->

`unique` prevents duplicate runs; use a stable workflow name in production.

See: [Starting runs](https://laravel.com/rust/docs/0.x/workflows#starting-runs)

### Wait and resume

#### src/workflows/approve_expense.rs

```rust
let approved = run.wait_for::<bool>("expense.7").await?;
```
<!-- {: data-highlight="wait_for::<bool>"} -->

#### src/http/handlers/expenses.rs

```rust
workflow::resume("expense.7", true).await?;
```
<!-- {: data-highlight="workflow::resume"} -->

The run suspends until a value arrives.

See: [Waiting and resuming](https://laravel.com/rust/docs/0.x/workflows#waiting-and-resuming)

## Authentication

### Protect routes
#### src/routes/web.rs

```rust
route.middleware(Authenticate).group(|route| {
    route.get("/dashboard", dashboard::show);
});
```
<!-- {: data-highlight="Authenticate"} -->

Guests are redirected to the login page.

See: [Protecting routes](https://laravel.com/rust/docs/0.x/authentication#protecting-routes)

### Log in
#### src/http/handlers/auth.rs

```rust
auth.attempt(&form.email, &form.password)
    .remember(form.remember)
    .await?;
```
<!-- {: data-highlight="auth.attempt"} -->

A failed attempt returns a validation error.

See: [Attempting a login](https://laravel.com/rust/docs/0.x/authentication#attempting-a-login)

### Read the user
#### src/http/handlers/dashboard.rs

```rust
pub async fn show(user: Authenticated<User>) -> Page {
    inertia::render("Dashboard", props! { "name" => &user.name })
}
```
<!-- {: data-highlight="Authenticated<"} -->

`Authenticated<User>` requires a signed-in user. On routes open to guests, extract `Auth<User>` and call `auth.user().await?` for an `Option<User>`.

See: [Retrieving the logged-in user](https://laravel.com/rust/docs/0.x/authentication#retrieving-the-logged-in-user)

### Log out
#### src/http/handlers/auth.rs

```rust
auth.logout().await?;

Ok(Redirect::to("/"))
```
<!-- {: data-highlight="auth.logout"} -->

Logout invalidates remember-me cookies on other devices.

See: [Logging out](https://laravel.com/rust/docs/0.x/authentication#logging-out)

## Testing

### Send requests
#### tests/posts.rs

```rust
#[laravel::test]
async fn posts_are_listed(app: Application) {
    app.get("/posts").await.assert_ok().assert_see("Posts");
}
```
<!-- {: data-highlight="app.get("} -->

Requests run through the full middleware stack.

See: [Making requests](https://laravel.com/rust/docs/0.x/testing#making-requests)

### Assert JSON

```rust
app.get("/api/users")
    .await
    .assert_json(json!({
        "data": [{ "name": "Taylor" }],
    }));
```
<!-- {: data-highlight="assert_json"} -->

`assert_json` ignores extra keys and trailing array items.

See: [Testing JSON APIs](https://laravel.com/rust/docs/0.x/testing#testing-json-apis)

### Check the database

```rust
app.assert_database_has("posts", json!({
    "title": "Hello",
})).await;
```
<!-- {: data-highlight="assert_database_has"} -->

Each test rolls back its writes after finishing.

See: [Database assertions](https://laravel.com/rust/docs/0.x/testing#database-assertions)

### Run tests

```sh
cargo test
cargo test invitations
```
<!-- {: data-highlight="cargo test"} -->

`refresh_database` gives each test an isolated database copy.

See: [Running tests](https://laravel.com/rust/docs/0.x/testing#running-tests)

## Daily commands
<!-- {: .-three-column} -->

### Inspect routes

```sh
laravel route:list
```
<!-- {: data-highlight="route:list"} -->

Add `-v` for middleware or `--json` for scripts.

See: [Listing your routes](https://laravel.com/rust/docs/0.x/routing#listing-your-routes)

### Check migrations

```sh
laravel migrate:status
```
<!-- {: data-highlight="migrate:status"} -->

Shows each migration's batch and status.

See: [Checking migrations](https://laravel.com/rust/docs/0.x/migrations#checking-which-migrations-have-run)

### Review workflows

```sh
laravel workflow:list
laravel workflow:show <id>
```
<!-- {: data-highlight="workflow:show"} -->

Inspect a run's steps, output, and error.

See: [Workflow commands](https://laravel.com/rust/docs/0.x/workflows#commands)

## Also see

- [Laravel cheatsheet](./laravel) — PHP implementation of Laravel.
- [Laravel Go cheatsheet](./laravel-go) — Go implementation of Laravel.
