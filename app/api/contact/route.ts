import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { contactSchema } from '@/lib/validations'
import { sendMail } from '@/lib/email'
import { ZodError } from 'zod'

// Simple rate limiting (en producción usar Redis o similar)
const rateLimitMap = new Map()

function rateLimit(identifier: string, limit = 5, window = 60000) {
  const now = Date.now()
  const userRequests = rateLimitMap.get(identifier) || []
  
  // Filtrar requests dentro de la ventana de tiempo
  const recentRequests = userRequests.filter((time: number) => now - time < window)
  
  if (recentRequests.length >= limit) {
    return false
  }
  
  recentRequests.push(now)
  rateLimitMap.set(identifier, recentRequests)
  return true
}

export async function POST(req: Request) {
  try {
    // Rate limiting básico por IP
    const ip = req.headers.get('x-forwarded-for') || 'unknown'
    if (!rateLimit(ip, 3, 60000)) { // 3 requests per minute
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please wait before trying again.' }, 
        { status: 429 }
      )
    }

    const json = await req.json()
    const data = contactSchema.parse(json)
    
    // Validaciones adicionales
    if (!data.name?.trim() || !data.email?.trim() || !data.subject?.trim() || !data.message?.trim()) {
      return NextResponse.json(
        { ok: false, error: 'All fields are required' },
        { status: 400 }
      )
    }
    
    await prisma.contactMessage.create({ data })

    const to = process.env.NOTIFY_EMAIL
    if (to) {
      const emailResult = await sendMail({
        to,
        subject: `CoolMesh: Nuevo mensaje de ${data.name}`,
        html: `
          <h2>Nuevo Mensaje de Contacto</h2>
          <p><strong>Nombre:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Asunto:</strong> ${data.subject}</p>
          <p><strong>Mensaje:</strong></p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0;">
            ${data.message.replace(/\n/g, '<br>')}
          </div>
          <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-MX')}</p>
        `
      })
      
      if (!emailResult.ok && !emailResult.skipped) {
        console.error('Failed to send notification email:', emailResult.error)
      }
    }

    const response = NextResponse.json({ ok: true })
    
    // Headers de seguridad
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-XSS-Protection', '1; mode=block')
    
    return response
  } catch (err: unknown) {
    if (err instanceof ZodError) {
      return NextResponse.json(
        { ok: false, error: 'Invalid data format', details: err.flatten() }, 
        { status: 400 }
      )
    }
    console.error('Contact error:', err)
    return NextResponse.json(
      { ok: false, error: 'Server error. Please try again later.' }, 
      { status: 500 }
    )
  }
}
