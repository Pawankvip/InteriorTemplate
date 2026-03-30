-- Default admin user (password: admin123 - SHA-256 hashed)
INSERT OR IGNORE INTO admin_users (email, password_hash, name) VALUES 
  ('admin@interior.com', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'Admin User');

-- Default site settings
INSERT OR IGNORE INTO site_settings (key, value) VALUES
  ('company_name', 'Lumière Interiors'),
  ('company_tagline', 'Crafting Spaces That Inspire'),
  ('company_email', 'hello@lumiereinteriors.com'),
  ('company_phone', '+1 (555) 234-5678'),
  ('company_address', '123 Design District, New York, NY 10001'),
  ('hero_title', 'We Design Spaces That Tell Your Story'),
  ('hero_subtitle', 'Award-winning interior design studio crafting bespoke residential and commercial spaces with a timeless aesthetic.'),
  ('about_text', 'Founded in 2010, Lumière Interiors has been transforming spaces into extraordinary experiences. Our team of passionate designers blends creativity with functionality to deliver interiors that exceed expectations.'),
  ('instagram_url', '#'),
  ('facebook_url', '#'),
  ('pinterest_url', '#'),
  ('linkedin_url', '#'),
  ('footer_text', '© 2024 Lumière Interiors. All rights reserved.');

-- Default sections
INSERT OR IGNORE INTO sections (id, title, slug, subtitle, description, type, status, display_order) VALUES
  (1, 'Hero', 'hero', 'Welcome to Lumière Interiors', 'Crafting bespoke interiors for discerning clients', 'hero', 'published', 1),
  (2, 'About Us', 'about', 'Our Story', 'We are a team of passionate interior designers dedicated to creating beautiful, functional spaces that reflect your unique personality and lifestyle.', 'about', 'published', 2),
  (3, 'Services', 'services', 'What We Offer', 'From concept to completion, we offer a comprehensive range of interior design services tailored to your needs.', 'services', 'published', 3),
  (4, 'Projects', 'projects', 'Our Portfolio', 'Explore our curated collection of completed projects spanning residential, commercial, and hospitality spaces.', 'portfolio', 'published', 4),
  (5, 'Gallery', 'gallery', 'Visual Inspiration', 'A curated visual journey through our most stunning design moments.', 'gallery', 'published', 5),
  (6, 'Testimonials', 'testimonials', 'What Our Clients Say', 'Real experiences from our valued clients who trusted us with their spaces.', 'testimonials', 'published', 6),
  (7, 'Contact', 'contact', 'Get In Touch', 'Ready to transform your space? We would love to hear from you.', 'contact', 'published', 7);

-- Sample images for projects section
INSERT OR IGNORE INTO section_images (section_id, image_url, caption, alt_text, is_featured, display_order) VALUES
  (4, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80', 'Modern Living Room', 'Modern minimalist living room with neutral tones', 1, 1),
  (4, 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', 'Luxury Kitchen', 'Contemporary luxury kitchen design', 0, 2),
  (4, 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80', 'Master Bedroom', 'Serene master bedroom with soft lighting', 0, 3),
  (4, 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80', 'Home Office', 'Elegant home office with custom shelving', 0, 4),
  (4, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', 'Dining Area', 'Open-plan dining with statement lighting', 0, 5),
  (4, 'https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=800&q=80', 'Bathroom Oasis', 'Spa-like master bathroom retreat', 0, 6);

-- Sample images for gallery section
INSERT OR IGNORE INTO section_images (section_id, image_url, caption, alt_text, is_featured, display_order) VALUES
  (5, 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80', 'Living Space', 'Bright and airy living space', 1, 1),
  (5, 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80', 'Bedroom Suite', 'Luxurious bedroom suite design', 0, 2),
  (5, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80', 'Cozy Corner', 'Warm and inviting reading corner', 0, 3),
  (5, 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80', 'Lounge Area', 'Contemporary lounge with textured walls', 0, 4),
  (5, 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80', 'Kitchen Island', 'Marble kitchen island centerpiece', 0, 5),
  (5, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 'Exterior View', 'Modern home exterior design', 0, 6),
  (5, 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80', 'Staircase', 'Sculptural floating staircase', 0, 7),
  (5, 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=800&q=80', 'Study Room', 'Elegant study with custom millwork', 0, 8);

-- Hero image
INSERT OR IGNORE INTO section_images (section_id, image_url, caption, alt_text, is_featured, display_order) VALUES
  (1, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80', 'Hero Background', 'Luxury interior design showcase', 1, 1);
