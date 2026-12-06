import {
  acceptsMarkdown,
  getHomeMarkdown,
  getNotFoundMarkdown,
  markdownResponse,
  withVaryAccept
} from './markdown'

type AstroHandler<E, C> = (
  request: Request,
  env: E,
  ctx: C
) => Promise<Response>

/**
 * Adds agent-facing responses in front of the Astro handler:
 *
 * - `Accept: text/markdown` on `/` returns a Markdown index.
 * - Missing pages return a Markdown explanation when requested.
 * - The homepage and 404 responses carry `Vary: Accept`.
 */
export function createAgentHandler<E, C>(handle: AstroHandler<E, C>) {
  return {
    async fetch(request: Request, env: E, ctx: C) {
      const url = new URL(request.url)
      const wantsMarkdown = acceptsMarkdown(request.headers.get('accept'))

      if (url.pathname === '/') {
        if (wantsMarkdown) return markdownResponse(getHomeMarkdown())
        return withVaryAccept(await handle(request, env, ctx))
      }

      const response = await handle(request, env, ctx)
      if (response.status !== 404) return response

      if (wantsMarkdown) {
        return markdownResponse(getNotFoundMarkdown(url.pathname), 404)
      }

      return withVaryAccept(
        new Response(response.body, {
          status: 404,
          statusText: 'Not Found',
          headers: response.headers
        })
      )
    }
  }
}
