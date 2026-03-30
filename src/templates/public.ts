export function publicLayout(title: string, content: string, settings: Record<string, string>): string {
  const companyName = settings.company_name || 'Lumière Interiors'
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | ${companyName}</title>
  <meta name="description" content="${settings.company_tagline || ''}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            serif: ['Cormorant Garamond', 'Georgia', 'serif'],
            sans: ['Jost', 'sans-serif'],
          },
          colors: {
            stone: { 50:'#fafaf9',100:'#f5f5f4',200:'#e7e5e4',300:'#d6d3d1',400:'#a8a29e',500:'#78716c',600:'#57534e',700:'#44403c',800:'#292524',900:'#1c1917' },
            gold: { DEFAULT: '#c9a96e', light: '#e8d5b0', dark: '#a07840' }
          }
        }
      }
    }
  </script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Jost', sans-serif; color: #1c1917; background: #fafaf9; }
    .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
    .gold { color: #c9a96e; }
    .bg-gold { background: #c9a96e; }
    .border-gold { border-color: #c9a96e; }
    /* Nav */
    .nav-blur { background: rgba(250,250,249,0.92); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
    /* Animations */
    @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    .fade-up { animation: fadeUp 0.9s ease forwards; }
    .fade-in { animation: fadeIn 1.2s ease forwards; }
    .delay-1 { animation-delay: 0.2s; opacity:0; }
    .delay-2 { animation-delay: 0.4s; opacity:0; }
    .delay-3 { animation-delay: 0.6s; opacity:0; }
    .delay-4 { animation-delay: 0.8s; opacity:0; }
    /* Gallery */
    .gallery-grid { columns: 3; column-gap: 16px; }
    @media(max-width:768px) { .gallery-grid { columns: 2; } }
    @media(max-width:480px) { .gallery-grid { columns: 1; } }
    .gallery-grid .gallery-item { break-inside: avoid; margin-bottom: 16px; overflow: hidden; }
    .gallery-grid .gallery-item img { transition: transform 0.6s ease; width: 100%; display: block; }
    .gallery-grid .gallery-item:hover img { transform: scale(1.04); }
    /* Section divider */
    .divider-gold { width: 60px; height: 2px; background: #c9a96e; margin: 0 auto; }
    /* Nav link hover */
    .nav-link { position: relative; }
    .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:1px; background:#c9a96e; transition:width 0.3s ease; }
    .nav-link:hover::after { width:100%; }
    /* Service card */
    .service-card { border: 1px solid #e7e5e4; transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s; }
    .service-card:hover { border-color: #c9a96e; box-shadow: 0 10px 40px rgba(0,0,0,0.08); transform: translateY(-4px); }
    /* Lightbox */
    .lightbox { display:none; position:fixed; inset:0; background:rgba(0,0,0,0.92); z-index:9999; align-items:center; justify-content:center; }
    .lightbox.active { display:flex; }
    /* Testimonial */
    .testimonial-card { background: white; border-left: 3px solid #c9a96e; }
    /* Scroll reveal */
    .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.8s ease, transform 0.8s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    /* Form */
    .form-input { width:100%; padding:12px 16px; background:#fff; border:1px solid #d6d3d1; font-family:'Jost',sans-serif; font-size:14px; transition:border-color 0.3s; outline:none; }
    .form-input:focus { border-color:#c9a96e; }
    /* Mobile menu */
    #mobile-menu { transition: all 0.3s ease; }
    /* Hero */
    .hero-overlay { background: linear-gradient(135deg, rgba(28,25,23,0.7) 0%, rgba(28,25,23,0.35) 100%); }
    /* Project cards */
    .project-card { overflow: hidden; }
    .project-card img { transition: transform 0.7s ease; }
    .project-card:hover img { transform: scale(1.06); }
    .project-overlay { background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%); opacity: 0; transition: opacity 0.4s ease; }
    .project-card:hover .project-overlay { opacity: 1; }
    /* Hamburger */
    .hamburger span { display:block; width:24px; height:2px; background:#1c1917; margin:5px 0; transition:all 0.3s; }
  </style>
</head>
<body>
  <!-- Navigation -->
  <nav class="fixed top-0 left-0 right-0 z-50 nav-blur border-b border-stone-200">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <a href="/#home" class="flex flex-col leading-none">
          <span class="font-serif text-xl lg:text-2xl font-light tracking-wider text-stone-800">${companyName}</span>
          <span class="text-xs tracking-widest text-stone-400 uppercase font-light">Interior Design</span>
        </a>
        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center gap-8">
          <a href="/#about" class="nav-link text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900 font-light transition-colors">About</a>
          <a href="/#services" class="nav-link text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900 font-light transition-colors">Services</a>
          <a href="/#projects" class="nav-link text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900 font-light transition-colors">Projects</a>
          <a href="/#gallery" class="nav-link text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900 font-light transition-colors">Gallery</a>
          <a href="/#testimonials" class="nav-link text-sm tracking-widest uppercase text-stone-600 hover:text-stone-900 font-light transition-colors">Testimonials</a>
          <a href="/#contact" class="ml-4 px-6 py-2 border border-stone-800 text-sm tracking-widest uppercase text-stone-800 hover:bg-stone-800 hover:text-white transition-all font-light">Contact</a>
        </div>
        <!-- Mobile Hamburger -->
        <button id="hamburger" class="lg:hidden p-2" aria-label="Menu">
          <div class="hamburger"><span></span><span></span><span></span></div>
        </button>
      </div>
    </div>
    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-stone-100 py-4">
      <div class="flex flex-col gap-1 px-6">
        <a href="/#about" class="py-3 text-sm tracking-widest uppercase text-stone-600 border-b border-stone-100">About</a>
        <a href="/#services" class="py-3 text-sm tracking-widest uppercase text-stone-600 border-b border-stone-100">Services</a>
        <a href="/#projects" class="py-3 text-sm tracking-widest uppercase text-stone-600 border-b border-stone-100">Projects</a>
        <a href="/#gallery" class="py-3 text-sm tracking-widest uppercase text-stone-600 border-b border-stone-100">Gallery</a>
        <a href="/#testimonials" class="py-3 text-sm tracking-widest uppercase text-stone-600 border-b border-stone-100">Testimonials</a>
        <a href="/#contact" class="py-3 text-sm tracking-widest uppercase text-stone-600">Contact</a>
      </div>
    </div>
  </nav>

  <!-- Page Content -->
  ${content}

  <!-- Footer -->
  <footer class="bg-stone-900 text-stone-300 py-16">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div class="md:col-span-2">
          <h3 class="font-serif text-2xl text-white mb-3">${companyName}</h3>
          <p class="text-stone-400 text-sm font-light leading-relaxed mb-6">${settings.company_tagline || ''}</p>
          <div class="flex gap-4">
            <a href="${settings.instagram_url || '#'}" class="w-9 h-9 flex items-center justify-center border border-stone-700 text-stone-400 hover:border-gold hover:text-gold transition-colors"><i class="fab fa-instagram text-sm"></i></a>
            <a href="${settings.facebook_url || '#'}" class="w-9 h-9 flex items-center justify-center border border-stone-700 text-stone-400 hover:border-gold hover:text-gold transition-colors"><i class="fab fa-facebook-f text-sm"></i></a>
            <a href="${settings.pinterest_url || '#'}" class="w-9 h-9 flex items-center justify-center border border-stone-700 text-stone-400 hover:border-gold hover:text-gold transition-colors"><i class="fab fa-pinterest-p text-sm"></i></a>
            <a href="${settings.linkedin_url || '#'}" class="w-9 h-9 flex items-center justify-center border border-stone-700 text-stone-400 hover:border-gold hover:text-gold transition-colors"><i class="fab fa-linkedin-in text-sm"></i></a>
          </div>
        </div>
        <div>
          <h4 class="text-xs tracking-widest uppercase text-stone-400 mb-5">Navigation</h4>
          <ul class="space-y-3 text-sm font-light">
            <li><a href="/#about" class="hover:text-gold transition-colors">About Us</a></li>
            <li><a href="/#services" class="hover:text-gold transition-colors">Services</a></li>
            <li><a href="/#projects" class="hover:text-gold transition-colors">Projects</a></li>
            <li><a href="/#gallery" class="hover:text-gold transition-colors">Gallery</a></li>
            <li><a href="/#contact" class="hover:text-gold transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-xs tracking-widest uppercase text-stone-400 mb-5">Contact</h4>
          <ul class="space-y-3 text-sm font-light text-stone-400">
            <li class="flex gap-3"><i class="fas fa-phone text-gold mt-0.5 w-4"></i>${settings.company_phone || ''}</li>
            <li class="flex gap-3"><i class="fas fa-envelope text-gold mt-0.5 w-4"></i>${settings.company_email || ''}</li>
            <li class="flex gap-3"><i class="fas fa-map-marker-alt text-gold mt-1 w-4"></i>${settings.company_address || ''}</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-stone-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <p class="text-stone-500 text-xs">${settings.footer_text || ''}</p>
        <a href="/admin/login" class="text-stone-600 hover:text-stone-400 text-xs transition-colors">Admin Portal</a>
      </div>
    </div>
  </footer>

  <!-- Lightbox -->
  <div id="lightbox" class="lightbox" onclick="closeLightbox()">
    <button onclick="closeLightbox()" class="absolute top-6 right-6 text-white text-3xl z-50 hover:text-gold transition-colors"><i class="fas fa-times"></i></button>
    <button id="lb-prev" onclick="event.stopPropagation();lightboxNav(-1)" class="absolute left-4 text-white text-2xl p-4 hover:text-gold transition-colors"><i class="fas fa-chevron-left"></i></button>
    <div class="max-w-5xl max-h-screen p-4 relative" onclick="event.stopPropagation()">
      <img id="lightbox-img" src="" alt="" class="max-h-[85vh] max-w-full object-contain mx-auto block rounded">
      <p id="lightbox-caption" class="text-center text-stone-300 mt-3 text-sm font-light"></p>
    </div>
    <button id="lb-next" onclick="event.stopPropagation();lightboxNav(1)" class="absolute right-4 text-white text-2xl p-4 hover:text-gold transition-colors"><i class="fas fa-chevron-right"></i></button>
  </div>

  <!-- Toast notification -->
  <div id="toast" class="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-stone-900 text-white text-sm rounded shadow-2xl z-50 transition-all duration-500 opacity-0 pointer-events-none"></div>

  <script>
    // Mobile nav
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    hamburger?.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    // Close mobile menu on link click
    mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));

    // Scroll reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Navbar shadow on scroll
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('nav');
      if(window.scrollY > 20) nav.classList.add('shadow-sm'); else nav.classList.remove('shadow-sm');
    });

    // Lightbox
    let lbImages = [];
    let lbIndex = 0;
    function openLightbox(images, idx) {
      lbImages = images;
      lbIndex = idx;
      updateLightbox();
      document.getElementById('lightbox').classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function updateLightbox() {
      const img = lbImages[lbIndex];
      document.getElementById('lightbox-img').src = img.src;
      document.getElementById('lightbox-img').alt = img.alt || '';
      document.getElementById('lightbox-caption').textContent = img.caption || '';
      document.getElementById('lb-prev').style.display = lbImages.length > 1 ? '' : 'none';
      document.getElementById('lb-next').style.display = lbImages.length > 1 ? '' : 'none';
    }
    function closeLightbox() {
      document.getElementById('lightbox').classList.remove('active');
      document.body.style.overflow = '';
    }
    function lightboxNav(dir) {
      lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
      updateLightbox();
    }
    document.addEventListener('keydown', (e) => {
      if(!document.getElementById('lightbox').classList.contains('active')) return;
      if(e.key === 'Escape') closeLightbox();
      if(e.key === 'ArrowLeft') lightboxNav(-1);
      if(e.key === 'ArrowRight') lightboxNav(1);
    });

    // Toast
    function showToast(msg, success = true) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.style.background = success ? '#1c1917' : '#dc2626';
      t.style.opacity = '1';
      t.style.pointerEvents = 'auto';
      setTimeout(() => { t.style.opacity = '0'; t.style.pointerEvents = 'none'; }, 3500);
    }

    // Contact form
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
      contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type=submit]');
        btn.disabled = true;
        btn.textContent = 'Sending...';
        const data = { name: contactForm.name.value, email: contactForm.email.value, phone: contactForm.phone.value, message: contactForm.message.value };
        try {
          const res = await fetch('/api/contact', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) });
          const json = await res.json();
          if(json.success) { showToast(json.message); contactForm.reset(); }
          else showToast(json.error || 'Failed to send', false);
        } catch(err) { showToast('Network error. Please try again.', false); }
        btn.disabled = false;
        btn.textContent = 'Send Message';
      });
    }
  </script>
