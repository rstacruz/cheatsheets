---
title: Laravel Go
subtitle: Full-stack Go application framework
logo: { src: /assets/logos/laravel-rust.svg, mono: true }
category: C-like
created_at: 2026-12-10
updated: 2026-12-10
last_verified_at: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
tier: t2
fragments:
  - "laravel new"
  - "laravel dev"
  - "laravel migrate"
  - "route.Get("
  - "route.Post("
  - "r.Validate["
  - "web.Fail(err)"
  - "model.Create("
  - "model.Query["
  - "inertia.Render("
  - "queue.Dispatch("
  - "run.Step("
  - "run.WaitFor("
  - "auth.Attempt("
  - "tests.New(t)"
  - "go test ./..."
  - "queue:work"
keywords: [Laravel Go, Go web framework, Inertia, queues, workflows]
intro: |
  [Laravel Go](https://laravel.com/go) is a full-stack Go framework built on `net/http`, with routing, validation, models, Inertia, queues, and workflows.
links:
  - title: Laravel Go documentation
    url: https://laravel.com/go/docs
  - title: Installation
    url: https://laravel.com/go/docs/installation
  - title: Routing
    url: https://laravel.com/go/docs/routing
---

## Essentials

### Install the CLI

```sh
curl -fsSL https://laravel.com/install.sh | sh
laravel --version
```

The CLI lands in `~/.laravel/bin`; open a new shell. Requires Go 1.27+, Node.js, and Git.

See: [Installation](https://laravel.com/go/docs/installation)

### Create and run an app

```sh
laravel new example-app --go
cd example-app
laravel migrate
laravel dev
```
<!-- {: data-highlight="laravel new"} -->

`laravel dev` starts the app, queue worker, and Vite Plus; the app listens on `http://127.0.0.1:8000`.

See: [Creating an application](https://laravel.com/go/docs/installation#creating-your-application)

### Define a route

#### routes/web.go

```go
route.Get("/greeting", func(r *web.Request) *web.Response {
    return web.Text("Hello World")
})
```
<!-- {: data-highlight="route.Get("} -->

Browser routes live in `routes/web.go`; API routes live in `routes/api.go` under `/api`.

See: [Basic routing](https://laravel.com/go/docs/routing#basic-routing)

### Validate a form

```go
form, err := r.Validate[StorePost]()
if err != nil {
    return web.Fail(err)
}
```
<!-- {: data-highlight="web.Fail("} -->

Define a `Rules()` method on the form struct; failures redirect back with errors.

See: [Validation quickstart](https://laravel.com/go/docs/validation#validation-quickstart)

### Render an Inertia page

```go
return inertia.Render("Posts/Index",
    inertia.Props{"posts": posts})
```
<!-- {: data-highlight="inertia.Render("} -->

Components live in `resources/js/pages`; route handlers pass props to them.

See: [Rendering pages](https://laravel.com/go/docs/inertia#rendering-pages)

### Run tests

```sh
go test ./...
go test ./tests/feature -run Posts
```
<!-- {: data-highlight="go test ./..."} -->

`tests.New(t)` builds an isolated app with a database rolled back after each test.

See: [Running tests](https://laravel.com/go/docs/testing#running-tests)

## Routing

### HTTP methods

```go
route.Get("/posts", posts.Index)
route.Post("/posts", posts.Store)
route.Put("/posts/{post}", posts.Update)
route.Delete("/posts/{post}", posts.Destroy)
```
<!-- {: data-highlight="route.Get; route.Post; route.Put; route.Delete"} -->

`Get` also answers `HEAD`; use `Match` or `Any` for several methods.

See: [Available router methods](https://laravel.com/go/docs/routing#available-router-methods)

### Route parameters

```go
route.Get("/users/{user}", users.Show).
    Where("user", routing.Number)
```
<!-- {: data-highlight="Where("} -->

Read segments with `r.PathValue` or `r.PathInt`; constraints reject bad values with a `404`.

See: [Route parameters](https://laravel.com/go/docs/routing#route-parameters)

### Models from routes

```go
post, err := model.FromRoute[models.Post](r, "post")
if err != nil {
    return web.Fail(err)
}
```
<!-- {: data-highlight="model.FromRoute["} -->

A missing row or bad key returns a `404`; `/blog/{post:slug}` binds by another column.

See: [Models in route parameters](https://laravel.com/go/docs/routing#models-in-route-parameters)

### Named routes

#### Define

```go
route.Get("/posts/{post}", posts.Show).Name("posts.show")
```
<!-- {: data-highlight="Name("} -->

#### Generate

```go
link, err := urls.Route(r,
    "posts.show", "post", post.ID)
```
<!-- {: data-highlight="urls.Route("} -->

Links use names, so paths can change without touching callers.

See: [Named routes](https://laravel.com/go/docs/routing#named-routes)

### Route groups

```go
admin := route.Prefix("/admin").
    Middleware(auth.Authenticate{})
admin.Get("/users", adminusers.Index)
```
<!-- {: data-highlight="Prefix("} -->

Groups share prefixes, middleware, and name prefixes; `Group` wraps routes in a function.

See: [Route groups](https://laravel.com/go/docs/routing#route-groups)

### Resource routes

```go
route.Resource("photos", routing.Resource{
    Index: photos.Index,
    Show:  photos.Show,
})
```
<!-- {: data-highlight="route.Resource("} -->

Set the CRUD handlers you need; each gets a path and a `photos.*` route name.

See: [Resource routes](https://laravel.com/go/docs/routing#resource-routes)

## Validation

### Define a form
#### handlers/posts/posts.go

```go
type StorePost struct {
    Title string `json:"title"`
    Body  string `json:"body"`
}

func (f *StorePost) Rules() validation.Rules {
    return validation.For(f,
        rule.Field(&f.Title, rule.Required, rule.Max(255)),
        rule.Field(&f.Body, rule.Required),
    )
}
```
<!-- {: data-highlight="validation.For("} -->

Fields bind by `json` tag; Go types are checked before the rules run.

See: [Defining the input](https://laravel.com/go/docs/validation#defining-the-input)

### Validate the request
#### handlers/posts/posts.go

```go
form, err := r.Validate[StorePost]()
if err != nil {
    return web.Fail(err)
}
post := models.Post{Title: form.Title, Body: form.Body}
```
<!-- {: data-highlight="r.Validate["} -->

Copy only allowed fields into the model, so a client cannot set hidden columns.

See: [Handling the request](https://laravel.com/go/docs/validation#handling-the-request)

### Optional fields
#### handlers/profile/profile.go

```go
type EditProfile struct {
    Name validation.Sometimes[string] `json:"name"`
    Bio  validation.Sometimes[*string] `json:"bio"`
}
```
<!-- {: data-highlight="validation.Sometimes["} -->

Missing fields are skipped; a pointer can hold `null` to clear a value.

See: [Fields a request may leave out](https://laravel.com/go/docs/validation#fields-a-request-may-leave-out)

## Models

### Declare a model
#### models/post.go

```go
type Post struct {
    ID          int64      `json:"id"`
    Title       string     `json:"title"`
    Published   bool       `json:"published" db:",default"`
    PublishedAt *time.Time `json:"published_at"`
    CreatedAt   time.Time  `json:"created_at"`
    UpdatedAt   time.Time  `json:"updated_at"`
}
```

Tables and columns follow naming conventions; use `TableName()` or `db` tags to override.

See: [Declaring models](https://laravel.com/go/docs/models#declaring-models)

### Query models
#### handlers/posts/posts.go

```go
posts, err := model.Query[models.Post]().
    WhereNotNull("published_at").
    Latest("published_at").
    Limit(10).
    Get(r)
```
<!-- {: data-highlight="model.Query["} -->

`Get` returns a slice; `First` returns a not-found error handled by `web.Fail`.

See: [Retrieving models](https://laravel.com/go/docs/models#retrieving-models)

### Create and update

#### Create — handlers/posts/posts.go

```go
post := models.Post{Title: "Hello"}
if err := model.Create(r, &post); err != nil {
    return web.Fail(err)
}
```
<!-- {: data-highlight="model.Create("} -->

#### Update — handlers/posts/posts.go

```go
err := model.Update(r, &post,
    db.Values{"title": "Updated"})
```
<!-- {: data-highlight="model.Update("} -->

`Create` fills keys and timestamps; `Update` writes listed columns plus `updated_at`.

See: [Creating models](https://laravel.com/go/docs/models#creating-models), [Updating models](https://laravel.com/go/docs/models#updating-models)

## Migrations

### Generate a migration

```sh
laravel make:migration create_posts_table
laravel migrate
```
<!-- {: data-highlight="make:migration"} -->

The generator registers the migration in `database/migrations/migrations.go`.

See: [Generating migrations](https://laravel.com/go/docs/migrations#generating-migrations)

### Define a schema

#### database/migrations/..._create_posts_table.go

```go
func createPostsTable(ctx context.Context) error {
    return schema.Create(ctx, "posts", func(table *schema.Blueprint) {
        table.ID()
        table.String("title")
        table.Timestamp("published_at").Nullable()
        table.Timestamps()
    })
}
```
<!-- {: data-highlight="schema.Create("} -->

Use `laravel migrate:fresh --seed` to rebuild a local database from scratch.

See: [Migration structure](https://laravel.com/go/docs/migrations#migration-structure)

## Inertia

### How Inertia works
![First visit boots the HTML root view; later visits send JSON props that swap the page component in place](/assets/illustrations/laravel-go-inertia-pages.svg "Inertia keeps the root view mounted while page components change.")
<!-- {: .-figure } -->

Inertia renders a React, Vue, or Svelte component from a Go handler, so routes return page props instead of a separate JSON API.

- First visit: HTML root view boots the frontend.
- Later visits: JSON props swap the component in place.

See: [Inertia](https://laravel.com/go/docs/inertia#introduction)

### Render with props
#### handlers/users/users.go

```go
return inertia.Render("Users/Show", inertia.Props{
    "user":             user,
    "auth.permissions": []string{"users.edit"},
})
```
<!-- {: data-highlight="inertia.Props{"} -->

Dotted keys build nested props; a prop's name is the name your component reads.

See: [Props](https://laravel.com/go/docs/inertia#props)

### Typed pages

#### Page struct — handlers/users/users.go

```go
type ShowUserPage struct {
    User  models.User   `json:"user"`
    Posts *inertia.Prop `json:"posts"`
}

func (ShowUserPage) Component() string { return "Users/Show" }
```
<!-- {: data-highlight="Component() string"} -->

#### Handler — handlers/users/users.go

```go
return inertia.RenderPage(ShowUserPage{
    User:  user,
    Posts: inertia.Defer(posts.Get),
})
```
<!-- {: data-highlight="inertia.RenderPage("} -->

A `Page` struct type-checks props; `inertia.Defer` loads slow props after first paint.

See: [Rendering pages](https://laravel.com/go/docs/inertia#rendering-pages)

### Forms
#### resources/js/pages/Posts/Form.tsx

```tsx
const { data, setData, post, errors } = useForm({
    title: "",
    body: "",
});

post("/posts");
```
<!-- {: data-highlight="useForm("} -->

Validation errors arrive in `errors` after `web.Fail` redirects the submission back.

See: [Forms](https://laravel.com/go/docs/inertia#forms)

### Shared props
#### bootstrap/app.go

```go
func share(r *web.Request) (inertia.Props, error) {
    return inertia.Props{
        "auth.user": models.CurrentUser(r),
    }, nil
}
```
<!-- {: data-highlight="auth.user"} -->

Return shared props from `inertia.Middleware`; a page prop with the same name wins.

See: [Shared data](https://laravel.com/go/docs/inertia#shared-data)

## Tasks and queues

### Run work concurrently
#### handlers/dashboard/dashboard.go

```go
users, orders, err := task.Both(r,
    func(ctx context.Context) (int, error) {
        return db.Table("users").Count(ctx)
    },
    func(ctx context.Context) (int, error) {
        return db.Table("orders").Count(ctx)
    },
)
```
<!-- {: data-highlight="task.Both("} -->

Each function gets a request-bound context; `task.Run` and `task.First` cover other shapes.

See: [Running work concurrently](https://laravel.com/go/docs/tasks#running-work-concurrently)

### Background work
#### handlers/orders/orders.go

```go
r.Background(func(ctx context.Context) error {
    _, err := httpclient.JSON(map[string]int{"id": id}).
        EnsureSuccessful().
        Post(ctx, "https://example.com/webhook")
    return err
})
```
<!-- {: data-highlight="r.Background("} -->

Work survives the response, but nothing retries it; dispatch a job for work that must succeed.

See: [Background work](https://laravel.com/go/docs/tasks#background-work)

### Create a job
#### jobs/process_podcast.go

```go
type ProcessPodcast struct {
    PodcastID int64
}

func (j ProcessPodcast) Handle(ctx context.Context) error {
    podcast, err := model.Find[models.Podcast](ctx, j.PodcastID)
    if err != nil {
        return err
    }
    return store.ProcessPodcast(ctx, podcast)
}
```
<!-- {: data-highlight="Handle("} -->

`laravel make:job` adds the job to `jobs.All`; keep its fields to plain data.

See: [Creating jobs](https://laravel.com/go/docs/queues#creating-jobs)

### Dispatch a job
#### handlers/podcasts/podcasts.go

```go
_, err := queue.Dispatch(r,
    jobs.ProcessPodcast{PodcastID: podcast.ID})
```
<!-- {: data-highlight="queue.Dispatch("} -->

Chain `OnQueue` and `Delay` before `Dispatch` to choose where and when it runs.

See: [Dispatching jobs](https://laravel.com/go/docs/queues#dispatching-jobs)

### Retry a job
#### jobs/process_podcast.go

```go
func (ProcessPodcast) JobOptions() queue.Options {
    return queue.Options{
        Tries:   3,
        Backoff: []time.Duration{10 * time.Second},
    }
}
```
<!-- {: data-highlight="JobOptions("} -->

A failed attempt retries after the backoff; `Timeout` caps one attempt.

See: [Retries and timeouts](https://laravel.com/go/docs/queues#job-options)

### Run the worker

```sh
laravel queue:work --queue=high,default
```
<!-- {: data-highlight="queue:work"} -->

Workers process queued jobs continuously; `laravel dev` starts one for you.

See: [Running the worker](https://laravel.com/go/docs/queues#running-the-worker)

## Workflows

### Define a workflow
#### workflows/checkout.go

```go
type Checkout struct {
    OrderID int64 `json:"order_id"`
}

func (c Checkout) Handle(run *workflow.Run) error {
    receipt, err := run.Step("charge card", c.chargeCard)
    if err != nil {
        return err
    }
    return run.Do("send receipt", c.sendReceipt(receipt))
}
```
<!-- {: data-highlight="run.Step("} -->

Steps are saved by name and skipped on later advances; `Handle` must be deterministic.

See: [Defining workflows](https://laravel.com/go/docs/workflows#defining-workflows)

### Start a run
#### handlers/registration/registration.go

```go
id, err := workflow.Start(r,
    workflows.OnboardUser{UserID: user.ID})
```
<!-- {: data-highlight="workflow.Start("} -->

Register the workflow in `workflows.All`; sleeps need a queue connection that can delay jobs.

See: [Starting runs](https://laravel.com/go/docs/workflows#starting-runs)

### Sleep and wait
#### workflows/approve_expense.go

```go
if err := run.Sleep(24 * time.Hour); err != nil {
    return err
}
token := workflow.Token[Decision]("expenses.42.decision")
decision, err := run.WaitFor(token)
```
<!-- {: data-highlight="run.Sleep; run.WaitFor"} -->

Sleeps pause a run; waits resume when another part of the app supplies the token.

See: [Sleeping](https://laravel.com/go/docs/workflows#sleeping), [Waiting and resuming](https://laravel.com/go/docs/workflows#waiting-and-resuming)

### Resume a run
#### handlers/expenses/expenses.go

```go
resumed, err := workflow.Resume(r,
    token, workflows.Approved)
if err != nil {
    return web.Fail(err)
}
if resumed == workflow.ResumeNotFound {
    return web.Redirect("/expenses")
}
```
<!-- {: data-highlight="workflow.Resume("} -->

`Resume` returns `ResumeDelivered` when an unfinished run takes the value; an unclaimed token returns `ResumeNotFound`.

See: [Waiting and resuming](https://laravel.com/go/docs/workflows#waiting-and-resuming)

### Inspect runs

```sh
laravel workflow:list
laravel workflow:show ID
laravel workflow:retry ID
```

Commands list, show, retry, cancel, and prune runs; `workflow.Find` returns the same data in Go.

See: [Inspecting and cancelling runs](https://laravel.com/go/docs/workflows#inspecting-and-cancelling-runs)

## Authentication

### Log in
#### handlers/sessions/sessions.go

```go
if err := auth.Attempt(r,
    form.Email, form.Password, form.Remember); err != nil {
    return web.Fail(err)
}
return auth.RedirectIntendedRoute("dashboard")
```
<!-- {: data-highlight="auth.Attempt("} -->

Bad credentials fail on the email field; `RedirectIntendedRoute` honors the page the guest wanted.

See: [Attempting a login](https://laravel.com/go/docs/authentication#attempting-a-login)

### Protect routes
#### routes/web.go

```go
route.Middleware(auth.Authenticate{}).
    Group(func(route *routing.Router) {
        route.Get("/dashboard", dashboard.Show)
    })
```
<!-- {: data-highlight="auth.Authenticate{}"} -->

Guests go to the `login` route; JSON requests get a `401`.

See: [Protecting routes](https://laravel.com/go/docs/authentication#protecting-routes)

### Read the user
#### handlers/dashboard/dashboard.go

```go
user := models.CurrentUser(r)
if user == nil {
    return web.Redirect("/login")
}
```
<!-- {: data-highlight="CurrentUser("} -->

`CurrentUser` wraps `auth.User`; it returns `nil` for guests on public pages.

See: [Retrieving the logged-in user](https://laravel.com/go/docs/authentication#retrieving-the-logged-in-user)

### Log out
#### handlers/sessions/sessions.go

```go
func Destroy(r *web.Request) *web.Response {
    if err := auth.Logout(r); err != nil {
        return web.Fail(err)
    }
    inertia.ClearHistory(r)

    return web.Redirect("/")
}
```
<!-- {: data-highlight="auth.Logout("} -->

Logout clears the session; `inertia.ClearHistory` clears page history when `EncryptHistory` is on.

See: [Logging out](https://laravel.com/go/docs/authentication#logging-out)

## Testing

### Write a test
#### tests/feature/posts_test.go

```go
func TestPostsAreListed(t *testing.T) {
    client := tests.New(t)
    client.Get("/posts?page=2").
        AssertOK().
        AssertSee("Posts")
}
```
<!-- {: data-highlight="tests.New(t)"} -->

`RefreshDatabase` gives each test its own database and rolls back its writes.

See: [Writing tests](https://laravel.com/go/docs/testing#writing-tests)

### Send input
#### tests/feature/posts_test.go

```go
client.Post("/posts", url.Values{
    "title": {"Hello"},
}).AssertRedirect("/posts")
```
<!-- {: data-highlight="url.Values{"} -->

Use `PostJSON` for API bodies; the client sends same-origin CSRF headers.

See: [Sending input](https://laravel.com/go/docs/testing#sending-input)

### Assert responses
#### tests/feature/posts_test.go

```go
client.Get("/posts/1").
    AssertOK().
    AssertSee("Hello")

client.Get("/missing").AssertNotFound()
```

Assertions chain; `AssertInertia` and `AssertProp` check page components.

See: [Available assertions](https://laravel.com/go/docs/testing#available-assertions)

### Check the database
#### tests/feature/posts_test.go

```go
client.AssertDatabaseHas("posts",
    db.Values{"title": "Hello"})
```
<!-- {: data-highlight="AssertDatabaseHas("} -->

Factories create rows inside the test transaction, with no cleanup needed.

See: [Database assertions](https://laravel.com/go/docs/testing#database-assertions)

### Fake queues
#### tests/feature/podcasts_test.go

```go
queued := queuetest.New(client)
client.Post("/podcasts", url.Values{"title": {"Episode 1"}})
queued.AssertPushed[jobs.ProcessPodcast]()
```
<!-- {: data-highlight="queuetest.New("} -->

Faked jobs are recorded rather than run; assert their type, count, or fields.

See: [Faking the queue](https://laravel.com/go/docs/queues#faking-the-queue)

## Also see

- [Laravel cheatsheet](./laravel) — the PHP framework with the same concepts.
- [Go cheatsheet](./go) — Go language basics and standard library.
