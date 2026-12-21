interface CalendarEventInput {
  name?: string
  start?: string
  stop?: string
  allday?: boolean
  location?: string
  description?: string
}

export default defineEventHandler(async (event) => {
  const body = await readBody<CalendarEventInput>(event)

  if (!body.name?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'name is required' })
  }
  if (!body.start || !body.stop) {
    throw createError({ statusCode: 400, statusMessage: 'start and stop are required' })
  }

  const start = new Date(body.start)
  const stop = new Date(body.stop)

  if (Number.isNaN(start.getTime()) || Number.isNaN(stop.getTime())) {
    throw createError({ statusCode: 400, statusMessage: 'start and stop must be valid ISO-8601 dates' })
  }
  if (stop <= start) {
    throw createError({ statusCode: 400, statusMessage: 'stop must be after start' })
  }

  const vals: Record<string, unknown> = {
    name: body.name.trim(),
    start: start.toISOString().replace('T', ' ').slice(0, 19),
    stop: stop.toISOString().replace('T', ' ').slice(0, 19),
    allday: body.allday ?? false,
  }

  if (body.location?.trim()) vals.location = body.location.trim()
  if (body.description?.trim()) vals.description = body.description.trim()

  const ids = await odooCall<number[]>(event, 'calendar.event', 'create', {
    vals_list: [vals],
  })

  if (!ids.length) {
    throw createError({ statusCode: 502, statusMessage: 'Odoo did not create the calendar event' })
  }

  return { ok: true, id: ids[0] }
})
