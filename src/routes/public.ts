import { Hono } from 'hono'
import { publicLayout, homePage, notFoundPage } from '../templates/public'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

// Helper to get settings map
async function getSettings(db: D1Database): Promise<Record<string, string>> {
  const rows = await db.prepare('SELECT key, value FROM site_settings').all()
  const map: Record<string, string> = {}
  for (const row of (rows.results || [])) {
    map[row.key as string] = row.value as string
  }
  return map
}

// Helper to get published sections with images
async function getPublishedSections(db: D1Database) {
  const sections = await db.prepare(
    `SELECT * FROM sections WHERE status = 'published' ORDER BY display_order ASC`
  ).all()
  
  const result = []
  for (const section of (sections.results || [])) {
    const images = await db.prepare(
      `SELECT * FROM section_images WHERE section_id = ? ORDER BY display_order ASC`
    ).bind(section.id).all()
    result.push({ ...section, images: images.results || [] })
  }
  return result
}

// Main public page
app.get('/', async (c) => {
  const db = c.env.DB
  const [settings, sections] = await Promise.all([
    getSettings(db),
    getPublishedSections(db)
  ])
  return c.html(homePage(settings, sections))
})

export default app
