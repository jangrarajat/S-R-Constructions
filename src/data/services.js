
export const services = [
  {
    slug: 'residential-construction',
    title: 'Residential Construction',
    short: 'Bespoke homes engineered for the way you live — from foundations to finishes.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    description:
      'We craft residences that balance architectural ambition with structural rigour. Every home is delivered with obsessive attention to detail, from the slab to the skirting.',
    scope: ['Custom villas & bungalows', 'Multi-family apartments', 'Luxury farmhouses', 'Turnkey interiors'],
    benefits: ['Dedicated project architect', 'Fixed-price contracts', 'Weekly progress reports', '10-year structural warranty'],
    approach:
      'We begin with your lifestyle brief, then translate it into a spatial language. Engineering, MEP and finishing teams work in parallel to compress timelines without compromise.',
  },
  {
    slug: 'commercial-construction',
    title: 'Commercial Construction',
    short: 'Workspaces, retail and hospitality builds that perform as hard as they look.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    description:
      'From boutique retail to Grade-A office towers, we build commercial spaces optimised for footfall, efficiency and long-term asset value.',
    scope: ['Office buildings', 'Retail & malls', 'Hotels & hospitality', 'Mixed-use developments'],
    benefits: ['Fast-track scheduling', 'LEED-aligned delivery', 'Tenant coordination', 'Post-handover support'],
    approach:
      'We model the build in 5D before breaking ground — cost, schedule and services integrated into a single source of truth.',
  },
  {
    slug: 'industrial-construction',
    title: 'Industrial Construction',
    short: 'Heavy-duty facilities built for uptime, safety and scale.',
    image:
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80',
    description:
      'Warehouses, plants and logistics hubs engineered for operational resilience. We understand that in industry, every hour of downtime has a price.',
    scope: ['Warehouses & logistics', 'Manufacturing plants', 'Cold storage', 'Process facilities'],
    benefits: ['PEB & RCC expertise', 'Statutory compliance', 'Fire & safety integration', 'Commissioning support'],
    approach:
      'Process-first planning. We design around your production flow, not the other way around.',
  },
  {
    slug: 'infrastructure-development',
    title: 'Infrastructure Development',
    short: 'Roads, bridges and public works delivered to civic standards.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80',
    description:
      'Civic and private infrastructure built with an eye on the next fifty years — resilient, maintainable and delivered on programme.',
    scope: ['Roads & highways', 'Bridges & flyovers', 'Water & drainage', 'Urban landscaping'],
    benefits: ['Government-approved QA', 'Traffic management planning', 'Monsoon-resilient design', 'Asset lifecycle costing'],
    approach:
      'We plan for public disruption first, then engineering. Communities are stakeholders, not obstacles.',
  },
  {
    slug: 'architectural-design',
    title: 'Architectural Design',
    short: 'Concept to construction drawings — architecture that earns its place.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80',
    description:
      'An in-house studio of architects and visualisers who design with buildability in mind. No beautiful drawings that cannot be built.',
    scope: ['Concept design', '3D visualisation', 'Working drawings', 'Approvals & liaison'],
    benefits: ['Design-build synergy', 'VR walkthroughs', 'Material palettes', 'Municipal approvals'],
    approach:
      'Design is a conversation between site, brief and budget. We hold all three in tension until the right answer emerges.',
  },
  {
    slug: 'renovation-remodeling',
    title: 'Renovation & Remodeling',
    short: 'Transform existing structures with surgical precision.',
    image:
      'https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=1600&q=80',
    description:
      'We retrofit, extend and reimagine buildings — often while they remain occupied. Sensitive to structure, neighbours and schedule.',
    scope: ['Structural retrofits', 'Heritage restoration', 'Extensions', 'Facade upgrades'],
    benefits: ['Occupied-site expertise', 'Dust & noise control', 'Structural audits', 'Phased handovers'],
    approach:
      'We survey before we promise. Every renovation begins with a structural and services audit so scope is grounded in reality.',
  },
  {
    slug: 'interior-construction',
    title: 'Interior Construction',
    short: 'Millwork, joinery and finishes executed to showroom tolerance.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    description:
      'Interiors are where construction becomes craft. Our joinery shop and site teams deliver tolerances measured in millimetres.',
    scope: ['Custom joinery', 'False ceilings', 'Stone & tile', 'MEP coordination'],
    benefits: ['In-house millwork', 'Sample-first process', 'Snag-free handover', 'As-built drawings'],
    approach:
      'We prototype. Full-scale mock-ups of key details are approved before production.',
  },
  {
    slug: 'project-management',
    title: 'Project Management',
    short: 'Owner-side representation that keeps cost, time and quality aligned.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80',
    description:
      'For clients who already have contractors, we act as owner-side project managers — the single throat to choke across design, procurement and site.',
    scope: ['Cost control', 'Schedule management', 'Contractor coordination', 'Quality audits'],
    benefits: ['Independent reporting', 'Risk registers', 'Cash-flow modelling', 'Contract administration'],
    approach:
      'We report in plain language. One dashboard, one weekly meeting, zero surprises.',
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);