import { Hono } from 'hono'
import { setCookie, deleteCookie } from 'hono/cookie'
import { adminAuth, apiAuth } from '../middleware/auth'
import { 
  adminLoginPage, 
  adminDashboardPage, 
  adminSectionsPage,
  adminSectionEditPage,
  adminImagesPage,
  adminMessagesPage,
  adminSettingsPage
} from '../templates/admin'
import {
  adminProjectsPage,
  adminProjectEditPage,
  adminProjectImagesPage
} from '../templates/adminProjects'
import { adminGalleryPage } from '../templates/adminGallery'

type Bindings = { DB: D1Database }
type Variables = { adminUser: { id: number; name: string; email: string } }

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// ── Auth ──────────────────────────────────────────────────────────────────────

app.get('/login', (c) => c.html(adminLoginPage()))

app.post('/login', async (c) => {
  const body = await c.req.parseBody()
  const email = body['email'] as string
  const password = body['password'] as string

  if (!email || !password) {
    return c.html(adminLoginPage('Email and password are required'))
  }

  const db = c.env.DB
  
  // SHA-256 hash of password
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')

  const user = await db.prepare(
    'SELECT * FROM admin_users WHERE email = ? AND password_hash = ?'
  ).bind(email, hashHex).first()

  if (!user) {
    return c.html(adminLoginPage('Invalid email or password'))
  }

  // Create session
  const sessionId = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().replace('T', ' ').substring(0, 19)
  
  await db.prepare(
    'INSERT INTO admin_sessions (id, user_id, expires_at) VALUES (?, ?, ?)'
  ).bind(sessionId, user.id, expiresAt).run()

  setCookie(c, 'admin_session', sessionId, {
    httpOnly: true,
    secure: false,
    sameSite: 'Lax',
    maxAge: 7 * 24 * 60 * 60,
    path: '/'
  })

  return c.redirect('/admin/dashboard')
})

app.post('/logout', async (c) => {
  const { getCookie } = await import('hono/cookie')
  const sessionId = getCookie(c, 'admin_session')
  if (sessionId) {
    await c.env.DB.prepare('DELETE FROM admin_sessions WHERE id = ?').bind(sessionId).run()
  }
  deleteCookie(c, 'admin_session', { path: '/' })
  return c.redirect('/admin/login')
})

// ── Dashboard ─────────────────────────────────────────────────────────────────

app.get('/dashboard', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')

  const [sectionsCount, imagesCount, publishedCount, messagesCount, projectsCount, galleryCount, recentMessages] = await Promise.all([
    db.prepare("SELECT COUNT(*) as count FROM sections").first(),
    db.prepare("SELECT COUNT(*) as count FROM section_images").first(),
    db.prepare("SELECT COUNT(*) as count FROM sections WHERE status = 'published'").first(),
    db.prepare("SELECT COUNT(*) as count FROM contact_messages WHERE is_read = 0").first(),
    db.prepare("SELECT COUNT(*) as count FROM projects").first(),
    db.prepare("SELECT COUNT(*) as count FROM gallery_images").first(),
    db.prepare("SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 5").all()
  ])

  const stats = {
    sections: (sectionsCount as any)?.count || 0,
    images: (imagesCount as any)?.count || 0,
    published: (publishedCount as any)?.count || 0,
    unreadMessages: (messagesCount as any)?.count || 0,
    projects: (projectsCount as any)?.count || 0,
    galleryImages: (galleryCount as any)?.count || 0,
  }

  return c.html(adminDashboardPage(user, stats, recentMessages.results || []))
})

// ── Sections ──────────────────────────────────────────────────────────────────

app.get('/sections', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const sections = await db.prepare(
    `SELECT s.*, COUNT(si.id) as image_count 
     FROM sections s LEFT JOIN section_images si ON s.id = si.section_id 
     GROUP BY s.id ORDER BY s.display_order ASC`
  ).all()
  return c.html(adminSectionsPage(user, sections.results || []))
})

app.get('/sections/new', adminAuth, (c) => {
  const user = c.get('adminUser')
  return c.html(adminSectionEditPage(user, null))
})

app.get('/sections/:id/edit', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const section = await db.prepare('SELECT * FROM sections WHERE id = ?').bind(c.req.param('id')).first()
  if (!section) return c.redirect('/admin/sections')
  return c.html(adminSectionEditPage(user, section))
})

// ── Images ────────────────────────────────────────────────────────────────────

