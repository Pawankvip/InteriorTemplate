// ── Shared admin layout ───────────────────────────────────────────────────────

export function adminLayout(title: string, content: string, user: { name: string; email: string } | null = null): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — Admin</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            serif: ['Cormorant Garamond', 'serif']
          },
          colors: {
            gold: { DEFAULT: '#c9a96e', light: '#f5ead9', dark: '#a07840' }
          }
        }
      }
    }
  </script>
  <style>
    *{margin:0;padding:0;box-sizing:border-box;}
    body{font-family:'Inter',sans-serif;background:#f8f7f6;color:#1c1917;}
    .sidebar{width:260px;min-height:100vh;background:#1c1917;position:fixed;top:0;left:0;z-index:40;transition:transform 0.3s ease;}
    .sidebar.hidden-mobile{transform:translateX(-100%);}
    .main-content{margin-left:260px;min-height:100vh;}
    @media(max-width:1024px){.sidebar{transform:translateX(-100%);}.sidebar.open{transform:translateX(0);}.main-content{margin-left:0;}}
    .nav-item{display:flex;align-items:center;gap:12px;padding:10px 20px;border-radius:6px;color:#a8a29e;font-size:13px;font-weight:400;letter-spacing:0.02em;transition:all 0.2s;cursor:pointer;text-decoration:none;margin:2px 12px;}
    .nav-item:hover{background:rgba(255,255,255,0.06);color:#fff;}
    .nav-item.active{background:rgba(201,169,110,0.15);color:#c9a96e;}
    .nav-item i{width:18px;text-align:center;font-size:13px;}
    .card{background:#fff;border:1px solid #e7e5e4;border-radius:8px;}
    .btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;font-size:13px;font-weight:500;border-radius:6px;cursor:pointer;transition:all 0.2s;text-decoration:none;border:1px solid transparent;}
    .btn-primary{background:#1c1917;color:#fff;border-color:#1c1917;}.btn-primary:hover{background:#292524;}
    .btn-gold{background:#c9a96e;color:#fff;border-color:#c9a96e;}.btn-gold:hover{background:#a07840;}
    .btn-outline{background:transparent;color:#44403c;border-color:#d6d3d1;}.btn-outline:hover{border-color:#a8a29e;color:#1c1917;}
    .btn-danger{background:transparent;color:#dc2626;border-color:#fca5a5;}.btn-danger:hover{background:#fef2f2;}
    .btn-success{background:#16a34a;color:#fff;border-color:#16a34a;}.btn-success:hover{background:#15803d;}
    .btn-sm{padding:5px 12px;font-size:12px;}
    .badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:500;}
    .badge-green{background:#dcfce7;color:#16a34a;}
    .badge-yellow{background:#fef9c3;color:#ca8a04;}
    .badge-gray{background:#f5f5f4;color:#78716c;}
    .badge-red{background:#fee2e2;color:#dc2626;}
    .form-label{font-size:12px;font-weight:500;text-transform:uppercase;letter-spacing:0.06em;color:#57534e;margin-bottom:6px;display:block;}
    .form-input{width:100%;padding:9px 12px;border:1px solid #d6d3d1;border-radius:6px;font-size:13px;font-family:'Inter',sans-serif;background:#fff;transition:border-color 0.2s,box-shadow 0.2s;outline:none;}
    .form-input:focus{border-color:#c9a96e;box-shadow:0 0 0 3px rgba(201,169,110,0.12);}
    textarea.form-input{resize:vertical;min-height:80px;}
    select.form-input{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24'%3E%3Cpath fill='%2378716c' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center;}
    .table-header{background:#f5f5f4;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#78716c;}
    .table-row{border-top:1px solid #f5f5f4;transition:background 0.15s;}
    .table-row:hover{background:#fafaf9;}
    .section-thumb{width:56px;height:40px;object-fit:cover;border-radius:4px;background:#f5f5f4;}
    .drag-handle{cursor:grab;color:#a8a29e;padding:4px;}
    .drag-handle:active{cursor:grabbing;}
    .sortable-ghost{opacity:0.4;background:#f5f5f4;}
    /* Modal */
    .modal-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:100;align-items:center;justify-content:center;padding:20px;}
    .modal-overlay.open{display:flex;}
    .modal{background:#fff;border-radius:10px;width:100%;max-width:540px;max-height:90vh;overflow-y:auto;}
    /* Toast */
    #admin-toast{position:fixed;bottom:24px;right:24px;padding:12px 20px;border-radius:8px;font-size:13px;z-index:999;transition:all 0.4s;opacity:0;transform:translateY(10px);pointer-events:none;}
    #admin-toast.show{opacity:1;transform:translateY(0);}
    /* Drag drop image upload */
    .upload-zone{border:2px dashed #d6d3d1;border-radius:8px;padding:32px;text-align:center;transition:all 0.2s;cursor:pointer;}
    .upload-zone:hover,.upload-zone.drag-over{border-color:#c9a96e;background:#fdf9f4;}
    /* Image grid */
    .img-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;}
    .img-card{border:1px solid #e7e5e4;border-radius:8px;overflow:hidden;transition:box-shadow 0.2s;background:#fff;}
    .img-card:hover{box-shadow:0 4px 20px rgba(0,0,0,0.08);}
    .img-card img{width:100%;height:120px;object-fit:cover;display:block;}
    .img-card-body{padding:8px 10px;}
    /* Overlay on sidebar */
    #sidebar-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:39;}
    #sidebar-overlay.show{display:block;}
    /* Stat cards */
    .stat-card{background:#fff;border:1px solid #e7e5e4;border-radius:8px;padding:20px 24px;display:flex;align-items:center;gap:16px;}
    .stat-icon{width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
  </style>
</head>
<body>
  <!-- Sidebar overlay (mobile) -->
  <div id="sidebar-overlay" onclick="closeSidebar()"></div>

  <!-- Sidebar -->
  <aside class="sidebar" id="sidebar">
    <div class="p-5 border-b border-stone-800">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 bg-gold rounded flex items-center justify-center">
          <i class="fas fa-gem text-white text-xs"></i>
        </div>
        <div>
          <p class="font-serif text-white text-base">Lumière</p>
          <p class="text-stone-500 text-xs">Admin Panel</p>
        </div>
      </div>
    </div>
    <nav class="py-4">
      <p class="text-stone-600 text-xs font-semibold uppercase tracking-widest px-8 py-2 mb-1">Main</p>
      <a href="/admin/dashboard" class="nav-item ${title === 'Dashboard' ? 'active' : ''}"><i class="fas fa-home"></i>Dashboard</a>
      <a href="/admin/sections" class="nav-item ${title === 'Sections' || title === 'Edit Section' || title === 'New Section' || title === 'Images' ? 'active' : ''}"><i class="fas fa-layer-group"></i>Sections</a>
      <a href="/admin/projects" class="nav-item ${title === 'Projects' || title === 'New Project' || title === 'Edit Project' || title === 'Project Images' ? 'active' : ''}"><i class="fas fa-folder-open"></i>Projects</a>
      <a href="/admin/gallery" class="nav-item ${title === 'Gallery' ? 'active' : ''}"><i class="fas fa-images"></i>Gallery</a>
      <a href="/admin/messages" class="nav-item ${title === 'Messages' ? 'active' : ''}"><i class="fas fa-envelope"></i>Messages <span id="sidebar-badge" class="ml-auto bg-gold text-white text-xs rounded-full px-2 hidden">0</span></a>
      <p class="text-stone-600 text-xs font-semibold uppercase tracking-widest px-8 py-2 mb-1 mt-3">Config</p>
      <a href="/admin/settings" class="nav-item ${title === 'Settings' ? 'active' : ''}"><i class="fas fa-cog"></i>Site Settings</a>
      <a href="/" target="_blank" class="nav-item"><i class="fas fa-external-link-alt"></i>View Website</a>
    </nav>
    <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-stone-800">
      <div class="flex items-center gap-3 mb-3">
        <div class="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center">
          <i class="fas fa-user text-stone-400 text-xs"></i>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-white text-sm font-medium truncate">${user?.name || 'Admin'}</p>
          <p class="text-stone-500 text-xs truncate">${user?.email || ''}</p>
        </div>
      </div>
      <form method="POST" action="/admin/logout">
        <button type="submit" class="w-full text-left nav-item text-stone-400 hover:text-red-400 m-0 px-2">
          <i class="fas fa-sign-out-alt"></i>Sign Out
        </button>
      </form>
    </div>
  </aside>

  <!-- Main Content -->
  <div class="main-content">
    <!-- Top bar -->
    <header class="bg-white border-b border-stone-200 sticky top-0 z-30 h-14 flex items-center px-6 gap-4">
      <button id="sidebar-toggle" class="lg:hidden p-1.5 rounded text-stone-500 hover:bg-stone-100" onclick="toggleSidebar()">
        <i class="fas fa-bars"></i>
      </button>
      <div class="flex-1">
        <h1 class="font-medium text-stone-800 text-base">${title}</h1>
      </div>
      <a href="/" target="_blank" class="hidden sm:flex btn btn-outline btn-sm gap-2">
        <i class="fas fa-external-link-alt text-xs"></i>View Site
      </a>
    </header>

    <!-- Page content -->
    <main class="p-6 lg:p-8">
      ${content}
    </main>
  </div>

  <!-- Toast -->
  <div id="admin-toast"></div>

  <script>
    function toggleSidebar() {
      const s = document.getElementById('sidebar');
      const o = document.getElementById('sidebar-overlay');
      s.classList.toggle('open');
      o.classList.toggle('show');
    }
    function closeSidebar() {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebar-overlay').classList.remove('show');
    }
    function showToast(msg, success = true) {
      const t = document.getElementById('admin-toast');
      t.textContent = msg;
      t.style.background = success ? '#1c1917' : '#dc2626';
      t.style.color = '#fff';
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 3500);
    }
    async function apiCall(method, url, data) {
      const opts = { method, headers: { 'Content-Type': 'application/json' } };
      if (data) opts.body = JSON.stringify(data);
      const res = await fetch(url, opts);
      return res.json();
    }
  </script>
</body>
</html>`
}

// ── Login page ────────────────────────────────────────────────────────────────

export function adminLoginPage(error: string = ''): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Login — Lumière Interiors</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body{font-family:'Inter',sans-serif;background:#fafaf9;}
    .form-input{width:100%;padding:11px 14px;border:1px solid #d6d3d1;font-family:'Inter',sans-serif;font-size:13px;outline:none;background:#fff;transition:border-color 0.2s;}
    .form-input:focus{border-color:#c9a96e;}
  </style>
</head>
<body class="min-h-screen flex items-center justify-center p-4">
  <div class="w-full max-w-md">
    <div class="text-center mb-10">
      <div class="w-12 h-12 bg-stone-900 rounded-lg flex items-center justify-center mx-auto mb-5">
        <i class="fas fa-gem text-yellow-600 text-lg"></i>
      </div>
      <h1 class="font-serif text-3xl font-light text-stone-800 mb-1">Lumière Interiors</h1>
      <p class="text-stone-500 text-sm font-light">Admin Portal</p>
    </div>
    <div class="bg-white border border-stone-200 rounded-xl p-8 shadow-sm">
      <h2 class="font-medium text-stone-800 mb-6 text-base">Sign in to your account</h2>
      ${error ? `<div class="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-600 text-sm flex items-center gap-2"><i class="fas fa-exclamation-circle"></i>${error}</div>` : ''}
      <form method="POST" action="/admin/login" class="space-y-4">
        <div>
          <label class="block text-xs font-medium uppercase tracking-wider text-stone-500 mb-2">Email Address</label>
          <input type="email" name="email" required class="form-input" placeholder="admin@example.com" autocomplete="email">
        </div>
        <div>
          <label class="block text-xs font-medium uppercase tracking-wider text-stone-500 mb-2">Password</label>
          <div class="relative">
            <input type="password" name="password" id="password" required class="form-input pr-10" placeholder="••••••••" autocomplete="current-password">
            <button type="button" onclick="togglePwd()" class="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
              <i class="fas fa-eye text-sm" id="pwd-eye"></i>
            </button>
          </div>
        </div>
        <button type="submit" class="w-full py-3 bg-stone-900 text-white text-sm font-medium tracking-wide hover:bg-stone-800 transition-colors rounded mt-2">
          Sign In
        </button>
      </form>
      <p class="text-center text-xs text-stone-400 mt-5 font-light">Default: admin@interior.com / admin123</p>
    </div>
    <p class="text-center mt-6"><a href="/" class="text-stone-400 text-xs hover:text-stone-600 transition-colors"><i class="fas fa-arrow-left mr-1"></i>Back to website</a></p>
  </div>
  <script>
    function togglePwd() {
      const pwd = document.getElementById('password');
      const eye = document.getElementById('pwd-eye');
      if (pwd.type === 'password') { pwd.type = 'text'; eye.classList.replace('fa-eye', 'fa-eye-slash'); }
      else { pwd.type = 'password'; eye.classList.replace('fa-eye-slash', 'fa-eye'); }
    }
  </script>
</body>
</html>`
}

// ── Dashboard page ────────────────────────────────────────────────────────────

export function adminDashboardPage(user: any, stats: any, recentMessages: any[]): string {
  const content = `
  <!-- Stats -->
  <div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
    <div class="stat-card">
      <div class="stat-icon bg-blue-50"><i class="fas fa-layer-group text-blue-500"></i></div>
      <div><p class="text-2xl font-semibold text-stone-800">${stats.sections}</p><p class="text-xs text-stone-500 mt-0.5">Sections</p></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon bg-green-50"><i class="fas fa-check-circle text-green-500"></i></div>
      <div><p class="text-2xl font-semibold text-stone-800">${stats.published}</p><p class="text-xs text-stone-500 mt-0.5">Published</p></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon bg-amber-50"><i class="fas fa-folder-open text-amber-500"></i></div>
      <div><p class="text-2xl font-semibold text-stone-800">${stats.projects}</p><p class="text-xs text-stone-500 mt-0.5">Projects</p></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon bg-rose-50"><i class="fas fa-images text-rose-500"></i></div>
      <div><p class="text-2xl font-semibold text-stone-800">${stats.galleryImages}</p><p class="text-xs text-stone-500 mt-0.5">Gallery Images</p></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon bg-stone-100"><i class="fas fa-photo-video text-stone-500"></i></div>
      <div><p class="text-2xl font-semibold text-stone-800">${stats.images}</p><p class="text-xs text-stone-500 mt-0.5">Section Images</p></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon bg-purple-50"><i class="fas fa-envelope text-purple-500"></i></div>
      <div><p class="text-2xl font-semibold text-stone-800">${stats.unreadMessages}</p><p class="text-xs text-stone-500 mt-0.5">New Messages</p></div>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Quick actions -->
    <div class="card p-5">
      <h2 class="font-medium text-stone-800 mb-4 text-sm">Quick Actions</h2>
      <div class="space-y-2">
        <a href="/admin/sections/new" class="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition-colors text-sm text-stone-600 hover:text-stone-900">
          <div class="w-8 h-8 rounded bg-stone-100 flex items-center justify-center"><i class="fas fa-plus text-stone-600 text-xs"></i></div>
          New Section
        </a>
        <a href="/admin/projects/new" class="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition-colors text-sm text-stone-600 hover:text-stone-900">
          <div class="w-8 h-8 rounded bg-amber-50 flex items-center justify-center"><i class="fas fa-folder-plus text-amber-500 text-xs"></i></div>
          New Project
        </a>
        <a href="/admin/projects" class="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition-colors text-sm text-stone-600 hover:text-stone-900">
          <div class="w-8 h-8 rounded bg-stone-100 flex items-center justify-center"><i class="fas fa-folder-open text-stone-600 text-xs"></i></div>
          Manage Projects
        </a>
        <a href="/admin/gallery" class="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition-colors text-sm text-stone-600 hover:text-stone-900">
          <div class="w-8 h-8 rounded bg-stone-100 flex items-center justify-center"><i class="fas fa-images text-stone-600 text-xs"></i></div>
          Manage Gallery
        </a>
        <a href="/admin/messages" class="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition-colors text-sm text-stone-600 hover:text-stone-900">
          <div class="w-8 h-8 rounded bg-stone-100 flex items-center justify-center"><i class="fas fa-inbox text-stone-600 text-xs"></i></div>
          View Messages ${stats.unreadMessages > 0 ? `<span class="ml-auto bg-gold text-white text-xs rounded-full px-2 py-0.5">${stats.unreadMessages}</span>` : ''}
        </a>
        <a href="/" target="_blank" class="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition-colors text-sm text-stone-600 hover:text-stone-900">
          <div class="w-8 h-8 rounded bg-stone-100 flex items-center justify-center"><i class="fas fa-eye text-stone-600 text-xs"></i></div>
          Preview Website
        </a>
      </div>
    </div>

    <!-- Recent messages -->
    <div class="card p-5 lg:col-span-2">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-medium text-stone-800 text-sm">Recent Messages</h2>
        <a href="/admin/messages" class="text-xs text-gold hover:text-gold-dark">View all</a>
      </div>
      ${recentMessages.length === 0 ? `<p class="text-stone-400 text-sm text-center py-8">No messages yet</p>` : `
        <div class="space-y-3">
          ${recentMessages.map((msg: any) => `
            <div class="flex items-start gap-3 p-3 rounded-lg ${msg.is_read ? 'bg-stone-50' : 'bg-amber-50 border border-amber-100'}">
              <div class="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center flex-shrink-0">
                <i class="fas fa-user text-stone-400 text-xs"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-0.5">
                  <p class="font-medium text-stone-800 text-sm">${escapeHtml(msg.name as string)}</p>
                  ${!msg.is_read ? '<span class="badge badge-yellow text-xs">New</span>' : ''}
                </div>
                <p class="text-stone-500 text-xs truncate">${escapeHtml(msg.message as string)}</p>
                <p class="text-stone-400 text-xs mt-1">${new Date(msg.created_at as string).toLocaleDateString()}</p>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  </div>`

  return adminLayout('Dashboard', content, user)
}

// ── Sections list page ────────────────────────────────────────────────────────

export function adminSectionsPage(user: any, sections: any[]): string {
  const content = `
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <p class="text-stone-500 text-sm">${sections.length} section${sections.length !== 1 ? 's' : ''} total</p>
    <a href="/admin/sections/new" class="btn btn-primary"><i class="fas fa-plus text-xs"></i>New Section</a>
  </div>

  <div class="card overflow-hidden">
    <div class="table-header px-5 py-3 grid grid-cols-12 gap-3">
      <div class="col-span-1"></div>
      <div class="col-span-4">Section</div>
      <div class="col-span-2 hidden md:block">Type</div>
      <div class="col-span-2 hidden sm:block">Images</div>
      <div class="col-span-2">Status</div>
      <div class="col-span-1 text-right">Actions</div>
    </div>
    <div id="sections-list">
      ${sections.map((s: any) => `
        <div class="table-row px-5 py-3.5 grid grid-cols-12 gap-3 items-center" data-id="${s.id}" data-order="${s.display_order}">
          <div class="col-span-1">
            <div class="drag-handle" title="Drag to reorder"><i class="fas fa-grip-vertical text-stone-300"></i></div>
          </div>
          <div class="col-span-4 flex items-center gap-3 min-w-0">
            <div>
              <p class="font-medium text-stone-800 text-sm truncate">${escapeHtml(s.title as string)}</p>
              <p class="text-stone-400 text-xs mt-0.5">/${s.slug}</p>
            </div>
          </div>
          <div class="col-span-2 hidden md:block">
            <span class="badge badge-gray capitalize">${s.type}</span>
          </div>
          <div class="col-span-2 hidden sm:block">
            <span class="text-stone-500 text-sm"><i class="fas fa-images text-stone-300 mr-1 text-xs"></i>${s.image_count || 0}</span>
          </div>
          <div class="col-span-2">
            <button onclick="toggleStatus(${s.id}, '${s.status}')" class="badge ${s.status === 'published' ? 'badge-green' : s.status === 'draft' ? 'badge-yellow' : 'badge-gray'} cursor-pointer hover:opacity-80 transition-opacity" title="Click to toggle">
              <i class="fas fa-circle text-xs"></i>${s.status}
            </button>
          </div>
          <div class="col-span-1 flex justify-end gap-1">
            <div class="relative" id="menu-${s.id}">
              <button onclick="toggleMenu(${s.id})" class="p-1.5 rounded hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors">
                <i class="fas fa-ellipsis-v text-xs"></i>
              </button>
              <div id="dropdown-${s.id}" class="hidden absolute right-0 top-8 bg-white border border-stone-200 rounded-lg shadow-lg z-20 w-44 py-1">
                <a href="/admin/sections/${s.id}/images" class="flex items-center gap-2 px-4 py-2 text-sm text-stone-600 hover:bg-stone-50"><i class="fas fa-images w-4 text-stone-400"></i>Manage Images</a>
                <a href="/admin/sections/${s.id}/edit" class="flex items-center gap-2 px-4 py-2 text-sm text-stone-600 hover:bg-stone-50"><i class="fas fa-edit w-4 text-stone-400"></i>Edit Section</a>
                <button onclick="deleteSection(${s.id},'${escapeHtml(s.title as string)}')" class="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50"><i class="fas fa-trash w-4"></i>Delete</button>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
    ${sections.length === 0 ? `<div class="py-16 text-center text-stone-400"><i class="fas fa-layer-group text-3xl mb-3 block text-stone-200"></i>No sections yet. <a href="/admin/sections/new" class="text-gold hover:underline">Create your first section.</a></div>` : ''}
  </div>
  <p class="text-stone-400 text-xs mt-3"><i class="fas fa-info-circle mr-1"></i>Drag rows to reorder sections on the website</p>

  <script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
  <script>
    // Dropdown menus
    document.addEventListener('click', (e) => {
      document.querySelectorAll('[id^="dropdown-"]').forEach(d => {
        if (!d.previousElementSibling?.contains(e.target)) d.classList.add('hidden');
      });
    });
    function toggleMenu(id) {
      const d = document.getElementById('dropdown-' + id);
      const all = document.querySelectorAll('[id^="dropdown-"]');
      all.forEach(x => { if (x !== d) x.classList.add('hidden'); });
      d.classList.toggle('hidden');
      event.stopPropagation();
    }

    // Sortable drag-and-drop
    const list = document.getElementById('sections-list');
    if (list) {
      Sortable.create(list, {
        handle: '.drag-handle',
        animation: 150,
        ghostClass: 'sortable-ghost',
        onEnd: async () => {
          const rows = list.querySelectorAll('[data-id]');
          const order = Array.from(rows).map((r, i) => ({ id: parseInt(r.dataset.id), display_order: i + 1 }));
          const res = await apiCall('PUT', '/admin/api/sections/reorder', { order });
          if (res.success) showToast('Order saved'); else showToast('Failed to save order', false);
        }
      });
    }

    // Toggle status
    async function toggleStatus(id, currentStatus) {
      const next = currentStatus === 'published' ? 'draft' : 'published';
      const res = await apiCall('PUT', '/admin/api/sections/' + id + '/status', { status: next });
      if (res.success) { showToast('Status updated'); setTimeout(() => location.reload(), 500); }
      else showToast('Failed to update status', false);
    }

    // Delete section
    async function deleteSection(id, name) {
      if (!confirm('Delete section "' + name + '"? This will also remove all its images.')) return;
      const res = await apiCall('DELETE', '/admin/api/sections/' + id);
      if (res.success) { showToast('Section deleted'); setTimeout(() => location.reload(), 500); }
      else showToast('Failed to delete', false);
    }
  </script>`

  return adminLayout('Sections', content, user)
}

// ── Section edit page ─────────────────────────────────────────────────────────

export function adminSectionEditPage(user: any, section: any): string {
  const isEdit = section !== null
  const types = ['hero', 'about', 'services', 'portfolio', 'gallery', 'testimonials', 'contact', 'custom']
  const statuses = ['draft', 'published', 'hidden']

  const content = `
  <div class="flex items-center gap-3 mb-6">
    <a href="/admin/sections" class="btn btn-outline btn-sm"><i class="fas fa-arrow-left text-xs"></i>Back</a>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div class="lg:col-span-2">
      <div class="card p-6">
        <h2 class="font-medium text-stone-800 mb-5 text-sm uppercase tracking-wide">Section Content</h2>
        <form id="section-form" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="form-label">Title *</label>
              <input type="text" name="title" value="${escapeHtml(section?.title || '')}" required class="form-input" placeholder="Section title">
            </div>
            <div>
              <label class="form-label">Slug *</label>
              <input type="text" name="slug" value="${section?.slug || ''}" required class="form-input" placeholder="section-slug">
            </div>
          </div>
          <div>
            <label class="form-label">Subtitle</label>
            <input type="text" name="subtitle" value="${escapeHtml(section?.subtitle || '')}" class="form-input" placeholder="Optional subtitle or tagline">
          </div>
          <div>
            <label class="form-label">Description / Content</label>
            <textarea name="description" class="form-input" rows="5" placeholder="Section body text or description...">${escapeHtml(section?.description || '')}</textarea>
          </div>
          <div class="pt-2 border-t border-stone-100">
            <label class="form-label">SEO Meta Title</label>
            <input type="text" name="meta_title" value="${escapeHtml(section?.meta_title || '')}" class="form-input" placeholder="For search engines (optional)">
          </div>
          <div>
            <label class="form-label">SEO Meta Description</label>
            <textarea name="meta_description" class="form-input" rows="2" placeholder="For search engines (optional)">${escapeHtml(section?.meta_description || '')}</textarea>
          </div>
        </form>
      </div>
    </div>
    <div class="space-y-4">
      <div class="card p-5">
        <h2 class="font-medium text-stone-800 mb-4 text-sm uppercase tracking-wide">Settings</h2>
        <div class="space-y-4">
          <div>
            <label class="form-label">Section Type</label>
            <select name="type" id="section-type" class="form-input">
              ${types.map(t => `<option value="${t}" ${(section?.type || 'custom') === t ? 'selected' : ''} class="capitalize">${t.charAt(0).toUpperCase() + t.slice(1)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Status</label>
            <select name="status" id="section-status" class="form-input">
              ${statuses.map(s => `<option value="${s}" ${(section?.status || 'draft') === s ? 'selected' : ''} class="capitalize">${s.charAt(0).toUpperCase() + s.slice(1)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>
      <div class="card p-5 space-y-2">
        <button onclick="saveSection()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-save text-xs"></i>${isEdit ? 'Save Changes' : 'Create Section'}
        </button>
        ${isEdit ? `
          <a href="/admin/sections/${section.id}/images" class="btn btn-outline w-full justify-center">
            <i class="fas fa-images text-xs"></i>Manage Images
          </a>
          <button onclick="saveSection('published')" class="btn btn-success w-full justify-center">
            <i class="fas fa-globe text-xs"></i>Save & Publish
          </button>
        ` : ''}
      </div>
      ${isEdit ? `
        <div class="card p-5">
          <p class="text-xs text-stone-400">Created: ${new Date(section.created_at as string).toLocaleDateString()}</p>
          <p class="text-xs text-stone-400 mt-1">Updated: ${new Date(section.updated_at as string).toLocaleDateString()}</p>
        </div>
      ` : ''}
    </div>
  </div>

  <script>
    // Auto-generate slug from title
    const titleInput = document.querySelector('input[name="title"]');
    const slugInput = document.querySelector('input[name="slug"]');
    ${!isEdit ? `
    titleInput.addEventListener('input', () => {
      slugInput.value = titleInput.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    });` : ''}

    async function saveSection(forceStatus) {
      const form = document.getElementById('section-form');
      const data = {
        title: form.querySelector('[name=title]').value,
        slug: form.querySelector('[name=slug]').value,
        subtitle: form.querySelector('[name=subtitle]').value,
        description: form.querySelector('[name=description]').value,
        type: document.getElementById('section-type').value,
        status: forceStatus || document.getElementById('section-status').value,
        meta_title: form.querySelector('[name=meta_title]').value,
        meta_description: form.querySelector('[name=meta_description]').value,
      };
      if (!data.title || !data.slug) { showToast('Title and slug are required', false); return; }
      
      const url = ${isEdit ? `'/admin/api/sections/${section.id}'` : `'/admin/api/sections'`};
      const method = ${isEdit ? `'PUT'` : `'POST'`};
      const res = await apiCall(method, url, data);
      
      if (res.success) {
        showToast('${isEdit ? 'Section updated' : 'Section created'}');
        setTimeout(() => window.location.href = '/admin/sections', 700);
      } else {
        showToast(res.error || 'Failed to save', false);
      }
    }
  </script>`

  return adminLayout(isEdit ? 'Edit Section' : 'New Section', content, user)
}

// ── Image management page ─────────────────────────────────────────────────────

export function adminImagesPage(user: any, section: any, images: any[]): string {
  const content = `
  <div class="flex items-center gap-3 mb-6">
    <a href="/admin/sections" class="btn btn-outline btn-sm"><i class="fas fa-arrow-left text-xs"></i>Sections</a>
    <span class="text-stone-400 text-sm">/</span>
    <span class="text-stone-600 text-sm">${escapeHtml(section.title as string)}</span>
  </div>

  <!-- Upload zone -->
  <div class="card p-5 mb-6">
    <h2 class="font-medium text-stone-800 mb-4 text-sm uppercase tracking-wide">Add Images</h2>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div>
        <label class="form-label">Image URL</label>
        <div class="flex gap-2">
          <input type="url" id="new-image-url" class="form-input flex-1" placeholder="https://example.com/image.jpg">
          <button onclick="previewImage()" class="btn btn-outline btn-sm whitespace-nowrap"><i class="fas fa-eye text-xs"></i>Preview</button>
        </div>
        <div id="image-preview" class="mt-3 hidden">
          <img id="preview-img" src="" alt="Preview" class="w-full h-48 object-cover rounded-lg border border-stone-200">
        </div>
      </div>
      <div class="space-y-3">
        <div>
          <label class="form-label">Caption</label>
          <input type="text" id="new-caption" class="form-input" placeholder="Optional caption">
        </div>
        <div>
          <label class="form-label">Alt Text (SEO)</label>
          <input type="text" id="new-alt" class="form-input" placeholder="Describe the image for accessibility">
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="new-featured" class="rounded">
          <label for="new-featured" class="text-sm text-stone-600">Mark as featured image</label>
        </div>
        <button onclick="addImage()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-plus text-xs"></i>Add Image
        </button>
      </div>
    </div>
  </div>

  <!-- Images grid -->
  <div class="card p-5">
    <div class="flex items-center justify-between mb-4">
      <h2 class="font-medium text-stone-800 text-sm uppercase tracking-wide">${images.length} Image${images.length !== 1 ? 's' : ''}</h2>
      ${images.length > 1 ? '<p class="text-xs text-stone-400"><i class="fas fa-grip-dots mr-1"></i>Drag to reorder</p>' : ''}
    </div>
    <div id="images-grid" class="img-grid">
      ${images.map((img: any) => `
        <div class="img-card" data-id="${img.id}" data-order="${img.display_order}">
          <div class="relative group">
            <img src="${img.image_url}" alt="${escapeHtml(img.alt_text || img.caption || '')}" 
                 onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22120%22><rect fill=%22%23f5f5f4%22 width=%22100%25%22 height=%22100%25%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%23a8a29e%22 font-size=%2212%22>No Image</text></svg>'">
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <button onclick="editImage(${img.id},'${escapeHtml(img.caption || '')}','${escapeHtml(img.alt_text || '')}',${img.is_featured})" 
                      class="p-2 bg-white rounded-full hover:bg-stone-100 transition-colors" title="Edit">
                <i class="fas fa-pencil text-stone-700 text-xs"></i>
              </button>
              <button onclick="deleteImage(${img.id})" 
                      class="p-2 bg-white rounded-full hover:bg-red-50 transition-colors" title="Delete">
                <i class="fas fa-trash text-red-500 text-xs"></i>
              </button>
            </div>
            ${img.is_featured ? `<div class="absolute top-2 left-2 bg-gold text-white text-xs px-2 py-0.5 rounded-full">Featured</div>` : ''}
          </div>
          <div class="img-card-body">
            <p class="text-stone-600 text-xs truncate">${escapeHtml(img.caption || '—')}</p>
            <p class="text-stone-400 text-xs truncate mt-0.5">${escapeHtml(img.alt_text || '')}</p>
          </div>
          <div class="drag-handle px-3 pb-2 flex items-center gap-1 text-stone-300">
            <i class="fas fa-grip-horizontal text-xs"></i>
            <span class="text-xs">Drag</span>
          </div>
        </div>
      `).join('')}
    </div>
    ${images.length === 0 ? `<div class="py-12 text-center text-stone-400"><i class="fas fa-images text-3xl block mb-3 text-stone-200"></i>No images yet. Add your first image above.</div>` : ''}
  </div>

  <!-- Edit Image Modal -->
  <div id="edit-modal" class="modal-overlay" onclick="closeModal()">
    <div class="modal p-6" onclick="event.stopPropagation()">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-medium text-stone-800">Edit Image</h3>
        <button onclick="closeModal()" class="text-stone-400 hover:text-stone-600"><i class="fas fa-times"></i></button>
      </div>
      <input type="hidden" id="edit-image-id">
      <div class="space-y-4">
        <div>
          <label class="form-label">Caption</label>
          <input type="text" id="edit-caption" class="form-input" placeholder="Optional caption">
        </div>
        <div>
          <label class="form-label">Alt Text (SEO)</label>
          <input type="text" id="edit-alt" class="form-input" placeholder="Describe the image">
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="edit-featured" class="rounded">
          <label for="edit-featured" class="text-sm text-stone-600">Mark as featured image</label>
        </div>
        <button onclick="saveImageEdit()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-save text-xs"></i>Save Changes
        </button>
      </div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
  <script>
    const sectionId = ${section.id};

    // Preview image
    function previewImage() {
      const url = document.getElementById('new-image-url').value;
      if (!url) return;
      const preview = document.getElementById('image-preview');
      const img = document.getElementById('preview-img');
      img.src = url;
      preview.classList.remove('hidden');
    }

    // Add image
    async function addImage() {
      const url = document.getElementById('new-image-url').value;
      if (!url) { showToast('Please enter an image URL', false); return; }
      const data = {
        image_url: url,
        caption: document.getElementById('new-caption').value,
        alt_text: document.getElementById('new-alt').value,
        is_featured: document.getElementById('new-featured').checked
      };
      const res = await apiCall('POST', '/admin/api/sections/' + sectionId + '/images', data);
      if (res.success) {
        showToast('Image added');
        setTimeout(() => location.reload(), 600);
      } else showToast(res.error || 'Failed to add image', false);
    }

    // Edit modal
    function editImage(id, caption, alt, featured) {
      document.getElementById('edit-image-id').value = id;
      document.getElementById('edit-caption').value = caption;
      document.getElementById('edit-alt').value = alt;
      document.getElementById('edit-featured').checked = featured == 1 || featured === true;
      document.getElementById('edit-modal').classList.add('open');
    }
    function closeModal() { document.getElementById('edit-modal').classList.remove('open'); }
    async function saveImageEdit() {
      const id = document.getElementById('edit-image-id').value;
      const data = {
        caption: document.getElementById('edit-caption').value,
        alt_text: document.getElementById('edit-alt').value,
        is_featured: document.getElementById('edit-featured').checked
      };
      const res = await apiCall('PUT', '/admin/api/images/' + id, data);
      if (res.success) { showToast('Image updated'); closeModal(); setTimeout(() => location.reload(), 600); }
      else showToast('Failed to update', false);
    }

    // Delete image
    async function deleteImage(id) {
      if (!confirm('Delete this image?')) return;
      const res = await apiCall('DELETE', '/admin/api/images/' + id);
      if (res.success) { showToast('Image deleted'); setTimeout(() => location.reload(), 500); }
      else showToast('Failed to delete', false);
    }

    // Drag reorder
    const grid = document.getElementById('images-grid');
    if (grid) {
      Sortable.create(grid, {
        animation: 150,
        ghostClass: 'sortable-ghost',
        handle: '.drag-handle',
        onEnd: async () => {
          const cards = grid.querySelectorAll('[data-id]');
          const order = Array.from(cards).map((c, i) => ({ id: parseInt(c.dataset.id), display_order: i + 1 }));
          const res = await apiCall('PUT', '/admin/api/sections/' + sectionId + '/images/reorder', { order });
          if (res.success) showToast('Order saved'); else showToast('Failed to reorder', false);
        }
      });
    }
  </script>`

  return adminLayout('Images', content, user)
}

// ── Messages page ─────────────────────────────────────────────────────────────

export function adminMessagesPage(user: any, messages: any[]): string {
  const content = `
  <div class="flex items-center justify-between mb-6">
    <p class="text-stone-500 text-sm">${messages.length} message${messages.length !== 1 ? 's' : ''}</p>
  </div>

  <div class="card overflow-hidden">
    ${messages.length === 0 ? `<div class="py-20 text-center text-stone-400"><i class="fas fa-inbox text-4xl block mb-3 text-stone-200"></i><p>No messages yet</p></div>` : `
      <div class="divide-y divide-stone-100">
        ${messages.map((msg: any) => `
          <div id="msg-${msg.id}" class="p-5 ${msg.is_read ? '' : 'bg-amber-50'}">
            <div class="flex flex-col sm:flex-row sm:items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                <i class="fas fa-user text-stone-400 text-sm"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-3 mb-1">
                  <p class="font-medium text-stone-800 text-sm">${escapeHtml(msg.name as string)}</p>
                  ${!msg.is_read ? '<span class="badge badge-yellow">New</span>' : ''}
                  <p class="text-stone-400 text-xs">${new Date(msg.created_at as string).toLocaleString()}</p>
                </div>
                <p class="text-stone-500 text-sm">${escapeHtml(msg.email as string)}${msg.phone ? ` · ${escapeHtml(msg.phone as string)}` : ''}</p>
                <p class="text-stone-700 text-sm mt-2 leading-relaxed">${escapeHtml(msg.message as string)}</p>
              </div>
              <div class="flex gap-2 flex-shrink-0">
                ${!msg.is_read ? `<button onclick="markRead(${msg.id})" class="btn btn-outline btn-sm"><i class="fas fa-check text-xs"></i>Mark Read</button>` : ''}
                <a href="mailto:${msg.email}" class="btn btn-outline btn-sm"><i class="fas fa-reply text-xs"></i>Reply</a>
                <button onclick="deleteMsg(${msg.id})" class="btn btn-danger btn-sm"><i class="fas fa-trash text-xs"></i></button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `}
  </div>

  <script>
    async function markRead(id) {
      const res = await apiCall('PUT', '/admin/api/messages/' + id + '/read');
      if (res.success) {
        const el = document.getElementById('msg-' + id);
        el.classList.remove('bg-amber-50');
        el.querySelector('.badge-yellow')?.remove();
        el.querySelector('[onclick*="markRead"]')?.remove();
        showToast('Marked as read');
      }
    }
    async function deleteMsg(id) {
      if (!confirm('Delete this message?')) return;
      const res = await apiCall('DELETE', '/admin/api/messages/' + id);
      if (res.success) {
        document.getElementById('msg-' + id).remove();
        showToast('Message deleted');
      }
    }
  </script>`

  return adminLayout('Messages', content, user)
}

// ── Settings page ─────────────────────────────────────────────────────────────

export function adminSettingsPage(user: any, settings: Record<string, string>): string {
  const content = `
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Company info -->
    <div class="lg:col-span-2 space-y-5">
      <div class="card p-6">
        <h2 class="font-medium text-stone-800 mb-5 text-sm uppercase tracking-wide">Company Information</h2>
        <div class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="form-label">Company Name</label>
              <input type="text" data-key="company_name" value="${escapeHtml(settings.company_name || '')}" class="form-input setting-field">
            </div>
            <div>
              <label class="form-label">Tagline</label>
              <input type="text" data-key="company_tagline" value="${escapeHtml(settings.company_tagline || '')}" class="form-input setting-field">
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="form-label">Email</label>
              <input type="email" data-key="company_email" value="${escapeHtml(settings.company_email || '')}" class="form-input setting-field">
            </div>
            <div>
              <label class="form-label">Phone</label>
              <input type="tel" data-key="company_phone" value="${escapeHtml(settings.company_phone || '')}" class="form-input setting-field">
            </div>
          </div>
          <div>
            <label class="form-label">Address</label>
            <input type="text" data-key="company_address" value="${escapeHtml(settings.company_address || '')}" class="form-input setting-field">
          </div>
        </div>
      </div>

      <div class="card p-6">
        <h2 class="font-medium text-stone-800 mb-5 text-sm uppercase tracking-wide">Hero Section</h2>
        <div class="space-y-4">
          <div>
            <label class="form-label">Hero Title</label>
            <input type="text" data-key="hero_title" value="${escapeHtml(settings.hero_title || '')}" class="form-input setting-field">
          </div>
          <div>
            <label class="form-label">Hero Subtitle</label>
            <textarea data-key="hero_subtitle" class="form-input setting-field" rows="3">${escapeHtml(settings.hero_subtitle || '')}</textarea>
          </div>
        </div>
      </div>

      <div class="card p-6">
        <h2 class="font-medium text-stone-800 mb-5 text-sm uppercase tracking-wide">Social Media</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="form-label"><i class="fab fa-instagram text-stone-400 mr-1"></i>Instagram URL</label>
            <input type="url" data-key="instagram_url" value="${escapeHtml(settings.instagram_url || '')}" class="form-input setting-field" placeholder="https://instagram.com/...">
          </div>
          <div>
            <label class="form-label"><i class="fab fa-facebook text-stone-400 mr-1"></i>Facebook URL</label>
            <input type="url" data-key="facebook_url" value="${escapeHtml(settings.facebook_url || '')}" class="form-input setting-field" placeholder="https://facebook.com/...">
          </div>
          <div>
            <label class="form-label"><i class="fab fa-pinterest text-stone-400 mr-1"></i>Pinterest URL</label>
            <input type="url" data-key="pinterest_url" value="${escapeHtml(settings.pinterest_url || '')}" class="form-input setting-field" placeholder="https://pinterest.com/...">
          </div>
          <div>
            <label class="form-label"><i class="fab fa-linkedin text-stone-400 mr-1"></i>LinkedIn URL</label>
            <input type="url" data-key="linkedin_url" value="${escapeHtml(settings.linkedin_url || '')}" class="form-input setting-field" placeholder="https://linkedin.com/...">
          </div>
        </div>
      </div>

      <div class="card p-6">
        <h2 class="font-medium text-stone-800 mb-5 text-sm uppercase tracking-wide">Footer</h2>
        <div>
          <label class="form-label">Footer Text</label>
          <input type="text" data-key="footer_text" value="${escapeHtml(settings.footer_text || '')}" class="form-input setting-field">
        </div>
      </div>
    </div>

    <div class="space-y-5">
      <div class="card p-5">
        <button onclick="saveSettings()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-save text-xs"></i>Save All Settings
        </button>
      </div>

      <!-- Change password -->
      <div class="card p-5">
        <h2 class="font-medium text-stone-800 mb-4 text-sm uppercase tracking-wide">Change Password</h2>
        <div class="space-y-3">
          <div>
            <label class="form-label">Current Password</label>
            <input type="password" id="current-pwd" class="form-input" placeholder="••••••••">
          </div>
          <div>
            <label class="form-label">New Password</label>
            <input type="password" id="new-pwd" class="form-input" placeholder="••••••••">
          </div>
          <div>
            <label class="form-label">Confirm New Password</label>
            <input type="password" id="confirm-pwd" class="form-input" placeholder="••••••••">
          </div>
          <button onclick="changePassword()" class="btn btn-outline w-full justify-center">
            <i class="fas fa-key text-xs"></i>Update Password
          </button>
        </div>
      </div>
    </div>
  </div>

  <script>
    async function saveSettings() {
      const fields = document.querySelectorAll('.setting-field');
      const data = {};
      fields.forEach(f => { data[f.dataset.key] = f.value; });
      const res = await apiCall('POST', '/admin/api/settings', data);
      if (res.success) showToast('Settings saved successfully');
      else showToast(res.error || 'Failed to save settings', false);
    }

    async function changePassword() {
      const current = document.getElementById('current-pwd').value;
      const newPwd = document.getElementById('new-pwd').value;
      const confirm = document.getElementById('confirm-pwd').value;
      if (!current || !newPwd) { showToast('Please fill in all fields', false); return; }
      if (newPwd !== confirm) { showToast('New passwords do not match', false); return; }
      if (newPwd.length < 6) { showToast('Password must be at least 6 characters', false); return; }
      const res = await apiCall('POST', '/admin/api/change-password', { current_password: current, new_password: newPwd });
      if (res.success) {
        showToast('Password updated successfully');
        document.getElementById('current-pwd').value = '';
        document.getElementById('new-pwd').value = '';
        document.getElementById('confirm-pwd').value = '';
      } else showToast(res.error || 'Failed to update password', false);
    }
  </script>`

  return adminLayout('Settings', content, user)
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function escapeHtml(str: string): string {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}
