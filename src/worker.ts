import { handle } from '@astrojs/cloudflare/handler'
import { createAgentHandler } from './lib/agent/workerHandler'

export default createAgentHandler(handle)
