import { Hono } from 'hono'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

// Public API: Get project detail with images (used by project modal on homepage)
app.get('/project/:id', async (c) => {
  try {
    const db = c.env.DB
    const id = c.req.param('id')
    const [project, images] = await Promise.all([
      db.prepare("SELECT * FROM projects WHERE id = ? AND status = 'published'").bind(id).first(),
      db.prepare('SELECT * FROM project_images WHERE project_id = ? ORDER BY display_order ASC').bind(id).all()
    ])
    if (!project) return c.json({ error: 'Not found' }, 404)
    return c.json({ project, images: images.results || [] })
  } catch (e) {
    return c.json({ error: 'Server error' }, 500)
  }
})

app.post('/contact', async (c) => {
  try {
    const body = await c.req.json()
    const { name, email, phone, message } = body

    if (!name || !email || !message) {
      return c.json({ error: 'Name, email, and message are required' }, 400)
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return c.json({ error: 'Invalid email address' }, 400)
    }

    const db = c.env.DB
    await db.prepare(
      `INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)`
    ).bind(name.trim(), email.trim(), phone?.trim() || null, message.trim()).run()

    return c.json({ success: true, message: 'Your message has been received. We will be in touch shortly.' })
  } catch (e) {
    return c.json({ error: 'Failed to send message. Please try again.' }, 500)
  }
})

export default app
