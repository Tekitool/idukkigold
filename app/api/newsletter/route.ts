import { z } from 'zod'

/* /api/newsletter — validated signup endpoint.
   TODO: connect to an email service provider (the subscription is accepted
   and logged server-side until an ESP is wired). No PII beyond the email is
   collected; see /legal/privacy. */

const BodySchema = z.object({
  email: z.string().trim().email().max(254),
})

const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 5
const hits = new Map<string, { count: number; reset: number }>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > MAX_PER_WINDOW
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    if (rateLimited(ip)) {
      return Response.json({ error: 'Too many requests' }, { status: 429 })
    }

    const parsed = BodySchema.safeParse(await request.json())
    if (!parsed.success) {
      return Response.json({ error: 'Invalid email' }, { status: 400 })
    }

    // TODO: forward to ESP (e.g. Resend / Mailchimp audience) once configured.
    console.log('Newsletter signup:', parsed.data.email)
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Internal error' }, { status: 500 })
  }
}
