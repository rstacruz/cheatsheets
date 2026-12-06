import { getHomeMarkdown, markdownResponse } from '~/lib/agent/markdown'

export function GET() {
  return markdownResponse(getHomeMarkdown())
}
