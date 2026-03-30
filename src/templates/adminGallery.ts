import { adminLayout } from './admin'

function esc(str: any): string {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

const GALLERY_CATEGORIES = ['Living Rooms', 'Kitchens', 'Bedrooms', 'Bathrooms', 'Dining Rooms', 'Home Office', 'Exteriors', 'Details', 'General']

export function adminGalleryPage(user: any, images: any[]): string {
  const usedCategories = [...new Set(images.map((i: any) => i.category).filter(Boolean))]
  const allCategories = [...new Set([...GALLERY_CATEGORIES, ...usedCategories])]

  const content = `
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
    <p class="text-stone-500 text-sm">${images.length} image${images.length !== 1 ? 's' : ''} in gallery</p>
    <button onclick="openAddModal()" class="btn btn-primary"><i class="fas fa-plus text-xs"></i>Add Image</button>
  </div>

  <!-- Category filter tabs -->
  <div class="flex gap-2 flex-wrap mb-5 pb-5 border-b border-stone-100">
    <button onclick="filterGallery('all')" class="gal-filter active btn btn-sm btn-outline" data-cat="all">
      <i class="fas fa-th text-xs"></i>All
      <span class="bg-stone-100 text-stone-500 text-xs px-1.5 rounded-full ml-1">${images.length}</span>
    </button>
    ${allCategories.filter(c => images.some((i: any) => i.category === c)).map((cat: string) => {
      const count = images.filter((i: any) => i.category === cat).length
      return `<button onclick="filterGallery('${esc(cat)}')" class="gal-filter btn btn-sm btn-outline" data-cat="${esc(cat)}">
        ${esc(cat)} <span class="bg-stone-100 text-stone-500 text-xs px-1.5 rounded-full ml-1">${count}</span>
      </button>`
    }).join('')}
  </div>

  <!-- Gallery grid -->
  <div id="gallery-grid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
    ${images.map((img: any) => `
      <div class="gallery-card group img-card" data-id="${img.id}" data-cat="${esc(img.category)}">
        <div class="relative overflow-hidden rounded-t-lg">
          <img src="${esc(img.image_url)}" alt="${esc(img.alt_text || img.caption || '')}"
               class="w-full h-36 object-cover"
               onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22144%22><rect fill=%22%23f5f5f4%22 width=%22100%25%22 height=%22100%25%22/></svg>'">
          ${img.is_featured ? `<div class="absolute top-2 left-2 bg-gold text-white text-xs px-1.5 py-0.5 rounded-full"><i class="fas fa-star text-xs"></i></div>` : ''}
          <div class="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full">${esc(img.category)}</div>
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2">
            <button onclick='openEditGalleryModal(${img.id}, "${esc(img.image_url)}", "${esc(img.caption || '')}", "${esc(img.alt_text || '')}", "${esc(img.category)}", ${img.is_featured})'
                    class="p-2 bg-white rounded-full hover:bg-gold hover:text-white transition-colors" title="Edit">
              <i class="fas fa-pencil text-xs"></i>
            </button>
            <button onclick="deleteGalleryImage(${img.id})"
                    class="p-2 bg-white rounded-full hover:bg-red-500 hover:text-white transition-colors" title="Delete">
              <i class="fas fa-trash text-xs"></i>
            </button>
          </div>
        </div>
        <div class="p-2">
          <p class="text-xs text-stone-600 truncate">${esc(img.caption || '—')}</p>
          <p class="text-xs text-stone-400 truncate">${esc(img.alt_text || '')}</p>
        </div>
        <div class="drag-handle flex items-center gap-1 px-2 pb-2 text-stone-300 cursor-grab">
          <i class="fas fa-grip-horizontal text-xs"></i><span class="text-xs">Drag</span>
        </div>
      </div>
    `).join('')}
  </div>

  ${images.length === 0 ? `
    <div class="card py-20 text-center text-stone-400">
      <i class="fas fa-images text-5xl block mb-3 text-stone-200"></i>
      <p class="mb-3">Gallery is empty.</p>
      <button onclick="openAddModal()" class="btn btn-primary"><i class="fas fa-plus text-xs"></i>Add First Image</button>
    </div>
  ` : ''}

  <!-- Add Image Modal -->
  <div id="add-gallery-modal" class="modal-overlay" onclick="closeAddModal()">
    <div class="modal p-6" onclick="event.stopPropagation()">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-medium text-stone-800">Add Gallery Image</h3>
        <button onclick="closeAddModal()" class="text-stone-400 hover:text-stone-600 text-lg"><i class="fas fa-times"></i></button>
      </div>
      <div class="space-y-4">
        <div>
          <label class="form-label">Image URL *</label>
          <div class="flex gap-2">
            <input type="url" id="add-url" class="form-input flex-1" placeholder="https://example.com/image.jpg">
            <button onclick="previewAddImg()" class="btn btn-outline btn-sm"><i class="fas fa-eye text-xs"></i></button>
          </div>
          <div id="add-preview" class="mt-3 hidden">
            <img id="add-preview-img" src="" alt="Preview" class="w-full h-40 object-cover rounded-lg border border-stone-200">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="form-label">Caption</label>
            <input type="text" id="add-caption" class="form-input" placeholder="Optional caption">
          </div>
          <div>
            <label class="form-label">Category</label>
            <select id="add-category" class="form-input">
              ${allCategories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="form-label">Alt Text (SEO)</label>
          <input type="text" id="add-alt" class="form-input" placeholder="Describe the image for accessibility">
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="add-featured" class="rounded">
          <label for="add-featured" class="text-sm text-stone-600">Mark as featured</label>
        </div>
        <button onclick="submitAddGallery()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-plus text-xs"></i>Add to Gallery
        </button>
      </div>
    </div>
  </div>

  <!-- Edit Image Modal -->
  <div id="edit-gallery-modal" class="modal-overlay" onclick="closeEditGalleryModal()">
    <div class="modal p-6" onclick="event.stopPropagation()">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-medium text-stone-800">Edit Gallery Image</h3>
        <button onclick="closeEditGalleryModal()" class="text-stone-400 hover:text-stone-600 text-lg"><i class="fas fa-times"></i></button>
      </div>
      <input type="hidden" id="edit-gal-id">
      <div class="space-y-4">
        <div>
          <label class="form-label">Image URL</label>
          <input type="url" id="edit-gal-url" class="form-input">
        </div>
        <div>
          <label class="form-label">Preview</label>
          <img id="edit-gal-preview" src="" alt="Preview" class="w-full h-40 object-cover rounded-lg border border-stone-200">
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="form-label">Caption</label>
            <input type="text" id="edit-gal-caption" class="form-input" placeholder="Optional caption">
          </div>
          <div>
            <label class="form-label">Category</label>
            <select id="edit-gal-category" class="form-input">
              ${allCategories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="form-label">Alt Text (SEO)</label>
          <input type="text" id="edit-gal-alt" class="form-input" placeholder="Describe the image">
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="edit-gal-featured" class="rounded">
          <label for="edit-gal-featured" class="text-sm text-stone-600">Mark as featured</label>
        </div>
        <button onclick="saveGalleryEdit()" class="btn btn-primary w-full justify-center">
          <i class="fas fa-save text-xs"></i>Save Changes
        </button>
      </div>
    </div>
  </div>

  <style>
    .gal-filter.active{background:#1c1917;color:#fff;border-color:#1c1917;}
  </style>

  <script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
  <script>
    function filterGallery(cat) {
      document.querySelectorAll('.gal-filter').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
      document.querySelectorAll('.gallery-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    }

    function openAddModal() { document.getElementById('add-gallery-modal').classList.add('open'); }
    function closeAddModal() { document.getElementById('add-gallery-modal').classList.remove('open'); }

    function previewAddImg() {
      const url = document.getElementById('add-url').value;
      if (!url) return;
      document.getElementById('add-preview-img').src = url;
      document.getElementById('add-preview').classList.remove('hidden');
    }

    async function submitAddGallery() {
      const url = document.getElementById('add-url').value.trim();
      if (!url) { showToast('Please enter an image URL', false); return; }
      const res = await apiCall('POST', '/admin/api/gallery', {
        image_url: url,
        caption: document.getElementById('add-caption').value.trim(),
        alt_text: document.getElementById('add-alt').value.trim(),
        category: document.getElementById('add-category').value,
        is_featured: document.getElementById('add-featured').checked ? 1 : 0,
      });
      if (res.success) { showToast('Image added to gallery'); setTimeout(() => location.reload(), 600); }
      else showToast(res.error || 'Failed to add image', false);
    }

    function openEditGalleryModal(id, url, caption, alt, category, featured) {
      document.getElementById('edit-gal-id').value = id;
      document.getElementById('edit-gal-url').value = url;
      document.getElementById('edit-gal-preview').src = url;
      document.getElementById('edit-gal-caption').value = caption;
      document.getElementById('edit-gal-alt').value = alt;
      document.getElementById('edit-gal-category').value = category;
      document.getElementById('edit-gal-featured').checked = featured == 1 || featured === true;
      document.getElementById('edit-gal-url').oninput = function() {
        document.getElementById('edit-gal-preview').src = this.value;
      };
      document.getElementById('edit-gallery-modal').classList.add('open');
    }
    function closeEditGalleryModal() { document.getElementById('edit-gallery-modal').classList.remove('open'); }

    async function saveGalleryEdit() {
      const id = document.getElementById('edit-gal-id').value;
      const res = await apiCall('PUT', '/admin/api/gallery/' + id, {
        image_url: document.getElementById('edit-gal-url').value.trim(),
        caption: document.getElementById('edit-gal-caption').value.trim(),
        alt_text: document.getElementById('edit-gal-alt').value.trim(),
        category: document.getElementById('edit-gal-category').value,
        is_featured: document.getElementById('edit-gal-featured').checked ? 1 : 0,
      });
      if (res.success) { showToast('Image updated'); closeEditGalleryModal(); setTimeout(() => location.reload(), 600); }
      else showToast('Failed to update', false);
    }

    async function deleteGalleryImage(id) {
      if (!confirm('Remove this image from gallery?')) return;
      const res = await apiCall('DELETE', '/admin/api/gallery/' + id);
      if (res.success) { showToast('Image removed'); setTimeout(() => location.reload(), 500); }
      else showToast('Failed to delete', false);
    }

    // Drag reorder
    const grid = document.getElementById('gallery-grid');
    if (grid) {
      Sortable.create(grid, {
        animation: 150,
        ghostClass: 'sortable-ghost',
        handle: '.drag-handle',
        filter: '[style*="display: none"]',
        onEnd: async () => {
          const cards = Array.from(grid.querySelectorAll('[data-id]')).filter(c => c.style.display !== 'none');
          const order = cards.map((c, i) => ({ id: parseInt(c.dataset.id), display_order: i + 1 }));
          const res = await apiCall('PUT', '/admin/api/gallery/reorder', { order });
          if (res.success) showToast('Order saved'); else showToast('Failed to reorder', false);
        }
      });
    }
  </script>`

  return adminLayout('Gallery', content, user)
}
