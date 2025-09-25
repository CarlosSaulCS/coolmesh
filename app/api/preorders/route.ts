import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { preorderSchema } from '@/lib/validations'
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
    const data = preorderSchema.parse(json)
    
    // Validaciones adicionales
    if (!data.name?.trim() || !data.email?.trim()) {
      return NextResponse.json(
        { ok: false, error: 'Name and email are required' },
        { status: 400 }
      )
    }
    
    const saved = await prisma.preorder.create({ data })

    // Try to notify internally (optional)
    const to = process.env.NOTIFY_EMAIL
    if (to) {
      const emailResult = await sendMail({
        to,
        subject: `CoolMesh: Nueva preventa de ${saved.name}`,
        html: `
          <h2>Nueva Preventa CoolMesh</h2>
          <p><strong>Nombre:</strong> ${saved.name}</p>
          <p><strong>Email:</strong> ${saved.email}</p>
          <p><strong>Teléfono:</strong> ${saved.phone || 'No proporcionado'}</p>
          <p><strong>Ciudad:</strong> ${saved.city || 'No proporcionado'}</p>
          <p><strong>Estado:</strong> ${saved.state || 'No proporcionado'}</p>
          <p><strong>País:</strong> ${saved.country || 'No proporcionado'}</p>
          <p><strong>Cantidad:</strong> ${saved.quantity}</p>
          <p><strong>Variante:</strong> ${saved.variant}</p>
          <p><strong>Notas:</strong> ${saved.notes || 'Sin notas'}</p>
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
    console.error('Preorder error:', err)
    return NextResponse.json(
      { ok: false, error: 'Server error. Please try again later.' }, 
      { status: 500 }
    )
  }
}
