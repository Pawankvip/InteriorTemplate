-- Seed projects
INSERT OR IGNORE INTO projects (id, title, slug, category, location, year, description, short_desc, status, is_featured, display_order) VALUES
  (1, 'The Hudson Penthouse', 'hudson-penthouse', 'Residential', 'New York, NY', '2024', 'A stunning full-floor penthouse transformation on the Upper West Side. We reimagined every square foot of this 4,200 sq ft residence with bespoke joinery, custom furniture, and a warm neutral palette punctuated by organic textures and curated art. Floor-to-ceiling windows were dressed with motorized sheers to frame the Hudson River views.', 'Full-floor penthouse on the Upper West Side, reimagined with bespoke joinery and organic textures.', 'published', 1, 1),
  (2, 'Hartwell & Co. Headquarters', 'hartwell-hq', 'Commercial', 'Manhattan, NY', '2023', 'A 12,000 sq ft corporate headquarters designed to reflect the firm''s heritage while inspiring the next generation of talent. We created distinct zones for focused work, collaboration, and client entertainment — all unified by a sophisticated material palette of walnut, smoked brass, and woven textiles.', 'A 12,000 sq ft HQ balancing heritage and innovation across focused work and collaboration zones.', 'published', 1, 2),
  (3, 'Casa Marchetti', 'casa-marchetti', 'Residential', 'Tribeca, NY', '2023', 'This Tribeca townhouse renovation blended Italian elegance with New York energy. Working closely with the Marchetti family, we preserved the building''s 1890s bones while introducing a contemporary interior language of limewashed walls, Calacatta marble, and vintage Italian furnishings sourced from Milan.', 'A Tribeca townhouse blending 1890s bones with Italian elegance and Calacatta marble.', 'published', 0, 3),
  (4, 'The Rosewood Boutique Hotel', 'rosewood-hotel', 'Hospitality', 'Brooklyn, NY', '2024', 'Thirty individually designed rooms, a lobby bar, and rooftop terrace for this boutique hotel in Williamsburg. Each floor tells a chapter of Brooklyn''s industrial heritage through custom murals, reclaimed materials, and artist-commissioned furniture pieces.', '30 individually designed rooms weaving Brooklyn''s industrial heritage into every detail.', 'published', 1, 4),
  (5, 'Sky Loft — Financial District', 'sky-loft', 'Residential', 'New York, NY', '2022', 'A bachelor pad reimagined as a sophisticated urban retreat. Dark oak floors, concrete accents, and a monochromatic art collection create a dramatic backdrop for entertaining. The kitchen and primary suite were completely rebuilt with integrated smart-home technology throughout.', 'A sophisticated urban retreat with dark oak, concrete, and integrated smart-home technology.', 'published', 0, 5),
  (6, 'Maison Duval — East Hampton', 'maison-duval', 'Residential', 'East Hampton, NY', '2022', 'A Hamptons summer home designed for effortless indoor-outdoor living. Bleached oak floors run throughout the open-plan ground floor, connecting the kitchen, dining, and living areas to a wraparound deck and pool. Linen, rattan, and coastal ceramics complete the relaxed luxe aesthetic.', 'A Hamptons home designed for effortless indoor-outdoor living with a relaxed luxe aesthetic.', 'published', 0, 6);

-- Project images for Hudson Penthouse
INSERT OR IGNORE INTO project_images (project_id, image_url, caption, alt_text, is_cover, display_order) VALUES
  (1, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80', 'Main Living Area', 'Penthouse living room with floor-to-ceiling windows', 1, 1),
  (1, 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80', 'Master Bedroom', 'Serene master bedroom with custom joinery', 0, 2),
  (1, 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80', 'Home Study', 'Elegant home study with built-in shelving', 0, 3),
  (1, 'https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=900&q=80', 'Master Bathroom', 'Spa-inspired master bathroom', 0, 4);

-- Project images for Hartwell HQ
INSERT OR IGNORE INTO project_images (project_id, image_url, caption, alt_text, is_cover, display_order) VALUES
  (2, 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80', 'Main Reception', 'Corporate reception area with walnut and brass', 1, 1),
  (2, 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=80', 'Boardroom', 'Executive boardroom with city views', 0, 2),
  (2, 'https://images.unsplash.com/photo-1600508774634-4e11d34730e2?w=900&q=80', 'Open Workspace', 'Collaborative open-plan workspace', 0, 3);

-- Project images for Casa Marchetti
INSERT OR IGNORE INTO project_images (project_id, image_url, caption, alt_text, is_cover, display_order) VALUES
  (3, 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80', 'Kitchen', 'Calacatta marble kitchen with Italian finishes', 1, 1),
  (3, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80', 'Dining Room', 'Formal dining with vintage Italian furnishings', 0, 2),
  (3, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80', 'Reading Nook', 'Cosy reading nook with limewashed walls', 0, 3);

-- Project images for Rosewood Hotel
INSERT OR IGNORE INTO project_images (project_id, image_url, caption, alt_text, is_cover, display_order) VALUES
  (4, 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=80', 'Lobby Bar', 'Intimate lobby bar with custom murals', 1, 1),
  (4, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80', 'Guest Suite', 'Individually designed guest suite', 0, 2),
  (4, 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=900&q=80', 'Rooftop Terrace', 'Rooftop terrace with Manhattan skyline', 0, 3);

-- Project images for Sky Loft
INSERT OR IGNORE INTO project_images (project_id, image_url, caption, alt_text, is_cover, display_order) VALUES
  (5, 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=80', 'Living Room', 'Dark and dramatic living space', 1, 1),
  (5, 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=80', 'Bedroom', 'Moody bedroom retreat', 0, 2);

-- Project images for Maison Duval
INSERT OR IGNORE INTO project_images (project_id, image_url, caption, alt_text, is_cover, display_order) VALUES
  (6, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80', 'Exterior', 'Hamptons home exterior with wraparound deck', 1, 1),
  (6, 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=900&q=80', 'Living Room', 'Open-plan living with bleached oak floors', 0, 2),
  (6, 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=900&q=80', 'Study', 'Light-filled study with coastal tones', 0, 3);

-- Gallery images with categories
INSERT OR IGNORE INTO gallery_images (image_url, caption, alt_text, category, is_featured, display_order) VALUES
  ('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80', 'Modern Living Room', 'Modern minimalist living room', 'Living Rooms', 1, 1),
  ('https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80', 'Bright Open Plan', 'Bright and airy open-plan living', 'Living Rooms', 0, 2),
  ('https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80', 'Lounge Corner', 'Warm lounge corner with textured walls', 'Living Rooms', 0, 3),
  ('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', 'Marble Kitchen', 'Contemporary kitchen with marble island', 'Kitchens', 1, 4),
  ('https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80', 'Kitchen Island', 'Statement marble kitchen island', 'Kitchens', 0, 5),
  ('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80', 'Master Bedroom', 'Serene master bedroom', 'Bedrooms', 1, 6),
  ('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80', 'Bedroom Suite', 'Luxurious bedroom suite', 'Bedrooms', 0, 7),
  ('https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=800&q=80', 'Spa Bathroom', 'Spa-like master bathroom', 'Bathrooms', 1, 8),
  ('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80', 'Reading Nook', 'Warm and inviting reading nook', 'Details', 0, 9),
  ('https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80', 'Home Office', 'Elegant home office with custom shelving', 'Details', 0, 10),
  ('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 'Exterior', 'Modern home exterior', 'Exteriors', 1, 11),
  ('https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80', 'Staircase', 'Sculptural floating staircase', 'Details', 0, 12);