app.get('/sections/:id/images', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const sectionId = c.req.param('id')
  const [section, images] = await Promise.all([
    db.prepare('SELECT * FROM sections WHERE id = ?').bind(sectionId).first(),
    db.prepare('SELECT * FROM section_images WHERE section_id = ? ORDER BY display_order ASC').bind(sectionId).all()
  ])
  if (!section) return c.redirect('/admin/sections')
  return c.html(adminImagesPage(user, section, images.results || []))
})

// ── Projects ──────────────────────────────────────────────────────────────────

app.get('/projects', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const projects = await db.prepare(
    `SELECT p.*, 
      COUNT(pi.id) as image_count,
      (SELECT image_url FROM project_images pi2 WHERE pi2.project_id = p.id AND pi2.is_cover = 1 LIMIT 1) as cover_url
     FROM projects p 
     LEFT JOIN project_images pi ON p.id = pi.project_id 
     GROUP BY p.id 
     ORDER BY p.display_order ASC, p.created_at DESC`
  ).all()
  return c.html(adminProjectsPage(user, projects.results || []))
})

app.get('/projects/new', adminAuth, (c) => {
  const user = c.get('adminUser')
  return c.html(adminProjectEditPage(user, null))
})

app.get('/projects/:id/edit', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const [project, imgCount] = await Promise.all([
    db.prepare('SELECT * FROM projects WHERE id = ?').bind(c.req.param('id')).first(),
    db.prepare('SELECT COUNT(*) as count FROM project_images WHERE project_id = ?').bind(c.req.param('id')).first()
  ])
  if (!project) return c.redirect('/admin/projects')
  return c.html(adminProjectEditPage(user, { ...project, image_count: (imgCount as any)?.count || 0 }))
})

app.get('/projects/:id/images', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const projectId = c.req.param('id')
  const [project, images] = await Promise.all([
    db.prepare('SELECT * FROM projects WHERE id = ?').bind(projectId).first(),
    db.prepare('SELECT * FROM project_images WHERE project_id = ? ORDER BY display_order ASC').bind(projectId).all()
  ])
  if (!project) return c.redirect('/admin/projects')
  return c.html(adminProjectImagesPage(user, project, images.results || []))
})

// ── Gallery ───────────────────────────────────────────────────────────────────

app.get('/gallery', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const images = await db.prepare(
    'SELECT * FROM gallery_images ORDER BY display_order ASC, created_at DESC'
  ).all()
  return c.html(adminGalleryPage(user, images.results || []))
})

// ── Messages ──────────────────────────────────────────────────────────────────

app.get('/messages', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const messages = await db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all()
  return c.html(adminMessagesPage(user, messages.results || []))
})

// ── Settings ──────────────────────────────────────────────────────────────────

app.get('/settings', adminAuth, async (c) => {
  const db = c.env.DB
  const user = c.get('adminUser')
  const rows = await db.prepare('SELECT key, value FROM site_settings').all()
  const settings: Record<string, string> = {}
  for (const row of (rows.results || [])) {
    settings[row.key as string] = row.value as string
  }
  return c.html(adminSettingsPage(user, settings))
})

// ── API Endpoints ─────────────────────────────────────────────────────────────

// Sections API
app.post('/api/sections', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const db = c.env.DB
    const maxOrder = await db.prepare('SELECT MAX(display_order) as max_order FROM sections').first()
    const newOrder = ((maxOrder as any)?.max_order || 0) + 1
    
    const result = await db.prepare(
      `INSERT INTO sections (title, slug, subtitle, description, type, status, display_order, meta_title, meta_description, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
    ).bind(
      body.title, body.slug, body.subtitle || null, body.description || null,
      body.type || 'custom', body.status || 'draft', newOrder,
      body.meta_title || null, body.meta_description || null
    ).run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e: any) {
    return c.json({ error: e.message || 'Failed to create section' }, 500)
  }
})

app.put('/api/sections/:id', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const db = c.env.DB
    await db.prepare(
      `UPDATE sections SET title=?, slug=?, subtitle=?, description=?, type=?, status=?, 
       meta_title=?, meta_description=?, updated_at=datetime('now') WHERE id=?`
    ).bind(
      body.title, body.slug, body.subtitle || null, body.description || null,
      body.type || 'custom', body.status || 'draft',
      body.meta_title || null, body.meta_description || null,
      c.req.param('id')
    ).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: e.message || 'Failed to update section' }, 500)
  }
})

app.delete('/api/sections/:id', apiAuth, async (c) => {
  try {
    await c.env.DB.prepare('DELETE FROM sections WHERE id = ?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to delete section' }, 500)
  }
})

app.put('/api/sections/:id/status', apiAuth, async (c) => {
  try {
    const { status } = await c.req.json()
    await c.env.DB.prepare(
      `UPDATE sections SET status=?, updated_at=datetime('now') WHERE id=?`
    ).bind(status, c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to update status' }, 500)
  }
})

app.put('/api/sections/reorder', apiAuth, async (c) => {
  try {
    const { order } = await c.req.json() // array of {id, display_order}
    const db = c.env.DB
    const stmt = db.prepare('UPDATE sections SET display_order=? WHERE id=?')
    for (const item of order) {
      await stmt.bind(item.display_order, item.id).run()
    }
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to reorder sections' }, 500)
  }
})

// Images API
app.post('/api/sections/:id/images', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const sectionId = c.req.param('id')
    const db = c.env.DB
    
    const maxOrder = await db.prepare(
      'SELECT MAX(display_order) as max_order FROM section_images WHERE section_id=?'
    ).bind(sectionId).first()
    const newOrder = ((maxOrder as any)?.max_order || 0) + 1

    const result = await db.prepare(
      `INSERT INTO section_images (section_id, image_url, caption, alt_text, is_featured, display_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(
      sectionId, body.image_url, body.caption || null,
      body.alt_text || null, body.is_featured ? 1 : 0, newOrder
    ).run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e: any) {
    return c.json({ error: 'Failed to add image' }, 500)
  }
})

