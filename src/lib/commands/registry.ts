import { curlTool } from './tools/curl'

const tools = { curl: curlTool }

export const toolIds = Object.keys(tools)

export function getTool(id: string) {
  if (!Object.hasOwn(tools, id)) return undefined
  return tools[id as keyof typeof tools]
}

export function getTools() {
  return Object.values(tools)
}
