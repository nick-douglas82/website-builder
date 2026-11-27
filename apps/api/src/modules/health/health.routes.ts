import { createRoute, OpenAPIHono } from '@hono/zod-openapi'

import { healthResponseSchema } from './health.schema.ts'

const health = new OpenAPIHono()

const healthRoute = createRoute({
  method: 'get',
  path: '/',
  responses: {
    200: {
      description: 'API is healthy',
      content: {
        'application/json': {
          schema: healthResponseSchema,
        },
      },
    },
  },
})

health.openapi(healthRoute, (context) => {
  return context.json({ status: 'ok' }, 200)
})

export default health
