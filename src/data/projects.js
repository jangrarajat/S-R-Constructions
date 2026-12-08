export const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'infrastructure', label: 'Infrastructure' },

];

export const projects = [
  {
    slug: 'havells-india-ltd.',
    title: 'Havells India Ltd.',
    category: 'commercial',
    categoryLabel: 'Commercial',
    location: 'Bandra Kurla Complex, Mumbai',
    year: 2023,
    size: 'Landscape',
    hero: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796490481/PhotoshopExtension_Image_6_lhee7h.png',
    cover: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796490481/PhotoshopExtension_Image_6_lhee7h.png',
    summary:
      'A 28-storey Grade-A office tower with a double-skin facade that cuts solar gain by 34% without sacrificing daylight.',
    overview:
      'Vertica was conceived as a workplace that could flex between single-tenant and multi-tenant use. The structural grid was optimised to give every floor a column-free span of 12 metres, and a double-skin facade mediates Mumbai\'s aggressive climate.',
    specs: [
      { label: 'Built-up Area', value: '68,000 sq.m' },
      { label: 'Floors', value: '28 + 3 basement' },
      { label: 'Structure', value: 'RCC core with steel frame' },
      { label: 'Certification', value: 'IGBC Gold (target)' },
      { label: 'Duration', value: '38 months' },
    ],
    challenge:
      'The site sat atop an existing metro tunnel, constraining foundation loads and vibration during construction.',
    solution:
      'A raft foundation with vibration-isolated piling was designed in collaboration with the metro authority, and all heavy operations were scheduled outside peak transit hours.',
    process: ['Site audit & metro coordination', 'Foundation engineering', 'Core & shell', 'Facade installation', 'Fit-out coordination', 'Handover'],
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    slug: 'shapoorji-pallonji-company',
    title: 'Shapoorji pallonji company',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Alibaug, Maharashtra',
    year: 2022,
    size: 'Portrait',
    hero: 'https://srconstructions.net/Image52.png',
    cover: 'https://srconstructions.net/Image52.png',
    summary:
      'A weekend home in board-formed concrete that emerges from the landscape rather than sitting on it.',
    overview:
      'Villa Monolith is a 4-bedroom residence organised around a central courtyard. Board-formed concrete walls provide thermal mass and texture, while deep reveals shade the glazing from the western sun.',
    specs: [
      { label: 'Plot Area', value: '2,400 sq.m' },
      { label: 'Built-up Area', value: '640 sq.m' },
      { label: 'Structure', value: 'RCC with exposed concrete' },
      { label: 'Duration', value: '22 months' },
    ],
    challenge:
      'Coastal humidity and salt-laden air demanded materials that would age gracefully without constant maintenance.',
    solution:
      'Marine-grade fixings, a sealed concrete system and teak joinery were used throughout, with all steel work galvanised and powder-coated.',
    process: ['Coastal site survey', 'Structural design', 'Concrete formwork trials', 'Construction', 'Landscape', 'Handover'],
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    slug: 'dwarka-golf-course',
    title: 'Dwarka Golf Course',
    category: 'industrial',
    categoryLabel: 'Industrial',
    location: 'Bhiwandi, Maharashtra',
    year: 2023,
    size: 'Landscape',
    hero: 'https://srconstructions.net/Image57.png',
    cover: 'https://srconstructions.net/Image57.png',
    summary:
      'A 9-acre logistics hub with 32,000 sq.m of warehousing, engineered for 24-hour operations.',
    overview:
      'Meridian was designed around truck flow. Separate ingress and egress, 18 loading docks and a 40-metre turning radius keep the park moving at peak hours.',
    specs: [
      { label: 'Site Area', value: '9 acres' },
      { label: 'Warehouse Area', value: '32,000 sq.m' },
      { label: 'Clear Height', value: '12 metres' },
      { label: 'Docks', value: '18' },
      { label: 'Duration', value: '16 months' },
    ],
    challenge:
      'The site was flood-prone during monsoon, with a high water table.',
    solution:
      'The finished floor level was raised 1.8 metres above the road, with a perimeter drainage channel and on-site retention pond.',
    process: ['Site grading', 'PEB erection', 'Flooring', 'MEP & fire systems', 'Dock installation', 'Handover'],
    gallery: [
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    slug: 'rainbow-childrens-medicare',
    title: 'Rainbow Childrens Medicare',
    category: 'renovation',
    categoryLabel: 'Renovation',
    location: 'Lower Parel, Mumbai',
    year: 2021,
    size: 'Portrait',
    hero: 'https://srconstructions.net/Image58.png',
    cover: 'https://srconstructions.net/Image58.png',
    summary:
      'A 1920s textile mill converted into a creative workspace, retaining its industrial bones.',
    overview:
      'The Foundry Loft preserves the original cast-iron columns, exposed brick and sawtooth roof, inserting a new steel mezzanine and services spine without touching the heritage fabric.',
    specs: [
      { label: 'Built-up Area', value: '3,200 sq.m' },
      { label: 'Heritage Status', value: 'Grade III' },
      { label: 'Structure', value: 'Cast iron + new steel' },
      { label: 'Duration', value: '14 months' },
    ],
    challenge:
      'The structure was load-restricted, and heritage rules prohibited visible alterations to the facade.',
    solution:
      'A lightweight steel mezzanine was independently founded, and all new services were routed through the existing floor zone.',
    process: ['Structural audit', 'Heritage approvals', 'Selective demolition', 'Steel insertion', 'Services', 'Handover'],
    gallery: [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    slug: 'jRG-autimotive-industries',
    title: 'JRG Autimotive Industries',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    location: 'Uran, Maharashtra',
    year: 2020,
    size: 'Landscape',
    hero: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796490482/PhotoshopExtension_Image_2_ec1gtl.png',
    cover: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796490482/PhotoshopExtension_Image_2_ec1gtl.png',
    summary:
      'A 420-metre balanced-cantilever bridge connecting two coastal communities.',
    overview:
      'The bridge carries a two-lane road across a tidal creek, engineered for 100-year design life and monsoon surge conditions.',
    specs: [
      { label: 'Span', value: '420 metres' },
      { label: 'Deck Width', value: '11 metres' },
      { label: 'Design Life', value: '100 years' },
      { label: 'Duration', value: '30 months' },
    ],
    challenge:
      'Tidal currents and a soft creek bed made conventional piling impossible.',
    solution:
      'Well foundations were sunk to bedrock using pneumatic caissons, with all in-water work scheduled around tidal windows.',
    process: ['Marine survey', 'Caisson sinking', 'Pier construction', 'Deck cantilevering', 'Surfacing', 'Opening'],
    gallery: [
      'https://images.unsplash.com/photo-1473042904451-00171c69419d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    slug: 'karma-lakeland-at-nh-48',
    title: 'Karma Lakeland at NH-48',
    category: 'interior',
    categoryLabel: 'Interior',
    location: 'Juhu, Mumbai',
    year: 2024,
    size: 'Portrait',
    hero: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796490479/PhotoshopExtension_Image_1_rgkdyj.png',
    cover: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796490479/PhotoshopExtension_Image_1_rgkdyj.png',
    summary:
      'A sea-facing penthouse interior built around a single block of grey travertine.',
    overview:
      'Every element in the Quarry House relates to a central travertine monolith that houses storage, a bar and a sculptural stair. The palette is deliberately narrow: stone, oak, linen and brass.',
    specs: [
      { label: 'Built-up Area', value: '420 sq.m' },
      { label: 'Scope', value: 'Turnkey interior' },
      { label: 'Duration', value: '9 months' },
    ],
    challenge:
      'The 40mm travertine slabs had to be book-matched across an 8-metre span with no visible joints.',
    solution:
      'Slabs were dry-laid at the quarry, numbered, then re-assembled on site with a 1mm tolerance.',
    process: ['Design development', 'Material sourcing', 'Joinery shop', 'Site fit-out', 'Styling', 'Handover'],
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80',
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);