import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const country = request.headers.get('x-vercel-ip-country') || 'AE'
  const city = request.headers.get('x-vercel-ip-city') || 'Dubai'

  const response = NextResponse.next()

  response.headers.set('x-geo-country', country)
  response.headers.set('x-geo-city', decodeURIComponent(city))

  if (country === 'IN') {
    response.headers.set('x-show-india-banner', 'true')
  }

  return response
}

export const config = {
  matcher: ['/((?!api|_next|_static|favicon).*)'],
}