app.put('/api/images/:id', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    await c.env.DB.prepare(
      'UPDATE section_images SET caption=?, alt_text=?, is_featured=? WHERE id=?'
    ).bind(body.caption || null, body.alt_text || null, body.is_featured ? 1 : 0, c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to update image' }, 500)
  }
})

app.delete('/api/images/:id', apiAuth, async (c) => {
  try {
    await c.env.DB.prepare('DELETE FROM section_images WHERE id = ?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to delete image' }, 500)
  }
})

app.put('/api/sections/:id/images/reorder', apiAuth, async (c) => {
  try {
    const { order } = await c.req.json()
    const db = c.env.DB
    const stmt = db.prepare('UPDATE section_images SET display_order=? WHERE id=?')
    for (const item of order) {
      await stmt.bind(item.display_order, item.id).run()
    }
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to reorder images' }, 500)
  }
})

// Messages API
app.put('/api/messages/:id/read', apiAuth, async (c) => {
  try {
    await c.env.DB.prepare('UPDATE contact_messages SET is_read=1 WHERE id=?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to mark as read' }, 500)
  }
})

app.delete('/api/messages/:id', apiAuth, async (c) => {
  try {
    await c.env.DB.prepare('DELETE FROM contact_messages WHERE id=?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to delete message' }, 500)
  }
})

// Settings API
app.post('/api/settings', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const db = c.env.DB
    for (const [key, value] of Object.entries(body)) {
      await db.prepare(
        `INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now'))
         ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at`
      ).bind(key, value as string).run()
    }
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to save settings' }, 500)
  }
})

// Change password API
app.post('/api/change-password', apiAuth, async (c) => {
  try {
    const user = c.get('adminUser')
    const { current_password, new_password } = await c.req.json()
    
    const encoder = new TextEncoder()
    const currentHash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(current_password)))).map(b => b.toString(16).padStart(2, '0')).join('')
    
    const dbUser = await c.env.DB.prepare(
      'SELECT * FROM admin_users WHERE id = ? AND password_hash = ?'
    ).bind(user.id, currentHash).first()
    
    if (!dbUser) return c.json({ error: 'Current password is incorrect' }, 400)
    
    const newHash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(new_password)))).map(b => b.toString(16).padStart(2, '0')).join('')
    
    await c.env.DB.prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?').bind(newHash, user.id).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to change password' }, 500)
  }
})

// ── Projects API ──────────────────────────────────────────────────────────────

