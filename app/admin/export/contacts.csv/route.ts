import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(req: Request) {
  const auth = req.headers.get('authorization')
  if (!auth || !auth.startsWith('Basic ')) return new NextResponse('Unauthorized', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Admin"' } })
  const [u, p] = Buffer.from(auth.split(' ')[1], 'base64').toString('utf8').split(':')
  if (u !== process.env.ADMIN_USER || p !== process.env.ADMIN_PASS) return new NextResponse('Forbidden', { status: 403 })

  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } })
  const header = 'id,name,email,subject,message,createdAt'
  const body = (rows as Array<{ id: number; name: string; email: string; subject: string; message: string; createdAt: Date }>)
    .map((r) => {
      const esc = (s?: string | null) => `"${(s ?? '').replace(/"/g, '""')}"`
      return [r.id, esc(r.name), esc(r.email), esc(r.subject), esc(r.message), r.createdAt.toISOString()].join(',')
    })
    .join('\n')
  const csv = [header, body].filter(Boolean).join('\n')
  return new NextResponse(csv, { headers: { 'Content-Type': 'text/csv' } })
}
