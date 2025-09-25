import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { newsletterSchema } from '@/lib/validations'

export async function POST(req: Request) {
  try {
    const json = await req.json()
    const data = newsletterSchema.parse(json)
    await prisma.newsletterSignup.create({ data })
    return NextResponse.json({ ok: true })
  } catch (err: any) {
    if (err?.code === 'P2002') {
      // unique email
      return NextResponse.json({ ok: true })
    }
    if (err?.name === 'ZodError') {
      return NextResponse.json({ ok: false, error: err.flatten() }, { status: 400 })
    }
    console.error('Newsletter error', err)
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 })
  }
}
