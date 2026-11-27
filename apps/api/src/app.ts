import { OpenAPIHono } from '@hono/zod-openapi'

import health from './modules/health/health.routes.ts'

const app = new OpenAPIHono()

app.route('/api/health', health)

app.doc('/openapi.json', {
  openapi: '3.1.0',
  info: {
    title: 'Website Builder API',
    version: '1.0.0',
  },
})

export default app
