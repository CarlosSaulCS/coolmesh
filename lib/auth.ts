export function checkBasicAuth(authHeader?: string | null) {
  if (!authHeader || !authHeader.startsWith('Basic ')) return false
  const base64 = authHeader.split(' ')[1]
  try {
    const [user, pass] = Buffer.from(base64, 'base64').toString('utf8').split(':')
    return user === process.env.ADMIN_USER && pass === process.env.ADMIN_PASS
  } catch {
    return false
  }
}
