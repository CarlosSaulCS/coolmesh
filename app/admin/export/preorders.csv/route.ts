import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { checkBasicAuth } from '@/lib/auth'

export async function GET(req: Request) {
  const ok = checkBasicAuth(req.headers.get('authorization'))
  if (!ok) return new NextResponse('Unauthorized', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Admin"' } })
  const rows = await prisma.preorder.findMany({ orderBy: { createdAt: 'desc' } })
  const header = 'id,name,email,phone,address,city,state,country,quantity,variant,notes,createdAt'
  const body = (rows as Array<{
    id: number
    name: string
    email: string
    phone: string | null
    address: string | null
    city: string | null
    state: string | null
    country: string | null
    quantity: number
    variant: string
    notes: string | null
    createdAt: Date
  }>)
    .map((r) => {
      const esc = (s?: string | null) => `"${(s ?? '').replace(/"/g, '""')}"`
      return [
        r.id,
        esc(r.name),
        esc(r.email),
        esc(r.phone ?? ''),
        esc(r.address ?? ''),
        esc(r.city ?? ''),
        esc(r.state ?? ''),
        esc(r.country ?? ''),
        r.quantity,
        esc(r.variant),
        esc(r.notes ?? ''),
        r.createdAt.toISOString(),
      ].join(',')
    })
    .join('\n')
  const csv = [header, body].filter(Boolean).join('\n')
  return new NextResponse(csv, { headers: { 'Content-Type': 'text/csv' } })
}
