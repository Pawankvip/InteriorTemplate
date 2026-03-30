import { Hono } from 'hono'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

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
