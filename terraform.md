---
title: Terraform
seo_title: Terraform cheatsheet — state, modules, plan
subtitle: Infrastructure as code tool
logo: { src: /assets/logos/terraform.svg }
category: Devops
tier: t2
fragments:
  - "terraform init"
  - "terraform plan"
  - "terraform apply"
  - "terraform fmt"
  - "terraform import"
  - "-auto-approve"
  - "resource"
  - "variable"
  - "for_each"
  - "module"
  - "locals"
  - "data"
  - "count"
  - "depends_on"
created_at: 2026-10-03
updated: 2026-11-28
last_verified_at: 2026-11-28
last_verified_with: "Terraform 1.17.2."
description: |
  Terraform commands and configuration cover providers, resources, variables, state, modules and workflows from init through apply.
intro: |
  [Terraform](https://developer.hashicorp.com/terraform) is an infrastructure-as-code tool for building, changing, and versioning infrastructure safely and efficiently. This reference covers the CLI, configuration, state, and modules.
links:
  - title: Terraform documentation
    url: https://developer.hashicorp.com/terraform/docs
  - title: Terraform Registry
    url: https://registry.terraform.io/
---

## Getting started

### Install

```bash
brew tap hashicorp/tap
brew install hashicorp/tap/terraform

terraform -version
terraform -help
terraform plan -help
```
<!-- {: data-highlight="brew install hashicorp/tap/terraform"} -->

See: [Install Terraform](https://developer.hashicorp.com/terraform/install)

### Core workflow

<!-- {: .-prime} -->

```bash
terraform init                 # Initialize providers and backend
terraform fmt -recursive       # Format configuration
terraform validate             # Check syntax and consistency
terraform plan                 # Preview changes
terraform apply                # Preview, approve, and apply
terraform destroy              # Destroy managed infrastructure
```

Run commands from the root module directory.

See: [Core workflow](https://developer.hashicorp.com/terraform/intro/core-workflow)

### Saved plans

```bash
terraform plan -out=tfplan
terraform show tfplan
terraform apply tfplan

terraform show -json tfplan > tfplan.json
```
<!-- {: data-highlight="-out=tfplan"} -->

Saved plans can contain sensitive configuration and values. JSON output exposes sensitive values in plain text, so protect generated JSON files.

See: [Create a plan](https://developer.hashicorp.com/terraform/cli/commands/plan)

### Useful options

```bash
terraform -chdir=environments/prod plan
terraform plan -var-file=prod.tfvars
terraform plan -out=tfplan -detailed-exitcode
terraform apply -auto-approve
terraform plan -refresh-only
terraform apply -refresh-only
terraform plan -minimal-refresh
```
<!-- {: data-highlight="-detailed-exitcode; -minimal-refresh"} -->

`-detailed-exitcode` returns 0 for no changes, 1 for errors, and 2 for changes. `-minimal-refresh` refreshes only resources with planned changes.

See: [Terraform CLI](https://developer.hashicorp.com/terraform/cli/commands)

## Configuration

### Terraform and providers

#### Provider requirements

```hcl
terraform {
  required_version = ">= 1.17.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}
```
<!-- {: data-highlight="required_providers"} -->

#### Lock providers

```bash
terraform providers lock \
  -platform=linux_amd64 \
  -platform=darwin_arm64
```
<!-- {: data-highlight="terraform providers lock"} -->

Commit `.terraform.lock.hcl`; do not commit `.terraform/`. Lock entries are per-platform, so lock each platform your CI runs.

See: [Provider requirements](https://developer.hashicorp.com/terraform/language/providers/requirements), [providers lock](https://developer.hashicorp.com/terraform/cli/commands/providers/lock)

### Resources

```hcl
resource "aws_instance" "web" {
  ami           = var.ami_id
  instance_type = "t3.micro"

  tags = {
    Name = "web-${terraform.workspace}"
  }
}

# Reference: aws_instance.web.id
```
<!-- {: data-highlight='resource "aws_instance" "web"'} -->

References create implicit dependencies.

See: [Resource blocks](https://developer.hashicorp.com/terraform/language/block/resource)

### Data sources

```hcl
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd-gp3/ubuntu-*-amd64-server-*"]
  }
}

# Reference: data.aws_ami.ubuntu.id
```
<!-- {: data-highlight='data "aws_ami" "ubuntu"'} -->

Data sources read information without managing its lifecycle.

See: [Data sources](https://developer.hashicorp.com/terraform/language/data-sources)

### Input variables

```hcl
variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "dev"

  validation {
    condition = contains(
      ["dev", "staging", "prod"],
      var.environment
    )
    error_message = "Use dev, staging, or prod."
  }
}

variable "api_token" {
  type      = string
  sensitive = true
  nullable  = false
}
```
<!-- {: data-highlight='variable "environment"; variable "api_token"'} -->

See: [Input variables](https://developer.hashicorp.com/terraform/language/values/variables)

### Set input values

#### CLI and environment

```bash
terraform apply -var='environment=prod'
terraform apply -var-file='prod.tfvars'
export TF_VAR_environment=prod
```
<!-- {: data-highlight="-var; -var-file; TF_VAR_environment"} -->

#### tfvars file

```hcl
# terraform.tfvars
environment = "prod"
```
<!-- {: data-highlight='environment = "prod"'} -->

Precedence, lowest to highest: variable defaults, `TF_VAR_` variables, `terraform.tfvars(.json)`, `*.auto.tfvars(.json)`, then `-var-file` and `-var`.

See: [Assign variable values](https://developer.hashicorp.com/terraform/language/values/variables#assign-values-to-variables)

### Local values and outputs

#### Configuration

```hcl
locals {
  name = "${var.project}-${var.environment}"
  tags = {
    Project     = var.project
    Environment = var.environment
  }
}

output "instance_ip" {
  description = "Public IP address"
  value       = aws_instance.web.public_ip
}

output "token" {
  value     = var.api_token
  sensitive = true
}
```
<!-- {: data-highlight='locals; output "instance_ip"; output "token"'} -->

#### CLI

```bash
terraform output
terraform output -raw instance_ip
terraform output -json
```
<!-- {: data-highlight="-raw; -json"} -->

Naming a sensitive output, or using `-raw` or `-json`, exposes its value in plain text.

See: [Local values](https://developer.hashicorp.com/terraform/language/values/locals), [Output values](https://developer.hashicorp.com/terraform/language/values/outputs)

### Ephemeral values

```hcl
variable "db_password" {
  type      = string
  sensitive = true
  ephemeral = true
}

resource "aws_db_instance" "main" {
  # ...
  password_wo         = var.db_password
  password_wo_version = 1
}
```
<!-- {: data-highlight="ephemeral = true"} -->

Ephemeral values are omitted from plan and state files; write-only arguments accept them.

See: [Manage sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data)

## Expressions

### Value types

```hcl
"hello"                    # string
true                       # bool
42                         # number
["a", "b"]                 # tuple/list
{ name = "web", port = 80 } # object/map
null                       # absence of a value
```

See: [Types and values](https://developer.hashicorp.com/terraform/language/expressions/types)

### String templates

```hcl
name = "web-${var.environment}"

script = <<-EOT
  #!/bin/bash
  echo "${local.name}"
EOT

message = "Enabled: %{if var.enabled}yes%{else}no%{endif}"
```
<!-- {: data-highlight="${var.environment}; <<-EOT; %{if"} -->

See: [Strings and templates](https://developer.hashicorp.com/terraform/language/expressions/strings)

### Conditionals

```hcl
instance_type = var.environment == "prod" ? "t3.large" : "t3.micro"
```
<!-- {: data-highlight='? "t3.large" : "t3.micro"'} -->

Both result values must have compatible types.

See: [Conditional expressions](https://developer.hashicorp.com/terraform/language/expressions/conditionals)

### For expressions

```hcl
[for name in var.names : upper(name)]

{
  for user in var.users :
  user.name => user.id
  if user.enabled
}
```
<!-- {: data-highlight="for name in var.names; for user in var.users"} -->

See: [For expressions](https://developer.hashicorp.com/terraform/language/expressions/for)

### Splat expressions

```hcl
aws_instance.web[*].id
aws_instance.web[*].private_ip
```
<!-- {: data-highlight="[*]"} -->

Splat syntax works with lists, sets, and tuples.

See: [Splat expressions](https://developer.hashicorp.com/terraform/language/expressions/splat)

### Common functions

```hcl
length(var.names)
lookup(var.tags, "Name", "default")
merge(local.common_tags, var.extra_tags)
toset(var.names)
convert(var.tags, map(string))
try(local.value.deep, "fallback")
can(regex("^[a-z]+$", var.name))
jsonencode(local.policy)
file("${path.module}/script.sh")
```

See: [Expressions](https://developer.hashicorp.com/terraform/language/expressions), [Functions](https://developer.hashicorp.com/terraform/language/functions)

## Repetition and lifecycle

### `count`

```hcl
resource "aws_instance" "web" {
  count = 3

  ami           = var.ami_id
  instance_type = "t3.micro"
  tags          = { Name = "web-${count.index}" }
}

# aws_instance.web[0].id
```
<!-- {: data-highlight="count = 3"} -->

Use `count` for nearly identical instances indexed by number.

See: [count meta-argument](https://developer.hashicorp.com/terraform/language/meta-arguments/count)

### `for_each`

```hcl
resource "aws_s3_bucket" "logs" {
  for_each = toset(["app", "audit"])

  bucket = "${var.prefix}-${each.key}"
}

# aws_s3_bucket.logs["app"].id
```
<!-- {: data-highlight="for_each"} -->

Use `for_each` when instances need stable keys.

See: [for_each meta-argument](https://developer.hashicorp.com/terraform/language/meta-arguments/for_each)

### Explicit dependencies

```hcl
resource "aws_instance" "app" {
  # ...
  depends_on = [aws_iam_role_policy.app]
}
```
<!-- {: data-highlight="depends_on = [aws_iam_role_policy.app]"} -->

Use `depends_on` only for dependencies Terraform cannot infer.

See: [depends_on meta-argument](https://developer.hashicorp.com/terraform/language/meta-arguments/depends_on)

### Lifecycle rules

```hcl
resource "aws_instance" "web" {
  # ...

  lifecycle {
    create_before_destroy = true
    prevent_destroy       = true
    ignore_changes        = [tags["LastModified"]]
  }
}
```
<!-- {: data-highlight="create_before_destroy; prevent_destroy; ignore_changes"} -->

`prevent_destroy` does not protect an object after its configuration is removed. Set `destroy = false` to remove it from state without destroying it.

See: [Meta-arguments](https://developer.hashicorp.com/terraform/language/meta-arguments), [Lifecycle](https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle)

### Actions

#### Define an action

```hcl
action "aws_lambda_invoke" "example" {
  config {
    function_name = "my_function"
  }
}
```
<!-- {: data-highlight='action "aws_lambda_invoke" "example"'} -->

#### Invoke an action

```bash
terraform apply -invoke=action.aws_lambda_invoke.example
```
<!-- {: data-highlight="-invoke=action.aws_lambda_invoke.example"} -->

Actions run provider-defined day-2 operations; trigger them from the CLI or `lifecycle.action_trigger`.

See: [Invoke an action](https://developer.hashicorp.com/terraform/language/invoke-actions)

## Modules

### Call a module

```hcl
module "network" {
  source = "./modules/network"

  cidr_block  = "10.0.0.0/16"
  environment = var.environment
}

# Reference: module.network.vpc_id
```
<!-- {: data-highlight='module "network"'} -->

See: [Module blocks](https://developer.hashicorp.com/terraform/language/block/module)

### Registry module

```hcl
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 6.0"

  name = local.name
  cidr = "10.0.0.0/16"
}
```
<!-- {: data-highlight='version = "~> 6.0"'} -->

Pin registry module versions and run `terraform init` after changing sources.

See: [Using modules](https://developer.hashicorp.com/terraform/registry/modules/use)

### Module structure

```text
.
├── main.tf
├── outputs.tf
├── variables.tf
├── versions.tf
└── modules/
    └── network/
        ├── main.tf
        ├── outputs.tf
        └── variables.tf
```

All `.tf` files in a directory form one module.

See: [Modules](https://developer.hashicorp.com/terraform/language/modules)

## State and existing resources

### Backends

#### Backend configuration

```hcl
terraform {
  backend "s3" {
    bucket       = "my-tf-state"
    key          = "prod/terraform.tfstate"
    region       = "us-east-1"
    use_lockfile = true
  }
}
```
<!-- {: data-highlight='backend "s3"'} -->

#### Initialize

```bash
terraform init -migrate-state   # after changing the backend
terraform init -reconfigure     # ignore saved backend config
terraform init -backend-config=prod.s3.tfbackend
```
<!-- {: data-highlight="-migrate-state; -reconfigure; -backend-config=prod.s3.tfbackend"} -->

S3-native locking uses `use_lockfile`; `dynamodb_table` is deprecated. Use environment variables for credentials: `-backend-config` values are stored in `.terraform/` and plan files.

See: [Backends](https://developer.hashicorp.com/terraform/language/backend), [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3)

### Inspect state

```bash
terraform state list
terraform state show aws_instance.web
terraform show
terraform output
```
<!-- {: data-highlight="terraform state list; terraform state show"} -->

State can contain secrets; store remote state securely and restrict access.

See: [state list](https://developer.hashicorp.com/terraform/cli/commands/state/list)

### Move or remove addresses

#### State commands

```bash
terraform state mv aws_instance.old aws_instance.web
terraform state rm aws_instance.web
```
<!-- {: data-highlight="terraform state mv; terraform state rm"} -->

#### Configuration blocks

```hcl
moved {
  from = aws_instance.old
  to   = aws_instance.web
}

removed {
  from = aws_instance.legacy
  lifecycle { destroy = false }
}
```
<!-- {: data-highlight="moved; removed"} -->

Prefer configuration-driven `moved` and `removed` blocks for reviewable changes.

See: [Refactoring](https://developer.hashicorp.com/terraform/language/modules/develop/refactoring), [removed block](https://developer.hashicorp.com/terraform/language/block/removed)

### Import existing resources

#### Import block

```hcl
import {
  to = aws_instance.web
  id = "i-0123456789abcdef0"
}
```
<!-- {: data-highlight="import"} -->

#### Apply or import

```bash
terraform plan
terraform apply

# Imperative alternative
terraform import aws_instance.web i-0123456789abcdef0
```
<!-- {: data-highlight="terraform import aws_instance.web i-0123456789abcdef0"} -->

Import associates an existing object with a resource address. Use `identity` instead of `id` when the provider defines a resource identity.

See: [Import](https://developer.hashicorp.com/terraform/language/import)

### Query resources

#### aws.tfquery.hcl

```hcl
list "aws_instance" "web" {
  provider = aws

  config {
    filter {
      name   = "instance-state-name"
      values = ["running"]
    }
  }
}
```
<!-- {: data-highlight='list "aws_instance" "web"'} -->

#### Query commands

```bash
terraform query
terraform query -generate-config-out=import.tf
terraform query -json
```
<!-- {: data-highlight="-generate-config-out=import.tf; terraform query -json"} -->

Queries find unmanaged resources; generated config contains `import` and `resource` blocks.

See: [Import resources in bulk](https://developer.hashicorp.com/terraform/language/import/bulk)

### Workspaces

```bash
terraform workspace list
terraform workspace list -json
terraform workspace new staging
terraform workspace select staging
terraform workspace show
terraform workspace select default
terraform workspace delete staging
```
<!-- {: data-highlight="terraform workspace new staging; terraform workspace select staging"} -->

CLI workspaces share configuration but use separate state instances.

See: [State](https://developer.hashicorp.com/terraform/language/state), [Workspaces](https://developer.hashicorp.com/terraform/cli/workspaces)

## Provisioners and checks

### Provisioners

```hcl
resource "aws_instance" "web" {
  # ...

  provisioner "remote-exec" {
    inline = ["sudo systemctl restart app"]
  }

  provisioner "local-exec" {
    command = "echo ${self.private_ip} >> hosts"
  }
}
```
<!-- {: data-highlight='provisioner "remote-exec"; provisioner "local-exec"'} -->

Provisioners run only at create or destroy time, never on updates. Destroy-time provisioners use a `when` argument. Prefer purpose-built resources.

See: [Provisioners](https://developer.hashicorp.com/terraform/language/provisioners)

### `check` blocks

```hcl
check "health_check" {
  data "http" "app" {
    url = "https://example.com"
  }

  assert {
    condition     = data.http.app.status_code == 200
    error_message = "Health check failed"
  }
}
```
<!-- {: data-highlight='check "health_check"; assert'} -->

Checks run after plan and apply; a failing `assert` warns instead of failing the run. Data sources nested in a `check` block are read last.

See: [`check` block](https://developer.hashicorp.com/terraform/language/block/check)

## Debugging and automation

### Evaluate expressions

```bash
terraform console

> cidrsubnet("10.0.0.0/16", 8, 2)
"10.0.2.0/24"
```
<!-- {: data-highlight="terraform console"} -->

See: [terraform console](https://developer.hashicorp.com/terraform/cli/commands/console)

### Logging

```bash
TF_LOG=DEBUG terraform plan
TF_LOG=TRACE TF_LOG_PATH=terraform.log terraform apply
```
<!-- {: data-highlight="TF_LOG; TF_LOG_PATH"} -->

Logs may contain sensitive values.

See: [Debugging](https://developer.hashicorp.com/terraform/internals/debugging)

### CI checks

```bash
# Validate without initializing the backend:
terraform fmt -check -recursive
terraform init -backend=false -input=false
terraform validate
```
<!-- {: data-highlight="-backend=false; -check"} -->

```bash
# Initialize the backend before planning:
terraform init -input=false
terraform plan -input=false -no-color -detailed-exitcode
```
<!-- {: data-highlight="terraform init -input=false; -no-color"} -->

See: [Automation](https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform)

### Testing

#### tests/web.tftest.hcl

```hcl
run "plan" {
  command = plan

  assert {
    condition     = aws_instance.web.instance_type == "t3.micro"
    error_message = "Unexpected instance type"
  }
}
```
<!-- {: data-highlight='run "plan"'} -->

#### Run tests

```bash
terraform test
terraform test -filter=tests/web.tftest.hcl
terraform test -junit-xml=report.xml
```
<!-- {: data-highlight="-filter=tests/web.tftest.hcl; -junit-xml=report.xml"} -->

Tests run in separate in-memory state, starting empty. Use `-verbose` to print each run's plan or state.

See: [terraform test](https://developer.hashicorp.com/terraform/cli/commands/test)

### Targeting

```bash
terraform plan -target=aws_instance.web
terraform apply -replace=aws_instance.web
```
<!-- {: data-highlight="-target=aws_instance.web; -replace=aws_instance.web"} -->

Use `-target` only for exceptional recovery, not routine workflows.

See: [Resource targeting](https://developer.hashicorp.com/terraform/cli/commands/plan#resource-targeting), [Automation](https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform)

## Also see

- [Terraform documentation](https://developer.hashicorp.com/terraform/docs)
- [Terraform language](https://developer.hashicorp.com/terraform/language)
- [Terraform CLI](https://developer.hashicorp.com/terraform/cli)
- [Terraform Registry](https://registry.terraform.io/)
