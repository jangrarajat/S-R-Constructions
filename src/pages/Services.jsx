import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import RevealImage from '../components/ui/RevealImage';
import CTASection from '../components/sections/CTASection';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import { site } from '../data/site';

const HERO_IMAGES = [
  '/images/services-hero.jpg',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=80',
];

export default function Services() {
  const scope = useRevealOnScroll();
  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const currentSrc = HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= HERO_IMAGES.length;

  useEffect(() => {
    document.title = `Services — ${site.name}`;
  }, []);

  return (
    <div ref={scope}>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[70vh] md:pb-24 md:pt-52">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          {!allFailed && (
            <img
              key={currentSrc}
              src={currentSrc}
              alt="Construction services"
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
          <p className="eyebrow mb-6">What We Do</p>
          <h1 className="max-w-5xl font-display text-mega font-extrabold uppercase leading-[0.88] tracking-tightest text-warmwhite">
            Services.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            Eight disciplines, one standard. Whether we're pouring a foundation or fitting the last hinge, the same team and the same rigour apply.
          </p>
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                data-reveal
                data-cursor="Explore"
                className="group block"
              >
                <div className="overflow-hidden">
                  <RevealImage
                    src={s.image}
                    alt={s.title}
                    className="aspect-[16/11] w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-orange">
                      {String(i + 1).padStart(2, '0')} — Service
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold tracking-tightest text-warmwhite transition-colors group-hover:text-orange md:text-3xl">
                      {s.title}
                    </h2>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-concrete">
                      {s.short}
                    </p>
                  </div>
                  <ArrowUpRight size={24} className="mt-1 shrink-0 text-warmwhite transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}