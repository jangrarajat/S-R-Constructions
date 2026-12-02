import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { projects, categories } from '../data/projects';
import { site } from '../data/site';
import { prefersReducedMotion } from '../utils/animations';
import CTASection from '../components/sections/CTASection';

gsap.registerPlugin(Flip);

const HERO_IMAGES = [
  '/images/projects-hero.jpg',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80',
];

export default function Projects() {
  const [active, setActive] = useState('all');
  const gridRef = useRef(null);
  const itemsRef = useRef({});
  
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
    <div>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[70vh] md:pb-24 md:pt-52">
        {/* Background Image Layer */}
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
          
          {/* Dark Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">Selected Work</p>
          <h1 className="max-w-5xl font-display text-mega font-extrabold uppercase leading-[0.88] tracking-tightest text-warmwhite">
            Projects.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            A portfolio of residential, commercial, industrial, infrastructure and interior work — each one delivered to the same standard.
          </p>
        </div>
      </section>

      <section className="sticky top-[68px] z-40 border-y border-warmwhite/10 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-6 py-4 md:gap-4 md:px-10">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => handleFilter(c.id)}
              className={`whitespace-nowrap px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                active === c.id ? 'bg-orange text-ink' : 'text-warmwhite/70 hover:text-warmwhite'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 md:py-24">
        <div ref={gridRef} className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:gap-8 md:px-10">
          {filtered.map((p, i) => {
            const wide = i % 5 === 0;
            return (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                data-project
                data-cursor="View Project"
                ref={(el) => (itemsRef.current[p.slug] = el)}
                className={`group block ${wide ? 'sm:col-span-2' : ''}`}
              >
                <div className="overflow-hidden">
                  <img
                    src={p.cover}
                    alt={p.title}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${wide ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-orange">
                      {p.categoryLabel} — {p.year}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-warmwhite transition-colors group-hover:text-orange md:text-2xl">
                      {p.title}
                    </h2>
                    <p className="mt-1 text-sm text-concrete">{p.location}</p>
                  </div>
                  <ArrowUpRight size={20} className="mt-1 shrink-0 text-warmwhite transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <CTASection />
    </div>
  );
}