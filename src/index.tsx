import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import publicRoutes from './routes/public'
import adminRoutes from './routes/admin'
import contactRoutes from './routes/contact'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

// CORS for API
app.use('/api/*', cors())

// Static files
app.use('/static/*', serveStatic({ root: './' }))

// Favicon
app.get('/favicon.svg', async (c) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#1c1917"/><path d="M16 6l2.4 7.4H26l-6.2 4.5 2.4 7.4L16 21l-6.2 4.3 2.4-7.4L6 13.4h7.6z" fill="#c9a96e"/></svg>`
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' } })
})

// Init DB middleware - ensures tables exist
app.use('*', async (c, next) => {
  if (c.env?.DB) {
    try {
      await c.env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS admin_users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          name TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `).run()
      await c.env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS admin_sessions (
          id TEXT PRIMARY KEY,
          user_id INTEGER NOT NULL,
          expires_at DATETIME NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE
        )
      `).run()
      await c.env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS sections (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          slug TEXT UNIQUE NOT NULL,
          subtitle TEXT,
          description TEXT,
          type TEXT NOT NULL DEFAULT 'custom',
          status TEXT NOT NULL DEFAULT 'draft',
          display_order INTEGER NOT NULL DEFAULT 0,
          meta_title TEXT,
          meta_description TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `).run()
      await c.env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS section_images (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          section_id INTEGER NOT NULL,
          image_url TEXT NOT NULL,
          caption TEXT,
          alt_text TEXT,
          is_featured INTEGER NOT NULL DEFAULT 0,
          display_order INTEGER NOT NULL DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (section_id) REFERENCES sections(id) ON DELETE CASCADE
        )
      `).run()
      await c.env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS contact_messages (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          message TEXT NOT NULL,
          is_read INTEGER NOT NULL DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `).run()
      await c.env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS site_settings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          key TEXT UNIQUE NOT NULL,
          value TEXT,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `).run()

      // Seed default admin if not exists
      const adminCount = await c.env.DB.prepare('SELECT COUNT(*) as count FROM admin_users').first()
      if ((adminCount as any)?.count === 0) {
        // admin123 SHA-256
        await c.env.DB.prepare(
          `INSERT INTO admin_users (email, password_hash, name) VALUES ('admin@interior.com', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'Admin User')`
        ).run()
      }

      // Seed default sections if not exists
      const sectionCount = await c.env.DB.prepare('SELECT COUNT(*) as count FROM sections').first()
      if ((sectionCount as any)?.count === 0) {
        const defaultSections = [
          { title: 'Hero', slug: 'hero', subtitle: 'Welcome to Lumière Interiors', description: 'Crafting bespoke interiors for discerning clients worldwide.', type: 'hero', status: 'published', display_order: 1 },
          { title: 'About Us', slug: 'about', subtitle: 'Our Story', description: 'Founded in 2010, Lumière Interiors has been transforming spaces into extraordinary experiences. Our team of passionate designers blends creativity with functionality to deliver interiors that exceed expectations.', type: 'about', status: 'published', display_order: 2 },
          { title: 'Services', slug: 'services', subtitle: 'What We Offer', description: 'From concept to completion, we offer a comprehensive range of interior design services tailored to your needs.', type: 'services', status: 'published', display_order: 3 },
          { title: 'Projects', slug: 'projects', subtitle: 'Our Portfolio', description: 'Explore our curated collection of completed projects spanning residential, commercial, and hospitality spaces.', type: 'portfolio', status: 'published', display_order: 4 },
          { title: 'Gallery', slug: 'gallery', subtitle: 'Visual Inspiration', description: 'A curated visual journey through our most stunning design moments.', type: 'gallery', status: 'published', display_order: 5 },
          { title: 'Testimonials', slug: 'testimonials', subtitle: 'Client Stories', description: 'Real experiences from our valued clients who trusted us with their spaces.', type: 'testimonials', status: 'published', display_order: 6 },
          { title: 'Contact', slug: 'contact', subtitle: 'Get In Touch', description: 'Ready to transform your space? We would love to hear from you.', type: 'contact', status: 'published', display_order: 7 },
        ]
        for (const s of defaultSections) {
          await c.env.DB.prepare(
            `INSERT OR IGNORE INTO sections (title, slug, subtitle, description, type, status, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)`
          ).bind(s.title, s.slug, s.subtitle, s.description, s.type, s.status, s.display_order).run()
        }

        // Seed hero image
        const heroSection = await c.env.DB.prepare("SELECT id FROM sections WHERE slug = 'hero'").first()
        if (heroSection) {
          await c.env.DB.prepare(
            `INSERT INTO section_images (section_id, image_url, caption, alt_text, is_featured, display_order) VALUES (?, ?, ?, ?, 1, 1)`
          ).bind(heroSection.id, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80', 'Hero Background', 'Luxury interior design showcase').run()
        }

        // Seed project images
        const projectSection = await c.env.DB.prepare("SELECT id FROM sections WHERE slug = 'projects'").first()
        if (projectSection) {
          const projectImgs = [
            ['https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80', 'Modern Living Room', 'Modern minimalist living room', 1],
            ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', 'Luxury Kitchen', 'Contemporary luxury kitchen design', 0],
            ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80', 'Master Bedroom', 'Serene master bedroom', 0],
            ['https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80', 'Home Office', 'Elegant home office', 0],
            ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', 'Dining Area', 'Open-plan dining', 0],
            ['https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=800&q=80', 'Bathroom Oasis', 'Spa-like master bathroom', 0],
          ]
          for (let i = 0; i < projectImgs.length; i++) {
            const [url, caption, alt, featured] = projectImgs[i]
            await c.env.DB.prepare(
              `INSERT INTO section_images (section_id, image_url, caption, alt_text, is_featured, display_order) VALUES (?, ?, ?, ?, ?, ?)`
            ).bind(projectSection.id, url, caption, alt, featured, i + 1).run()
          }
        }

        // Seed gallery images
        const gallerySection = await c.env.DB.prepare("SELECT id FROM sections WHERE slug = 'gallery'").first()
        if (gallerySection) {
          const galleryImgs = [
            ['https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80', 'Living Space', 'Bright and airy living space', 1],
            ['https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80', 'Bedroom Suite', 'Luxurious bedroom suite', 0],
            ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80', 'Cozy Corner', 'Warm reading corner', 0],
            ['https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80', 'Lounge Area', 'Contemporary lounge', 0],
            ['https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80', 'Kitchen Island', 'Marble kitchen island', 0],
            ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 'Exterior View', 'Modern home exterior', 0],
            ['https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80', 'Staircase', 'Sculptural floating staircase', 0],
            ['https://images.unsplash.com/photo-1559599101-f09722fb4948?w=800&q=80', 'Study Room', 'Elegant study', 0],
          ]
          for (let i = 0; i < galleryImgs.length; i++) {
            const [url, caption, alt, featured] = galleryImgs[i]
            await c.env.DB.prepare(
              `INSERT INTO section_images (section_id, image_url, caption, alt_text, is_featured, display_order) VALUES (?, ?, ?, ?, ?, ?)`
            ).bind(gallerySection.id, url, caption, alt, featured, i + 1).run()
          }
        }
      }

      // Seed default settings if not exists
      const settingsCount = await c.env.DB.prepare('SELECT COUNT(*) as count FROM site_settings').first()
      if ((settingsCount as any)?.count === 0) {
        const defaults = [
          ['company_name', 'Lumière Interiors'],
          ['company_tagline', 'Crafting Spaces That Inspire'],
          ['company_email', 'hello@lumiereinteriors.com'],
          ['company_phone', '+1 (555) 234-5678'],
          ['company_address', '123 Design District, New York, NY 10001'],
          ['hero_title', 'We Design Spaces That Tell Your Story'],
          ['hero_subtitle', 'Award-winning interior design studio crafting bespoke residential and commercial spaces.'],
          ['instagram_url', '#'],
          ['facebook_url', '#'],
          ['pinterest_url', '#'],
          ['linkedin_url', '#'],
          ['footer_text', '© 2024 Lumière Interiors. All rights reserved.'],
        ]
        for (const [key, value] of defaults) {
          await c.env.DB.prepare('INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)').bind(key, value).run()
        }
      }
    } catch (e) {
      // DB init error - continue gracefully
      console.error('DB init error:', e)
    }
  }
  await next()
})

// Routes
app.route('/admin', adminRoutes)
app.route('/api', contactRoutes)
app.route('/', publicRoutes)

// Admin redirect
app.get('/admin', (c) => c.redirect('/admin/dashboard'))

// 404 handler
app.notFound((c) => c.html(`
  <!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>404</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Jost:wght@300;400&display=swap" rel="stylesheet">
  <style>body{font-family:'Jost',sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#fafaf9;text-align:center;}</style>
  </head><body>
  <div>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:6rem;font-weight:300;color:#1c1917;line-height:1">404</h1>
    <p style="color:#78716c;font-weight:300;margin:8px 0 24px">Page not found</p>
    <a href="/" style="color:#c9a96e;font-size:13px;text-decoration:none;letter-spacing:0.1em;text-transform:uppercase">← Return Home</a>
  </div>
  </body></html>
`, 404))

export default app