app.post('/api/projects', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const db = c.env.DB
    const maxOrder = await db.prepare('SELECT MAX(display_order) as max_order FROM projects').first()
    const newOrder = ((maxOrder as any)?.max_order || 0) + 1
    const result = await db.prepare(
      `INSERT INTO projects (title, slug, category, location, year, description, short_desc, status, is_featured, display_order, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
    ).bind(
      body.title, body.slug, body.category || 'Residential',
      body.location || null, body.year || null,
      body.description || null, body.short_desc || null,
      body.status || 'published', body.is_featured ? 1 : 0, newOrder
    ).run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e: any) {
    return c.json({ error: e.message || 'Failed to create project' }, 500)
  }
})

app.put('/api/projects/:id', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    await c.env.DB.prepare(
      `UPDATE projects SET title=?, slug=?, category=?, location=?, year=?, description=?, short_desc=?,
       status=?, is_featured=?, updated_at=datetime('now') WHERE id=?`
    ).bind(
      body.title, body.slug, body.category || 'Residential',
      body.location || null, body.year || null,
      body.description || null, body.short_desc || null,
      body.status || 'published', body.is_featured ? 1 : 0,
      c.req.param('id')
    ).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: e.message || 'Failed to update project' }, 500)
  }
})

app.delete('/api/projects/:id', apiAuth, async (c) => {
  try {
    await c.env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to delete project' }, 500)
  }
})

// Project Images API
app.post('/api/projects/:id/images', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const projectId = c.req.param('id')
    const db = c.env.DB
    const maxOrder = await db.prepare(
      'SELECT MAX(display_order) as max_order FROM project_images WHERE project_id=?'
    ).bind(projectId).first()
    const newOrder = ((maxOrder as any)?.max_order || 0) + 1

    // If setting as cover, clear existing covers first
    if (body.is_cover) {
      await db.prepare('UPDATE project_images SET is_cover=0 WHERE project_id=?').bind(projectId).run()
    }

    const result = await db.prepare(
      `INSERT INTO project_images (project_id, image_url, caption, alt_text, is_cover, display_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(projectId, body.image_url, body.caption || null, body.alt_text || null, body.is_cover ? 1 : 0, newOrder).run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e: any) {
    return c.json({ error: 'Failed to add image' }, 500)
  }
})

app.put('/api/project-images/:id', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const db = c.env.DB
    // If setting as cover, clear existing covers for this project first
    if (body.is_cover && body.project_id) {
      await db.prepare('UPDATE project_images SET is_cover=0 WHERE project_id=?').bind(body.project_id).run()
    }
    await db.prepare(
      'UPDATE project_images SET caption=?, alt_text=?, is_cover=? WHERE id=?'
    ).bind(body.caption || null, body.alt_text || null, body.is_cover ? 1 : 0, c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to update image' }, 500)
  }
})

app.put('/api/project-images/:id/cover', apiAuth, async (c) => {
  try {
    const { project_id } = await c.req.json()
    const db = c.env.DB
    await db.prepare('UPDATE project_images SET is_cover=0 WHERE project_id=?').bind(project_id).run()
    await db.prepare('UPDATE project_images SET is_cover=1 WHERE id=?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to set cover' }, 500)
  }
})

app.delete('/api/project-images/:id', apiAuth, async (c) => {
  try {
    await c.env.DB.prepare('DELETE FROM project_images WHERE id=?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to delete image' }, 500)
  }
})

app.put('/api/projects/:id/images/reorder', apiAuth, async (c) => {
  try {
    const { order } = await c.req.json()
    const db = c.env.DB
    const stmt = db.prepare('UPDATE project_images SET display_order=? WHERE id=?')
    for (const item of order) {
      await stmt.bind(item.display_order, item.id).run()
    }
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to reorder' }, 500)
  }
})

// ── Gallery API ───────────────────────────────────────────────────────────────

app.post('/api/gallery', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    const db = c.env.DB
    const maxOrder = await db.prepare('SELECT MAX(display_order) as max_order FROM gallery_images').first()
    const newOrder = ((maxOrder as any)?.max_order || 0) + 1
    const result = await db.prepare(
      `INSERT INTO gallery_images (image_url, caption, alt_text, category, is_featured, display_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(body.image_url, body.caption || null, body.alt_text || null, body.category || 'General', body.is_featured ? 1 : 0, newOrder).run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e: any) {
    return c.json({ error: 'Failed to add gallery image' }, 500)
  }
})

app.put('/api/gallery/:id', apiAuth, async (c) => {
  try {
    const body = await c.req.json()
    await c.env.DB.prepare(
      'UPDATE gallery_images SET image_url=?, caption=?, alt_text=?, category=?, is_featured=? WHERE id=?'
    ).bind(body.image_url, body.caption || null, body.alt_text || null, body.category || 'General', body.is_featured ? 1 : 0, c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to update gallery image' }, 500)
  }
})

app.delete('/api/gallery/:id', apiAuth, async (c) => {
  try {
    await c.env.DB.prepare('DELETE FROM gallery_images WHERE id=?').bind(c.req.param('id')).run()
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to delete gallery image' }, 500)
  }
})

app.put('/api/gallery/reorder', apiAuth, async (c) => {
  try {
    const { order } = await c.req.json()
    const db = c.env.DB
    const stmt = db.prepare('UPDATE gallery_images SET display_order=? WHERE id=?')
    for (const item of order) {
      await stmt.bind(item.display_order, item.id).run()
    }
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: 'Failed to reorder gallery' }, 500)
  }
})

export default app
