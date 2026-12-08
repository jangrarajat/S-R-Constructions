import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { projects, categories } from '../data/projects';
import { site } from '../data/site';
import { prefersReducedMotion } from '../utils/animations';
import CTASection from '../components/sections/CTASection';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';

gsap.registerPlugin(Flip);

const HERO_IMAGES = [
  '/images/projects-hero.jpg',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80',
];

// Major Projects Data
const majorProjectsData = [
  { id: '01', name: 'Aishani Constructions Pvt. Ltd. C/O Havells India Ltd., Alwar, Rajasthan (VDF Flooring Work)', year: '2021-22' },
  { id: '02', name: 'Aishani Constructions Pvt. Ltd. C/O QRG Hospital, Faridabad, Haryana (Room Addition, Alteration, Waterproofing, Plaster, Painting Work)', year: '2022-23' },
  { id: '03', name: 'Taj Hotels, Diplomatic Enclave, New Delhi (New Toilet, Waterproofing, Plaster Repair, Painting and Outer Development Work)', year: '2022-23' },
  { id: '04', name: 'SGDC India Ltd. C/O Delhi Development Authority, Dwarka, Delhi (Cart Path Work and Misc. Work)', year: '2022-23 / 2023-24' },
  { id: '05', name: 'Shapoorji Pallonji and Co. Pvt. Ltd. C/O Indian Oil Technology Development Center (VDF Flooring Work)', year: '2023-24' },
  { id: '06', name: 'Rainbow Children’s Medicare Ltd., Gurugram, Haryana (Sheet Barricading Work at Sector-44, 56)', year: '2023-24' },
  { id: '07', name: 'JRG Automotive Industries Pvt. Ltd., Bawal, Rewari, Haryana (Industrial Growth Center - Phase II)', year: '2024-25' },
  { id: '08', name: 'Golf Design India C/O Karma Lakeland, NH-48, Sector-80, Gurgaon, Haryana', year: '2024-25' },
  { id: '09', name: 'Karma Lakeland’s Pvt. Ltd., NH-48, Sector-80, Gurgaon, Haryana (On Going Project)', year: '2024-25' },
  { id: '10', name: 'Rainbow Children’s Medicare Ltd., Gurugram, Haryana (Height Extension of Sheet Barricading Work at Sector-44, 56)', year: '2024-25' },
  { id: '11', name: 'Aishani Constructions Pvt. Ltd. C/O Havells India Ltd., Alwar, Rajasthan (Preparation of Site Grade with Paver Work)', year: '2025-26' },
];