</body>
</html>`
}

function renderSection(section: any): string {
  const { type, slug, title, subtitle, description, images } = section
  const featuredImage = images.find((img: any) => img.is_featured) || images[0]

  switch (type) {
    case 'hero': return renderHero(section)
    case 'about': return renderAbout(section)
    case 'services': return renderServices(section)
    case 'portfolio': return renderProjects(section)
    case 'gallery': return renderGallery(section)
    case 'testimonials': return renderTestimonials(section)
    case 'contact': return renderContact(section)
    default: return renderCustomSection(section)
  }
}

function renderHero(section: any): string {
  const img = section.images.find((i: any) => i.is_featured) || section.images[0]
  const bgImage = img ? img.image_url : 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80'
  return `
  <section id="home" class="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
    <div class="absolute inset-0 fade-in">
      <img src="${bgImage}" alt="Hero" class="w-full h-full object-cover">
      <div class="hero-overlay absolute inset-0"></div>
    </div>
    <div class="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
      <p class="fade-up delay-1 text-xs tracking-widest uppercase text-gold mb-6 font-light">${section.subtitle || 'Welcome'}</p>
      <h1 class="fade-up delay-2 font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-8">${section.title || 'Crafting Exceptional Spaces'}</h1>
      <p class="fade-up delay-3 text-stone-300 font-light text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">${section.description || ''}</p>
      <div class="fade-up delay-4 flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/#projects" class="px-8 py-3 bg-white text-stone-900 text-sm tracking-widest uppercase font-light hover:bg-gold hover:text-white transition-all duration-300">View Projects</a>
        <a href="/#contact" class="px-8 py-3 border border-white text-white text-sm tracking-widest uppercase font-light hover:bg-white hover:text-stone-900 transition-all duration-300">Get In Touch</a>
      </div>
    </div>
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white fade-up delay-4">
      <span class="text-xs tracking-widest uppercase font-light opacity-60">Scroll</span>
      <div class="w-px h-12 bg-white/40 animate-pulse"></div>
    </div>
  </section>`
}

function renderAbout(section: any): string {
  const images = section.images.slice(0, 2)
  return `
  <section id="about" class="py-24 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div class="reveal">
          <p class="text-xs tracking-widest uppercase text-gold mb-4 font-light">Our Story</p>
          <h2 class="font-serif text-4xl lg:text-5xl font-light text-stone-800 mb-2">${section.title}</h2>
          <div class="w-16 h-0.5 bg-gold my-6"></div>
          ${section.subtitle ? `<p class="text-stone-500 text-lg font-light mb-6 leading-relaxed italic font-serif">${section.subtitle}</p>` : ''}
          <p class="text-stone-600 font-light leading-relaxed text-base mb-8">${section.description || ''}</p>
          <div class="grid grid-cols-3 gap-6 pt-6 border-t border-stone-100">
            <div><p class="font-serif text-3xl text-stone-800">14+</p><p class="text-xs tracking-wider uppercase text-stone-400 font-light mt-1">Years Experience</p></div>
            <div><p class="font-serif text-3xl text-stone-800">380+</p><p class="text-xs tracking-wider uppercase text-stone-400 font-light mt-1">Projects Done</p></div>
            <div><p class="font-serif text-3xl text-stone-800">98%</p><p class="text-xs tracking-wider uppercase text-stone-400 font-light mt-1">Client Satisfaction</p></div>
          </div>
        </div>
        <div class="reveal grid grid-cols-2 gap-4">
          ${images.length > 0 ? images.map((img: any, i: number) => `
            <div class="${i === 0 ? 'mt-8' : ''} overflow-hidden">
              <img src="${img.image_url}" alt="${img.alt_text || img.caption || 'Interior'}" class="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-700 cursor-pointer" onclick="openLightbox([{src:'${img.image_url}',caption:'${img.caption || ''}'}],0)">
            </div>
          `).join('') : `
            <div class="mt-8 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80" alt="Interior Design" class="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-700">
            </div>
            <div class="overflow-hidden">
              <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80" alt="Interior Design" class="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-700">
            </div>
          `}
        </div>
      </div>
    </div>
  </section>`
}

function renderServices(section: any): string {
  const defaultServices = [
    { icon: 'fa-couch', title: 'Residential Design', desc: 'Bespoke home interiors tailored to your lifestyle, from concept through to final installation.' },
    { icon: 'fa-building', title: 'Commercial Design', desc: 'Inspiring workspaces, retail environments, and hospitality venues that drive business success.' },
    { icon: 'fa-drafting-compass', title: 'Space Planning', desc: 'Optimized floor plans that maximize functionality and flow for any property type.' },
    { icon: 'fa-chair', title: 'Furniture Selection', desc: 'Curated furniture and décor sourcing from premium global suppliers and artisan craftspeople.' },
    { icon: 'fa-hard-hat', title: 'Turnkey Execution', desc: 'Complete project management from inception to handover, hassle-free for our clients.' },
    { icon: 'fa-tools', title: 'Renovation Consulting', desc: 'Expert guidance on renovation planning, material selection, and contractor coordination.' },
  ]
  return `
  <section id="services" class="py-24 lg:py-32 bg-stone-50">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-16 reveal">
        <p class="text-xs tracking-widest uppercase text-gold mb-4 font-light">What We Offer</p>
        <h2 class="font-serif text-4xl lg:text-5xl font-light text-stone-800 mb-4">${section.title}</h2>
        <div class="w-16 h-0.5 bg-gold mx-auto my-5"></div>
        ${section.description ? `<p class="text-stone-500 font-light max-w-2xl mx-auto leading-relaxed">${section.description}</p>` : ''}
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${defaultServices.map((svc, i) => `
          <div class="service-card bg-white p-8 reveal" style="animation-delay:${i * 0.08}s">
            <div class="w-12 h-12 flex items-center justify-center border border-stone-200 mb-6">
              <i class="fas ${svc.icon} text-gold text-lg"></i>
            </div>
            <h3 class="font-serif text-xl font-light text-stone-800 mb-3">${svc.title}</h3>
            <p class="text-stone-500 font-light text-sm leading-relaxed">${svc.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`
}

function renderProjects(section: any): string {
  const projects = section.projects || []
  if (!projects.length) return `<section id="projects" class="py-24 bg-white"><div class="max-w-7xl mx-auto px-6 text-center py-20 text-stone-400">No projects yet.</div></section>`

  // Get unique categories for filter
  const categories = [...new Set(projects.map((p: any) => p.category).filter(Boolean))] as string[]

  return `
  <section id="projects" class="py-24 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-10 reveal">
        <p class="text-xs tracking-widest uppercase text-gold mb-4 font-light">Our Portfolio</p>
        <h2 class="font-serif text-4xl lg:text-5xl font-light text-stone-800 mb-4">${section.title}</h2>
        <div class="w-16 h-0.5 bg-gold mx-auto my-5"></div>
        ${section.description ? `<p class="text-stone-500 font-light max-w-2xl mx-auto leading-relaxed">${section.description}</p>` : ''}
      </div>

      ${categories.length > 1 ? `
      <div class="flex gap-2 justify-center flex-wrap mb-10 reveal">
        <button onclick="filterProjects('all')" class="proj-filter active px-4 py-1.5 text-xs tracking-widest uppercase border border-stone-300 text-stone-600 hover:border-stone-800 hover:text-stone-800 transition-all" data-cat="all">All</button>
        ${categories.map((cat: string) => `<button onclick="filterProjects('${cat.replace(/'/g, "\\'")}')" class="proj-filter px-4 py-1.5 text-xs tracking-widest uppercase border border-stone-300 text-stone-600 hover:border-stone-800 hover:text-stone-800 transition-all" data-cat="${cat}">${cat}</button>`).join('')}
      </div>` : ''}

      <div id="projects-public-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${projects.map((p: any, i: number) => {
          const coverImg = p.cover_url || p.first_image_url || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80'
          return `
          <div class="project-public-card project-card reveal cursor-pointer" data-cat="${p.category || ''}" onclick="openProjectModal(${p.id})" style="animation-delay:${i * 0.07}s">
            <div class="relative overflow-hidden h-64 lg:h-72">
              <img src="${coverImg}" alt="${p.title}" class="w-full h-full object-cover">
              <div class="project-overlay absolute inset-0 flex flex-col justify-end p-5">
                <span class="text-xs tracking-widest uppercase text-gold font-light mb-1">${p.category}${p.year ? ' · ' + p.year : ''}</span>
                <p class="font-serif text-xl text-white font-light">${p.title}</p>
                ${p.location ? `<p class="text-stone-300 text-xs font-light mt-1">${p.location}</p>` : ''}
                <p class="text-xs tracking-widest uppercase text-gold mt-2 font-light flex items-center gap-1"><i class="fas fa-arrow-right text-xs"></i>View Project</p>
              </div>
            </div>
            ${p.is_featured ? `<div class="absolute top-3 right-3 bg-gold/90 text-white text-xs px-2 py-0.5 rounded-full"><i class="fas fa-star mr-1 text-xs"></i>Featured</div>` : ''}
          </div>`
        }).join('')}
      </div>
    </div>
  </section>

  <!-- Project Modal (lightbox-style detail view) -->
  <div id="project-modal" class="lightbox" onclick="closeProjectModal()">
    <button onclick="closeProjectModal()" class="absolute top-5 right-5 text-white text-2xl z-50 hover:text-gold transition-colors w-10 h-10 flex items-center justify-center bg-black/30 rounded-full"><i class="fas fa-times"></i></button>
    <div class="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-xl mx-4 relative" onclick="event.stopPropagation()" id="project-modal-content">
      <div id="project-modal-body" class="p-0">
        <div class="flex items-center justify-center h-48 text-stone-400"><i class="fas fa-spinner fa-spin text-2xl"></i></div>
      </div>
    </div>
  </div>

  <style>
    .proj-filter.active { background: #1c1917; color: #fff; border-color: #1c1917; }
    .project-public-card { position: relative; }
  </style>

  <script>
    // Category filter
    function filterProjects(cat) {
      document.querySelectorAll('.proj-filter').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
      document.querySelectorAll('.project-public-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    }

    // Pre-load project data
    const projectsData = ${JSON.stringify(projects.map((p: any) => ({
      id: p.id, title: p.title, category: p.category, location: p.location, year: p.year,
      description: p.description, short_desc: p.short_desc
    })))};

    async function openProjectModal(id) {
      document.getElementById('project-modal').classList.add('active');
      document.body.style.overflow = 'hidden';
      // Fetch images for this project
      try {
        const res = await fetch('/api/project/' + id);
        const data = await res.json();
        renderProjectModal(data.project, data.images);
      } catch(e) {
        const p = projectsData.find(x => x.id === id);
        renderProjectModal(p, []);
      }
    }

    function renderProjectModal(p, images) {
      if (!p) return;
      const cover = images.find(i => i.is_cover) || images[0];
      document.getElementById('project-modal-body').innerHTML = \`
        \${cover ? \`<div class="relative h-72 md:h-96 overflow-hidden rounded-t-xl"><img src="\${cover.image_url}" alt="\${p.title}" class="w-full h-full object-cover"></div>\` : ''}
        <div class="p-6 md:p-8">
          <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <p class="text-xs tracking-widest uppercase text-gold font-light mb-1">\${p.category || ''}\${p.year ? ' · ' + p.year : ''}\${p.location ? ' · ' + p.location : ''}</p>
              <h2 class="font-serif text-3xl font-light text-stone-800">\${p.title}</h2>
            </div>
          </div>
          \${p.description ? \`<p class="text-stone-600 font-light leading-relaxed mb-6">\${p.description}</p>\` : ''}
          \${images.length > 1 ? \`
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
            \${images.map((img, i) => \`
              <div class="overflow-hidden cursor-pointer" onclick="event.stopPropagation(); openLightbox(\${JSON.stringify(images.map(x=>({src:x.image_url,alt:x.alt_text||'',caption:x.caption||''})))}, \${i})">
                <img src="\${img.image_url}" alt="\${img.alt_text || img.caption || ''}" class="w-full h-36 object-cover hover:scale-105 transition-transform duration-500">
                \${img.caption ? \`<p class="text-xs text-stone-400 mt-1 px-0.5">\${img.caption}</p>\` : ''}
              </div>
            \`).join('')}
          </div>\` : ''}
        </div>
      \`;
    }

    function closeProjectModal() {
      document.getElementById('project-modal').classList.remove('active');
      document.body.style.overflow = '';
    }
  </script>`
}

function renderGallery(section: any): string {
  const images = section.images
  if (!images.length) return `<section id="gallery" class="py-24 bg-stone-50"><div class="max-w-7xl mx-auto px-6 text-center py-20 text-stone-400">No gallery images yet.</div></section>`

  const lbImages = JSON.stringify(images.map((img: any) => ({ src: img.image_url, alt: img.alt_text || '', caption: img.caption || '' })))
  const categories = [...new Set(images.map((img: any) => img.category).filter(Boolean))] as string[]

  return `
  <section id="gallery" class="py-24 lg:py-32 bg-stone-50">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-10 reveal">
        <p class="text-xs tracking-widest uppercase text-gold mb-4 font-light">Visual Inspiration</p>
        <h2 class="font-serif text-4xl lg:text-5xl font-light text-stone-800 mb-4">${section.title}</h2>
        <div class="w-16 h-0.5 bg-gold mx-auto my-5"></div>
        ${section.description ? `<p class="text-stone-500 font-light max-w-2xl mx-auto leading-relaxed">${section.description}</p>` : ''}
      </div>

      ${categories.length > 1 ? `
      <div class="flex gap-2 justify-center flex-wrap mb-8 reveal">
        <button onclick="filterGalleryPub('all')" class="gal-pub-filter active-gal px-4 py-1.5 text-xs tracking-widest uppercase border border-stone-300 text-stone-600 hover:border-stone-800 hover:text-stone-800 transition-all" data-cat="all">All</button>
        ${categories.map((cat: string) => `<button onclick="filterGalleryPub('${cat.replace(/'/g, "\\'")}')" class="gal-pub-filter px-4 py-1.5 text-xs tracking-widest uppercase border border-stone-300 text-stone-600 hover:border-stone-800 hover:text-stone-800 transition-all" data-cat="${cat}">${cat}</button>`).join('')}
      </div>` : ''}

      <div id="gallery-public-grid" class="gallery-grid reveal">
        ${images.map((img: any, i: number) => `
          <div class="gallery-item cursor-pointer" data-cat="${img.category || ''}" onclick='openLightbox(${lbImages}, ${i})'>
            <img src="${img.image_url}" alt="${img.alt_text || img.caption || 'Gallery'}" loading="lazy">
            ${img.caption ? `<div class="px-2 py-2 text-xs text-stone-400 font-light">${img.caption}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <style>
    .active-gal { background: #1c1917 !important; color: #fff !important; border-color: #1c1917 !important; }
  </style>
  <script>
    function filterGalleryPub(cat) {
      document.querySelectorAll('.gal-pub-filter').forEach(b => b.classList.toggle('active-gal', b.dataset.cat === cat));
      document.querySelectorAll('#gallery-public-grid .gallery-item').forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
      });
    }
  </script>`
}

function renderTestimonials(section: any): string {
  const defaultTestimonials = [
    { name: 'Sarah & Michael Chen', project: 'Residential — Penthouse Suite', text: 'Lumière transformed our penthouse into an absolute dream. Every detail was considered with such precision and artistry. The result exceeded even our highest expectations.' },
    { name: 'James Hartwell', project: 'Commercial — Hartwell & Co. HQ', text: 'Our new office space has completely changed how our team collaborates. The design perfectly balances our brand identity with practical functionality. Truly exceptional work.' },
    { name: 'Elena Marchetti', project: 'Residential — Townhouse', text: 'Working with this team was an absolute joy. They listened to our vision, guided us with expert taste, and delivered a home that feels both timeless and deeply personal.' },
  ]
  return `
  <section id="testimonials" class="py-24 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-16 reveal">
        <p class="text-xs tracking-widest uppercase text-gold mb-4 font-light">Client Stories</p>
        <h2 class="font-serif text-4xl lg:text-5xl font-light text-stone-800 mb-4">${section.title}</h2>
        <div class="w-16 h-0.5 bg-gold mx-auto my-5"></div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${defaultTestimonials.map((t, i) => `
          <div class="testimonial-card p-8 reveal" style="animation-delay:${i * 0.1}s">
            <div class="flex gap-1 mb-5">
              ${Array(5).fill('<i class="fas fa-star text-gold text-xs"></i>').join('')}
            </div>
            <p class="font-serif text-lg font-light text-stone-700 leading-relaxed mb-6 italic">"${t.text}"</p>
            <div>
              <p class="font-medium text-stone-800 text-sm">${t.name}</p>
              <p class="text-stone-400 text-xs font-light mt-1">${t.project}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>`
}

function renderContact(section: any): string {
  return `
  <section id="contact" class="py-24 lg:py-32 bg-stone-900 text-white">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <div class="reveal">
          <p class="text-xs tracking-widest uppercase text-gold mb-4 font-light">Reach Out</p>
          <h2 class="font-serif text-4xl lg:text-5xl font-light text-white mb-4">${section.title}</h2>
          <div class="w-16 h-0.5 bg-gold my-6"></div>
          ${section.description ? `<p class="text-stone-400 font-light leading-relaxed mb-10">${section.description}</p>` : ''}
          <div class="space-y-6">
            <div class="flex items-start gap-5">
              <div class="w-10 h-10 flex items-center justify-center border border-stone-700 flex-shrink-0 mt-1">
                <i class="fas fa-phone text-gold text-sm"></i>
              </div>
              <div>
                <p class="text-xs tracking-widest uppercase text-stone-500 mb-1 font-light">Phone</p>
                <p class="text-stone-200 font-light" id="footer-phone">+1 (555) 234-5678</p>
              </div>
            </div>
            <div class="flex items-start gap-5">
              <div class="w-10 h-10 flex items-center justify-center border border-stone-700 flex-shrink-0 mt-1">
                <i class="fas fa-envelope text-gold text-sm"></i>
              </div>
              <div>
                <p class="text-xs tracking-widest uppercase text-stone-500 mb-1 font-light">Email</p>
                <p class="text-stone-200 font-light" id="footer-email">hello@lumiereinteriors.com</p>
              </div>
            </div>
            <div class="flex items-start gap-5">
              <div class="w-10 h-10 flex items-center justify-center border border-stone-700 flex-shrink-0 mt-1">
                <i class="fas fa-map-marker-alt text-gold text-sm"></i>
              </div>
              <div>
                <p class="text-xs tracking-widest uppercase text-stone-500 mb-1 font-light">Studio</p>
                <p class="text-stone-200 font-light" id="footer-address">123 Design District, New York, NY 10001</p>
              </div>
            </div>
          </div>
        </div>
        <div class="reveal">
          <form id="contact-form" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="text-xs tracking-widest uppercase text-stone-400 font-light block mb-2">Name *</label>
                <input type="text" name="name" required class="form-input bg-stone-800 border-stone-700 text-white placeholder-stone-600 focus:border-gold" placeholder="Your full name">
              </div>
              <div>
                <label class="text-xs tracking-widest uppercase text-stone-400 font-light block mb-2">Email *</label>
                <input type="email" name="email" required class="form-input bg-stone-800 border-stone-700 text-white placeholder-stone-600 focus:border-gold" placeholder="your@email.com">
              </div>
            </div>
            <div>
              <label class="text-xs tracking-widest uppercase text-stone-400 font-light block mb-2">Phone</label>
              <input type="tel" name="phone" class="form-input bg-stone-800 border-stone-700 text-white placeholder-stone-600 focus:border-gold" placeholder="+1 (555) 000-0000">
            </div>
            <div>
              <label class="text-xs tracking-widest uppercase text-stone-400 font-light block mb-2">Message *</label>
              <textarea name="message" rows="5" required class="form-input bg-stone-800 border-stone-700 text-white placeholder-stone-600 focus:border-gold resize-none" placeholder="Tell us about your project..."></textarea>
            </div>
            <button type="submit" class="w-full py-4 bg-gold text-white text-sm tracking-widest uppercase font-light hover:bg-gold-dark transition-colors duration-300">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>`
}

function renderCustomSection(section: any): string {
  const images = section.images
  return `
  <section id="${section.slug}" class="py-24 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-16 reveal">
        ${section.subtitle ? `<p class="text-xs tracking-widest uppercase text-gold mb-4 font-light">${section.subtitle}</p>` : ''}
        <h2 class="font-serif text-4xl lg:text-5xl font-light text-stone-800 mb-4">${section.title}</h2>
        <div class="w-16 h-0.5 bg-gold mx-auto my-5"></div>
        ${section.description ? `<p class="text-stone-500 font-light max-w-2xl mx-auto leading-relaxed">${section.description}</p>` : ''}
      </div>
      ${images.length > 0 ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
          ${images.map((img: any, i: number) => `
            <div class="overflow-hidden cursor-pointer" onclick="openLightbox(${JSON.stringify(images.map((x: any) => ({ src: x.image_url, alt: x.alt_text || '', caption: x.caption || '' })))}, ${i})">
              <img src="${img.image_url}" alt="${img.alt_text || img.caption || ''}" class="w-full h-56 object-cover hover:scale-105 transition-transform duration-700">
              ${img.caption ? `<p class="mt-2 text-sm text-stone-500 font-light">${img.caption}</p>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  </section>`
}

export function homePage(settings: Record<string, string>, sections: any[]): string {
  const content = sections.map(renderSection).join('\n')
  return publicLayout(settings.company_name || 'Home', content, settings)
}
