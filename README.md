# Lumière Interiors — Company Website + Admin Dashboard

## Project Overview
- **Name**: Lumière Interiors
- **Goal**: Modern interior company website with a lightweight admin dashboard for non-technical staff
- **Tech Stack**: Hono + TypeScript + Cloudflare Pages + D1 SQLite + TailwindCSS CDN

## Live URLs
- **Public Website**: https://3000-iwtbxelwwj6pyx2eej599-82b888ba.sandbox.novita.ai
- **Admin Panel**: https://3000-iwtbxelwwj6pyx2eej599-82b888ba.sandbox.novita.ai/admin

## Admin Credentials (default)
- **Email**: admin@interior.com
- **Password**: admin123

## Public Website Sections
| Section | Anchor | Description |
|---------|--------|-------------|
| Hero | `/#home` | Full-screen hero with background image |
| About Us | `/#about` | Company story, stats (14+ yrs, 380+ projects) |
| Services | `/#services` | 6 service cards with icons |
| Projects | `/#projects` | Portfolio grid with lightbox |
| Gallery | `/#gallery` | Masonry image gallery with lightbox |
| Testimonials | `/#testimonials` | 3 client testimonial cards |
| Contact | `/#contact` | Contact details + inquiry form |

## Admin Dashboard Modules
| Module | URL | Purpose |
|--------|-----|---------|
| Dashboard | /admin/dashboard | Stats overview & recent messages |
| Sections | /admin/sections | Create/edit/delete/reorder/publish sections |
| Section Images | /admin/sections/:id/images | Upload & manage images per section |
| Messages | /admin/messages | View & manage contact form submissions |
| Settings | /admin/settings | Company info, social links, footer, password |

## API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | /api/contact | Submit contact form |
| POST | /admin/login | Admin login |
| POST | /admin/logout | Admin logout |
| GET/POST/PUT/DELETE | /admin/api/sections/* | Section CRUD |
| POST/PUT/DELETE | /admin/api/images/* | Image CRUD |
| PUT | /admin/api/sections/reorder | Drag-drop section reorder |
| PUT | /admin/api/messages/:id/read | Mark message as read |
| POST | /admin/api/settings | Save site settings |
| POST | /admin/api/change-password | Change admin password |

## Data Architecture
- **Storage**: Cloudflare D1 (SQLite) — local for development
- **Tables**: sections, section_images, contact_messages, admin_users, admin_sessions, site_settings
- **Auth**: SHA-256 password hashing + session cookies (7-day expiry)
- **Images**: URL-based (external hosting, e.g. Unsplash, Cloudinary, etc.)

## Features Implemented ✅
- Public website with 7 premium sections
- Responsive design (mobile, tablet, desktop)
- Hero with full-screen image and animated text
- Portfolio grid with image lightbox (keyboard navigation)
- Masonry gallery with lightbox
- Scroll-reveal animations on all sections
- Contact form with server-side storage
- Admin login with session management
- Section CRUD (create/edit/delete/publish/draft/hide)
- Drag-and-drop section reordering (Sortable.js)
- Image management per section (add by URL, caption, alt text, featured flag)
- Drag-and-drop image reordering
- Contact message inbox with mark-read/delete
- Site settings management (company info, social, hero, footer)
- Password change from admin settings
- SEO meta title/description fields per section
- Auto-slug generation from title
- Database auto-seeded on first run

## Features Not Yet in V1
- Image file upload (currently URL-based only)
- Blog / rich editorial workflow
- Multi-language support
- Multiple admin roles/permissions
- Analytics dashboard
- WhatsApp / CRM integration
- Before/after image comparison

## Development Setup
```bash
cd /home/user/webapp
npm install
npm run build
pm2 start ecosystem.config.cjs
```

## Deployment to Cloudflare Pages
```bash
# 1. Setup Cloudflare API key
# 2. Create D1 database
npx wrangler d1 create webapp-production
# 3. Update wrangler.jsonc with the database_id
# 4. Apply migrations
npx wrangler d1 migrations apply webapp-production
# 5. Deploy
npm run deploy
```

## Platform: Cloudflare Pages
- **Status**: ✅ Running (dev server)
- **Last Updated**: 2026-03-30
