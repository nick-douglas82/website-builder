import { describe, expect, it } from 'vitest'

import app from '../../app.ts'
import { healthResponseSchema } from './health.schema.ts'

describe('GET /api/health', () => {
  it('returns a successful health response', async () => {
    const response = await app.request('/api/health')
    const body: unknown = await response.json()

    expect(response.status).toBe(200)
    expect(healthResponseSchema.parse(body)).toEqual({
      status: 'ok',
    })
  })
})