export default function Projects() {
  const scope = useRevealOnScroll();
  const [active, setActive] = useState('all');
  const gridRef = useRef(null);
  
  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const currentSrc = HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= HERO_IMAGES.length;

  useEffect(() => {
    document.title = `Projects — ${site.name}`;
  }, []);

  const handleFilter = (id) => {
    if (id === active) return;
    const grid = gridRef.current;
    if (!grid) return;

    if (prefersReducedMotion()) {
      setActive(id);
      return;
    }

    const allItems = Array.from(grid.querySelectorAll('[data-project]'));
    const state = Flip.getState(allItems);
    setActive(id);

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.7,
        ease: 'power3.inOut',
        absolute: true,
        stagger: 0.03,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.4 }),
      });
    });
  };

  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <div ref={scope}>
      {/* Hero Section */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[70vh] md:pb-24 md:pt-52">
        <div className="absolute inset-0 z-0">
          {!allFailed && (
            <img
              key={currentSrc}
              src={currentSrc}
              alt="Construction projects"
              className={`h-full w-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={(e) => { if (e.target.naturalWidth > 0) setImgLoaded(true); else setSrcIndex(i => i + 1); }}
              onError={() => setSrcIndex(i => i + 1)}
            />
          )}
          {!imgLoaded && !allFailed && <div className="absolute inset-0 animate-pulse bg-charcoal" />}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">Selected Work</p>
          <h1 className="max-w-5xl font-display text-mega font-normal uppercase leading-[0.88] tracking-tightest text-buttermilk">
            Projects.
          </h1>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[68px] z-40 border-y border-buttermilk/10 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-6 py-4 md:gap-6 md:px-10">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => handleFilter(c.id)}
              className={`whitespace-nowrap font-display text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                active === c.id 
                  ? 'text-lemon border-b border-lemon pb-1' 
                  : 'text-buttermilk/50 hover:text-buttermilk pb-1 border-b border-transparent'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="bg-ink py-16 md:py-24">
        <div ref={gridRef} className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:gap-10 md:px-10">
          {filtered.map((p, i) => {
            const isWide = i % 4 === 3; 
            return (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                data-project
                data-cursor="View Project"
                className={`group block ${isWide ? 'sm:col-span-2' : ''}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.cover}
                    alt={p.title}
                    decoding="async"
                    className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 ${
                      isWide ? 'aspect-[21/9]' : 'aspect-[4/5]'
                    }`}
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-ink/40 p-6 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                    <p className="translate-y-4 font-display text-xs uppercase tracking-[0.2em] text-lemon transition-transform duration-500 group-hover:translate-y-0">
                      {p.categoryLabel} — {p.year}
                    </p>
                    <h2 className="mt-2 translate-y-4 font-display text-3xl font-bold text-buttermilk transition-transform duration-500 delay-75 group-hover:translate-y-0 md:text-4xl">
                      {p.title}
                    </h2>
                    <p className="mt-1 translate-y-4 text-sm text-buttermilk/80 transition-transform duration-500 delay-100 group-hover:translate-y-0">
                      {p.location}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 group-hover:opacity-0 transition-opacity duration-300">
                  <div>
                    <h2 className="font-display text-xl font-bold text-buttermilk md:text-2xl">
                      {p.title}
                    </h2>
                    <p className="mt-1 text-sm text-concrete">{p.location}</p>
                  </div>
                  <ArrowUpRight size={20} className="mt-1 shrink-0 text-buttermilk" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* NEW: Major Execution Portfolio Section */}
      <section className="border-t border-buttermilk/10 bg-starry py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow mb-4 text-lemon">Execution Portfolio</p>
              <h2 className="font-display text-4xl font-normal text-buttermilk md:text-5xl">
                Major Projects.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-concrete">
              A detailed overview of our execution capabilities, showcasing our commitment to quality across diverse sectors and clients.
            </p>
          </div>

          <div className="w-full">
            {/* Header Row (Hidden on Mobile) */}
            <div className="hidden border-b border-buttermilk/20 pb-4 md:grid md:grid-cols-12 md:gap-6">
              <div className="md:col-span-2 font-display text-xs font-semibold uppercase tracking-widest text-lemon">S.No.</div>
              <div className="md:col-span-8 font-display text-xs font-semibold uppercase tracking-widest text-lemon">Nature of Work / Client</div>
              <div className="md:col-span-2 font-display text-xs font-semibold uppercase tracking-widest text-lemon text-right">Year</div>
            </div>

            {/* List Rows */}
            <div className="flex flex-col">
              {majorProjectsData.map((project) => (
                <div 
                  key={project.id}
                  data-reveal
                  className="group grid grid-cols-1 gap-2 border-b border-buttermilk/10 py-6 transition-colors duration-300 hover:bg-ink/50 md:grid-cols-12 md:items-center md:gap-6 md:py-8 md:px-4 md:-mx-4"
                >
                  <div className="md:col-span-2 font-display text-lg text-buttermilk/50 transition-colors group-hover:text-lemon">
                    {project.id}
                  </div>
                  <div className="md:col-span-8 text-base font-medium leading-relaxed text-buttermilk">
                    {project.name}
                  </div>
                  <div className="md:col-span-2 text-sm font-semibold tracking-wider text-concrete md:text-right">
                    {project.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}