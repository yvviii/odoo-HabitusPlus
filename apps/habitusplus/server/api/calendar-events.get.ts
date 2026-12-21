export default defineEventHandler(async (event) => {
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19)

  try {
    const events = await odooSearchRead<{
      id: number
      name: string
      start: string
      stop: string
      allday: boolean
      location?: string
      description?: string
    }>(
      event,
      'calendar.event',
      [
        ['active', '=', true],
        ['stop', '>=', now],
      ],
      ['name', 'start', 'stop', 'allday', 'location', 'description'],
      { limit: 100, order: 'start asc' },
    )

    return { ok: true, events }
  }
  catch (error) {
    const status = typeof error === 'object' && error && 'statusCode' in error
      ? Number(error.statusCode)
      : 500

    return {
      ok: false,
      status,
      events: [],
    }
  }
})
