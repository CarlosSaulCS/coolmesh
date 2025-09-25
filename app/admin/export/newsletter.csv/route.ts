import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(req: Request) {
  const auth = req.headers.get('authorization')
  if (!auth || !auth.startsWith('Basic ')) return new NextResponse('Unauthorized', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Admin"' } })
  const [u, p] = Buffer.from(auth.split(' ')[1], 'base64').toString('utf8').split(':')
  if (u !== process.env.ADMIN_USER || p !== process.env.ADMIN_PASS) return new NextResponse('Forbidden', { status: 403 })

  const rows = await prisma.newsletterSignup.findMany({ orderBy: { createdAt: 'desc' } })
  const header = 'id,email,createdAt'
  const body = (rows as Array<{ id: number; email: string; createdAt: Date }>)
    .map((r) => [r.id, `"${r.email}"`, r.createdAt.toISOString()].join(','))
    .join('\n')
  const csv = [header, body].filter(Boolean).join('\n')
  return new NextResponse(csv, { headers: { 'Content-Type': 'text/csv' } })
}
