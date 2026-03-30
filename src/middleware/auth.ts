import { Context, Next } from 'hono'
import { getCookie } from 'hono/cookie'

export async function adminAuth(c: Context, next: Next) {
  const sessionId = getCookie(c, 'admin_session')
  
  if (!sessionId) {
    return c.redirect('/admin/login')
  }

  const db = c.env.DB as D1Database
  
  try {
    const session = await db.prepare(
      `SELECT s.*, u.name, u.email FROM admin_sessions s 
       JOIN admin_users u ON s.user_id = u.id 
       WHERE s.id = ? AND s.expires_at > datetime('now')`
    ).bind(sessionId).first()

    if (!session) {
      return c.redirect('/admin/login')
    }

    c.set('adminUser', { id: session.user_id, name: session.name, email: session.email })
    await next()
  } catch (e) {
    return c.redirect('/admin/login')
  }
}

export async function apiAuth(c: Context, next: Next) {
  const sessionId = getCookie(c, 'admin_session')
  
  if (!sessionId) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  const db = c.env.DB as D1Database
  
  try {
    const session = await db.prepare(
      `SELECT s.*, u.name, u.email FROM admin_sessions s 
       JOIN admin_users u ON s.user_id = u.id 
       WHERE s.id = ? AND s.expires_at > datetime('now')`
    ).bind(sessionId).first()

    if (!session) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    c.set('adminUser', { id: session.user_id, name: session.name, email: session.email })
    await next()
  } catch (e) {
    return c.json({ error: 'Unauthorized' }, 401)
  }
}
