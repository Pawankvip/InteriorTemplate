import { Hono } from 'hono'
import { homePage } from '../templates/public'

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

// Helper to get published sections (non-portfolio, non-gallery types use section_images)
async function getPublishedSections(db: D1Database) {
  const sections = await db.prepare(
    `SELECT * FROM sections WHERE status = 'published' ORDER BY display_order ASC`
  ).all()
  
  const result = []
  for (const section of (sections.results || [])) {
    const s = section as any
    let images: any[] = []

    if (s.type === 'portfolio') {
      // Use dedicated projects table
      const projects = await db.prepare(
        `SELECT p.*, 
          (SELECT image_url FROM project_images pi WHERE pi.project_id = p.id AND pi.is_cover = 1 LIMIT 1) as cover_url,
          (SELECT image_url FROM project_images pi WHERE pi.project_id = p.id ORDER BY pi.display_order ASC LIMIT 1) as first_image_url
         FROM projects p WHERE p.status = 'published' ORDER BY p.display_order ASC`
      ).all()
      result.push({ ...s, projects: projects.results || [], images: [] })
      continue
    } else if (s.type === 'gallery') {
      // Use dedicated gallery_images table
      const galleryImgs = await db.prepare(
        'SELECT * FROM gallery_images ORDER BY display_order ASC'
      ).all()
      result.push({ ...s, images: galleryImgs.results || [], isGallerySection: true })
      continue
    } else {
      // All other section types use section_images
      const imgRows = await db.prepare(
        `SELECT * FROM section_images WHERE section_id = ? ORDER BY display_order ASC`
      ).bind(s.id).all()
      images = imgRows.results || []
    }

    result.push({ ...s, images })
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
