import { NextRequest, NextResponse } from 'next/server'

const USER = process.env.BASIC_AUTH_USER
const PASS = process.env.BASIC_AUTH_PASSWORD

// Constant-time string comparison to avoid leaking length/positions via timing.
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return mismatch === 0
}

function unauthorized(): NextResponse {
  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="telegram-combo", charset="UTF-8"',
    },
  })
}

export function middleware(request: NextRequest): NextResponse {
  // Fail closed: if credentials are not configured, never serve the app
  // unauthenticated in production. Local development is allowed through so the
  // app remains usable without setup.
  if (!USER || !PASS) {
    if (process.env.NODE_ENV === 'production') {
      return new NextResponse(
        'Server authentication is not configured. Set BASIC_AUTH_USER and BASIC_AUTH_PASSWORD.',
        { status: 503 },
      )
    }
    return NextResponse.next()
  }

  const header = request.headers.get('authorization')
  if (!header || !header.startsWith('Basic ')) {
    return unauthorized()
  }

  let decoded: string
  try {
    decoded = atob(header.slice(6))
  } catch {
    return unauthorized()
  }

  const sep = decoded.indexOf(':')
  const user = sep === -1 ? decoded : decoded.slice(0, sep)
  const pass = sep === -1 ? '' : decoded.slice(sep + 1)

  // Evaluate both comparisons unconditionally to avoid short-circuit timing.
  const okUser = safeEqual(user, USER)
  const okPass = safeEqual(pass, PASS)
  if (!okUser || !okPass) {
    return unauthorized()
  }

  return NextResponse.next()
}

export const config = {
  // Protect everything except Next.js internals and public static assets.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|favicon.svg|robots.txt|logo.svg).*)'],
}
