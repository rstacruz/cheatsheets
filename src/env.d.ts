/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    runtime: {
      env: {
        ASSETS?: { fetch: typeof fetch }
      }
    }
  }
}
