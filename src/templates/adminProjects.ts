import { adminLayout } from './admin'

function esc(str: any): string {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

// ── Projects list page ────────────────────────────────────────────────────────

export function adminProjectsPage(user: any, projects: any[]): string {
  const categories = [...new Set(projects.map((p: any) => p.category))].filter(Boolean)

  const content = `
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
      <p class="text-stone-500 text-sm">${projects.length} project${projects.length !== 1 ? 's' : ''}</p>
    </div>
    <a href="/admin/projects/new" class="btn btn-primary"><i class="fas fa-plus text-xs"></i>New Project</a>
  </div>

  <!-- Filter bar -->
  ${categories.length > 1 ? `
  <div class="flex gap-2 flex-wrap mb-5">
    <button onclick="filterCat('all')" class="filter-btn active btn btn-sm btn-outline" data-cat="all">All</button>
    ${categories.map((cat: string) => `<button onclick="filterCat('${esc(cat)}')" class="filter-btn btn btn-sm btn-outline" data-cat="${esc(cat)}">${esc(cat)}</button>`).join('')}
  </div>` : ''}

  <!-- Projects grid -->
  <div id="projects-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
    ${projects.map((p: any) => `
      <div class="project-card card overflow-hidden" data-cat="${esc(p.category)}">
        <div class="relative">
          <img src="${esc(p.cover_url || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=60')}"
               alt="${esc(p.title)}"
               class="w-full h-44 object-cover"
               onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22176%22><rect fill=%22%23f5f5f4%22 width=%22100%25%22 height=%22100%25%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%23a8a29e%22 font-size=%2214%22>No Image</text></svg>'">
          <div class="absolute top-2 left-2 flex gap-1.5">
            <span class="badge ${p.status === 'published' ? 'badge-green' : 'badge-yellow'}">${esc(p.status)}</span>
            ${p.is_featured ? '<span class="badge" style="background:#fef3c7;color:#92400e;"><i class="fas fa-star text-xs"></i>Featured</span>' : ''}
          </div>
          <div class="absolute top-2 right-2">
            <span class="bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <i class="fas fa-images text-xs"></i>${p.image_count || 0}
            </span>
          </div>
        </div>
        <div class="p-4">
          <h3 class="font-medium text-stone-800 text-sm leading-snug mb-1">${esc(p.title)}</h3>
          <div class="flex flex-wrap gap-3 text-xs text-stone-400 mb-3">
            <span class="flex items-center gap-1"><i class="fas fa-tag"></i>${esc(p.category)}</span>
            ${p.location ? `<span class="flex items-center gap-1"><i class="fas fa-map-marker-alt"></i>${esc(p.location)}</span>` : ''}
            ${p.year ? `<span class="flex items-center gap-1"><i class="fas fa-calendar"></i>${esc(p.year)}</span>` : ''}
          </div>
          ${p.short_desc ? `<p class="text-stone-500 text-xs leading-relaxed mb-3 line-clamp-2">${esc(p.short_desc)}</p>` : ''}
          <div class="flex gap-2 pt-2 border-t border-stone-100">
            <a href="/admin/projects/${p.id}/images" class="btn btn-sm btn-gold flex-1 justify-center">
              <i class="fas fa-images text-xs"></i>Images
            </a>
            <a href="/admin/projects/${p.id}/edit" class="btn btn-sm btn-outline">
              <i class="fas fa-edit text-xs"></i>Edit
            </a>
            <button onclick="deleteProject(${p.id}, '${esc(p.title)}')" class="btn btn-sm btn-danger px-2">
              <i class="fas fa-trash text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('')}
  </div>

  ${projects.length === 0 ? `
    <div class="card py-20 text-center text-stone-400">
      <i class="fas fa-folder-open text-4xl block mb-3 text-stone-200"></i>
      <p class="mb-3">No projects yet.</p>
      <a href="/admin/projects/new" class="btn btn-primary"><i class="fas fa-plus text-xs"></i>Create First Project</a>
    </div>
  ` : ''}

  <style>
    .line-clamp-2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
    .filter-btn.active{background:#1c1917;color:#fff;border-color:#1c1917;}
  </style>

  <script>
    function filterCat(cat) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
      document.querySelectorAll('.project-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    }
    async function deleteProject(id, title) {
      if (!confirm('Delete project "' + title + '"? All images will also be removed.')) return;
      const res = await apiCall('DELETE', '/admin/api/projects/' + id);
      if (res.success) { showToast('Project deleted'); setTimeout(() => location.reload(), 500); }
      else showToast(res.error || 'Failed to delete', false);
    }
  </script>`

  return adminLayout('Projects', content, user)
}

// ── Project edit/create page ──────────────────────────────────────────────────

export function adminProjectEditPage(user: any, project: any): string {
  const isEdit = project !== null
  const categories = ['Residential', 'Commercial', 'Hospitality', 'Office', 'Retail', 'Other']
  const statuses = ['published', 'draft']

  const content = `
  <div class="flex items-center gap-3 mb-6">
    <a href="/admin/projects" class="btn btn-outline btn-sm"><i class="fas fa-arrow-left text-xs"></i>Projects</a>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div class="lg:col-span-2 space-y-5">
      <div class="card p-6">
        <h2 class="font-medium text-stone-800 mb-5 text-sm uppercase tracking-wide">Project Details</h2>
        <div class="space-y-4">
          <div>
            <label class="form-label">Project Title *</label>
            <input type="text" id="f-title" value="${esc(project?.title || '')}" class="form-input" placeholder="e.g. The Hudson Penthouse">
          </div>
          <div>
            <label class="form-label">Slug *</label>
            <div class="flex gap-2 items-center">
              <span class="text-stone-400 text-sm">/projects/</span>
              <input type="text" id="f-slug" value="${esc(project?.slug || '')}" class="form-input flex-1" placeholder="hudson-penthouse">
            </div>
          </div>
          <div>
            <label class="form-label">Short Description <span class="text-stone-400 font-normal normal-case tracking-normal">(shown on project cards)</span></label>
            <input type="text" id="f-short-desc" value="${esc(project?.short_desc || '')}" class="form-input" placeholder="One-line summary of the project">
          </div>
          <div>
            <label class="form-label">Full Description <span class="text-stone-400 font-normal normal-case tracking-normal">(shown on detail view)</span></label>
            <textarea id="f-description" class="form-input" rows="5" placeholder="Detailed description of the project...">${esc(project?.description || '')}</textarea>
          </div>
        </div>
      </div>

      <div class="card p-6">
        <h2 class="font-medium text-stone-800 mb-5 text-sm uppercase tracking-wide">Project Info</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="form-label">Category</label>
            <select id="f-category" class="form-input">
              ${categories.map(c => `<option value="${c}" ${(project?.category || 'Residential') === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Location</label>
            <input type="text" id="f-location" value="${esc(project?.location || '')}" class="form-input" placeholder="e.g. New York, NY">
          </div>
          <div>
            <label class="form-label">Year</label>
            <input type="text" id="f-year" value="${esc(project?.year || '')}" class="form-input" placeholder="e.g. 2024">
          </div>
        </div>
      </div>
    </div>

    <div class="space-y-4">
      <div class="card p-5">
        <h2 class="font-medium text-stone-800 mb-4 text-sm uppercase tracking-wide">Publish</h2>
        <div class="space-y-3">
          <div>
            <label class="form-label">Status</label>
            <select id="f-status" class="form-input">
              ${statuses.map(s => `<option value="${s}" ${(project?.status || 'published') === s ? 'selected' : ''}>${s.charAt(0).toUpperCase() + s.slice(1)}</option>`).join('')}
            </select>
          </div>
          <div class="flex items-center gap-2 pt-1">
            <input type="checkbox" id="f-featured" class="rounded" ${project?.is_featured ? 'checked' : ''}>
            <label for="f-featured" class="text-sm text-stone-600">Featured project</label>
          </div>
        </div>
      </div>

      <div class="card p-5 space-y-2">
        <button onclick="saveProject()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-save text-xs"></i>${isEdit ? 'Save Changes' : 'Create Project'}
        </button>
        ${isEdit ? `
          <a href="/admin/projects/${project.id}/images" class="btn btn-gold w-full justify-center">
            <i class="fas fa-images text-xs"></i>Manage Images (${project.image_count || 0})
          </a>
        ` : ''}
      </div>

      ${isEdit ? `
        <div class="card p-4">
          <p class="text-xs text-stone-400">Created: ${new Date(project.created_at as string).toLocaleDateString()}</p>
          <p class="text-xs text-stone-400 mt-1">Updated: ${new Date(project.updated_at as string).toLocaleDateString()}</p>
        </div>
      ` : ''}
    </div>
  </div>

  <script>
    ${!isEdit ? `
    document.getElementById('f-title').addEventListener('input', function() {
      document.getElementById('f-slug').value = this.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    });` : ''}

    async function saveProject() {
      const data = {
        title: document.getElementById('f-title').value.trim(),
        slug: document.getElementById('f-slug').value.trim(),
        short_desc: document.getElementById('f-short-desc').value.trim(),
        description: document.getElementById('f-description').value.trim(),
        category: document.getElementById('f-category').value,
        location: document.getElementById('f-location').value.trim(),
        year: document.getElementById('f-year').value.trim(),
        status: document.getElementById('f-status').value,
        is_featured: document.getElementById('f-featured').checked ? 1 : 0,
      };
      if (!data.title || !data.slug) { showToast('Title and slug are required', false); return; }
      const url = ${isEdit ? `'/admin/api/projects/${project.id}'` : `'/admin/api/projects'`};
      const method = ${isEdit ? `'PUT'` : `'POST'`};
      const res = await apiCall(method, url, data);
      if (res.success) {
        showToast('${isEdit ? 'Project updated' : 'Project created'}');
        setTimeout(() => {
          ${isEdit ? `window.location.href = '/admin/projects';` : `window.location.href = '/admin/projects/' + res.id + '/images';`}
        }, 600);
      } else showToast(res.error || 'Failed to save', false);
    }
  </script>`

  return adminLayout(isEdit ? 'Edit Project' : 'New Project', content, user)
}

// ── Project images page ───────────────────────────────────────────────────────

export function adminProjectImagesPage(user: any, project: any, images: any[]): string {
  const coverImage = images.find((i: any) => i.is_cover)

  const content = `
  <div class="flex items-center gap-3 mb-2">
    <a href="/admin/projects" class="btn btn-outline btn-sm"><i class="fas fa-arrow-left text-xs"></i>Projects</a>
    <span class="text-stone-400 text-sm">/</span>
    <span class="text-stone-700 text-sm font-medium">${esc(project.title)}</span>
    <a href="/admin/projects/${project.id}/edit" class="btn btn-outline btn-sm ml-auto"><i class="fas fa-edit text-xs"></i>Edit Details</a>
  </div>

  <!-- Project summary strip -->
  <div class="card p-4 mb-6 flex flex-wrap items-center gap-4">
    ${coverImage ? `<img src="${esc(coverImage.image_url)}" alt="Cover" class="w-16 h-12 object-cover rounded">` : '<div class="w-16 h-12 bg-stone-100 rounded flex items-center justify-center"><i class="fas fa-image text-stone-300"></i></div>'}
    <div>
      <p class="font-medium text-stone-800">${esc(project.title)}</p>
      <p class="text-xs text-stone-400">${esc(project.category)}${project.location ? ' · ' + esc(project.location) : ''}${project.year ? ' · ' + esc(project.year) : ''}</p>
    </div>
    <span class="badge ${project.status === 'published' ? 'badge-green' : 'badge-yellow'} ml-auto">${esc(project.status)}</span>
  </div>

  <!-- Add image panel -->
  <div class="card p-5 mb-6">
    <h2 class="font-medium text-stone-800 mb-4 text-sm uppercase tracking-wide flex items-center gap-2">
      <i class="fas fa-plus-circle text-gold"></i>Add New Image
    </h2>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div>
        <label class="form-label">Image URL *</label>
        <div class="flex gap-2">
          <input type="url" id="new-url" class="form-input flex-1" placeholder="https://example.com/image.jpg">
          <button onclick="previewNewImg()" class="btn btn-outline btn-sm whitespace-nowrap"><i class="fas fa-eye text-xs"></i>Preview</button>
        </div>
        <div id="new-preview" class="mt-3 hidden">
          <img id="new-preview-img" src="" alt="Preview" class="w-full h-48 object-cover rounded-lg border border-stone-200">
        </div>
      </div>
      <div class="space-y-3">
        <div>
          <label class="form-label">Caption</label>
          <input type="text" id="new-caption" class="form-input" placeholder="e.g. Main Living Area">
        </div>
        <div>
          <label class="form-label">Alt Text <span class="text-stone-400 font-normal normal-case">(SEO)</span></label>
          <input type="text" id="new-alt" class="form-input" placeholder="Describe the image">
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="new-cover" class="rounded">
          <label for="new-cover" class="text-sm text-stone-600">Set as cover image <span class="text-stone-400">(shown on project card)</span></label>
        </div>
        <button onclick="addProjectImage()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-plus text-xs"></i>Add Image
        </button>
      </div>
    </div>
  </div>

  <!-- Images grid -->
  <div class="card p-5">
    <div class="flex items-center justify-between mb-4">
      <h2 class="font-medium text-stone-800 text-sm uppercase tracking-wide">
        <i class="fas fa-images text-stone-400 mr-2"></i>${images.length} Image${images.length !== 1 ? 's' : ''}
      </h2>
      ${images.length > 1 ? '<p class="text-xs text-stone-400 flex items-center gap-1"><i class="fas fa-grip-dots"></i>Drag to reorder</p>' : ''}
    </div>

    <div id="proj-img-grid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      ${images.map((img: any) => `
        <div class="img-card group relative" data-id="${img.id}">
          <div class="relative overflow-hidden rounded-t-lg">
            <img src="${esc(img.image_url)}" alt="${esc(img.alt_text || img.caption || '')}" class="w-full h-36 object-cover"
                 onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22144%22><rect fill=%22%23f5f5f4%22 width=%22100%25%22 height=%22100%25%22/></svg>'">
            ${img.is_cover ? `<div class="absolute top-2 left-2 bg-gold text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1"><i class="fas fa-star text-xs"></i>Cover</div>` : ''}
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <button onclick="openEditImgModal(${img.id}, '${esc(img.caption || '')}', '${esc(img.alt_text || '')}', ${img.is_cover})"
                      class="p-2 bg-white rounded-full hover:bg-gold hover:text-white transition-colors" title="Edit">
                <i class="fas fa-pencil text-xs"></i>
              </button>
              <button onclick="setCover(${img.id})"
                      class="p-2 bg-white rounded-full hover:bg-gold hover:text-white transition-colors" title="Set as cover">
                <i class="fas fa-star text-xs"></i>
              </button>
              <button onclick="deleteProjectImg(${img.id})"
                      class="p-2 bg-white rounded-full hover:bg-red-500 hover:text-white transition-colors" title="Delete">
                <i class="fas fa-trash text-xs"></i>
              </button>
            </div>
          </div>
          <div class="p-2">
            <p class="text-xs text-stone-600 truncate font-medium">${esc(img.caption || '—')}</p>
            <p class="text-xs text-stone-400 truncate">${esc(img.alt_text || '')}</p>
          </div>
          <div class="drag-handle flex items-center gap-1 px-2 pb-2 text-stone-300 cursor-grab">
            <i class="fas fa-grip-horizontal text-xs"></i>
            <span class="text-xs">Drag to reorder</span>
          </div>
        </div>
      `).join('')}
    </div>

    ${images.length === 0 ? `
      <div class="py-12 text-center text-stone-400">
        <i class="fas fa-photo-video text-4xl block mb-3 text-stone-200"></i>
        <p>No images yet. Add the first image above.</p>
      </div>
    ` : ''}
  </div>

  <!-- Edit Image Modal -->
  <div id="edit-img-modal" class="modal-overlay" onclick="closeEditModal()">
    <div class="modal p-6" onclick="event.stopPropagation()">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-medium text-stone-800">Edit Image</h3>
        <button onclick="closeEditModal()" class="text-stone-400 hover:text-stone-600 text-lg"><i class="fas fa-times"></i></button>
      </div>
      <input type="hidden" id="edit-img-id">
      <div class="space-y-4">
        <div>
          <label class="form-label">Caption</label>
          <input type="text" id="edit-img-caption" class="form-input" placeholder="e.g. Main Living Area">
        </div>
        <div>
          <label class="form-label">Alt Text (SEO)</label>
          <input type="text" id="edit-img-alt" class="form-input" placeholder="Describe the image">
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="edit-img-cover" class="rounded">
          <label for="edit-img-cover" class="text-sm text-stone-600">Set as cover image</label>
        </div>
        <button onclick="saveImgEdit()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-save text-xs"></i>Save Changes
        </button>
      </div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
  <script>
    const projectId = ${project.id};

    function previewNewImg() {
      const url = document.getElementById('new-url').value;
      if (!url) return;
      document.getElementById('new-preview-img').src = url;
      document.getElementById('new-preview').classList.remove('hidden');
    }

    async function addProjectImage() {
      const url = document.getElementById('new-url').value.trim();
      if (!url) { showToast('Please enter an image URL', false); return; }
      const res = await apiCall('POST', '/admin/api/projects/' + projectId + '/images', {
        image_url: url,
        caption: document.getElementById('new-caption').value.trim(),
        alt_text: document.getElementById('new-alt').value.trim(),
        is_cover: document.getElementById('new-cover').checked ? 1 : 0,
      });
      if (res.success) { showToast('Image added'); setTimeout(() => location.reload(), 600); }
      else showToast(res.error || 'Failed to add image', false);
    }

    async function setCover(id) {
      const res = await apiCall('PUT', '/admin/api/project-images/' + id + '/cover', { project_id: projectId });
      if (res.success) { showToast('Cover image updated'); setTimeout(() => location.reload(), 500); }
      else showToast('Failed to set cover', false);
    }

    function openEditImgModal(id, caption, alt, isCover) {
      document.getElementById('edit-img-id').value = id;
      document.getElementById('edit-img-caption').value = caption;
      document.getElementById('edit-img-alt').value = alt;
      document.getElementById('edit-img-cover').checked = isCover == 1 || isCover === true;
      document.getElementById('edit-img-modal').classList.add('open');
    }
    function closeEditModal() { document.getElementById('edit-img-modal').classList.remove('open'); }

    async function saveImgEdit() {
      const id = document.getElementById('edit-img-id').value;
      const res = await apiCall('PUT', '/admin/api/project-images/' + id, {
        caption: document.getElementById('edit-img-caption').value,
        alt_text: document.getElementById('edit-img-alt').value,
        is_cover: document.getElementById('edit-img-cover').checked ? 1 : 0,
        project_id: projectId,
      });
      if (res.success) { showToast('Image updated'); closeEditModal(); setTimeout(() => location.reload(), 600); }
      else showToast('Failed to update', false);
    }

    async function deleteProjectImg(id) {
      if (!confirm('Delete this image?')) return;
      const res = await apiCall('DELETE', '/admin/api/project-images/' + id);
      if (res.success) { showToast('Deleted'); setTimeout(() => location.reload(), 500); }
      else showToast('Failed to delete', false);
    }

    // Drag reorder
    const grid = document.getElementById('proj-img-grid');
    if (grid) {
      Sortable.create(grid, {
        animation: 150,
        ghostClass: 'sortable-ghost',
        handle: '.drag-handle',
        onEnd: async () => {
          const cards = grid.querySelectorAll('[data-id]');
          const order = Array.from(cards).map((c, i) => ({ id: parseInt(c.dataset.id), display_order: i + 1 }));
          const res = await apiCall('PUT', '/admin/api/projects/' + projectId + '/images/reorder', { order });
          if (res.success) showToast('Order saved'); else showToast('Failed to reorder', false);
        }
      });
    }
  </script>`

  return adminLayout('Project Images', content, user)
}
