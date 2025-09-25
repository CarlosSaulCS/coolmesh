import nodemailer from 'nodemailer'

export function getTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.warn('SMTP configuration incomplete - email functionality disabled')
    return null
  }
  
  const port = parseInt(SMTP_PORT, 10)
  const secure = port === 465 // true for 465, false for other ports
  
  const transporter = nodemailer.createTransporter({
    host: SMTP_HOST,
    port,
    secure,
    auth: { 
      user: SMTP_USER, 
      pass: SMTP_PASS 
    },
    // Configuraciones adicionales para mejor compatibility
    tls: {
      // Solo rechazar certificados inválidos en producción
      rejectUnauthorized: process.env.NODE_ENV === 'production'
    },
    // Timeout settings
    connectionTimeout: 60000, // 60 segundos
    greetingTimeout: 30000,   // 30 segundos
    socketTimeout: 60000,     // 60 segundos
  })
  
  return transporter
}

export async function sendMail(opts: { to: string; subject: string; html: string }) {
  try {
    const transporter = getTransport()
    if (!transporter) {
      console.warn('Email transport not configured - email skipped')
      return { ok: false, skipped: true }
    }
    
    const from = process.env.FROM_EMAIL || 'no-reply@coolmesh.local'
    const result = await transporter.sendMail({ 
      from, 
      ...opts,
      // Agregar configuraciones adicionales para mejor deliverability
      replyTo: from,
      headers: {
        'X-Mailer': 'CoolMesh System',
      }
    })
    
    console.log('Email sent successfully:', result.messageId)
    return { ok: true, messageId: result.messageId }
  } catch (error) {
    console.error('Failed to send email:', error)
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}
