import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Handle admin authentication only for now
  if (pathname.startsWith('/admin/export')) {
    const auth = req.headers.get('authorization')
    const user = process.env.ADMIN_USER
    const pass = process.env.ADMIN_PASS
    if (!auth || !auth.startsWith('Basic ')) {
      return new NextResponse('Unauthorized', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Admin"' } })
    }
    const [u, p] = Buffer.from(auth.split(' ')[1], 'base64').toString('utf8').split(':')
    if (u !== user || p !== pass) {
      return new NextResponse('Forbidden', { status: 403 })
    }
  }

  // Skip internationalization for now to avoid redirect loops
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
