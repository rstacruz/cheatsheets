/// <reference types="astro/client" />

declare module 'cloudflare:workers' {
  interface AssetsFetcher {
    fetch: typeof fetch
  }

  interface Env {
    ASSETS?: AssetsFetcher
  }

  export const env: Env
}
