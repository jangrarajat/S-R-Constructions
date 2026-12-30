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

const FEATURED_SLUGS = [
  'civil-engineering',
  'structural-engineering',
  'mechanical-engineering',
  'electrical-engineering',
];

export default function Services() {
  const scope = useRevealOnScroll();
  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const currentSrc = HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= HERO_IMAGES.length;

  const orderedServices = [
    ...FEATURED_SLUGS.map((slug) => services.find((s) => s.slug === slug)).filter(Boolean),
    ...services.filter((s) => !FEATURED_SLUGS.includes(s.slug)),
  ];

  useEffect(() => {
    document.title = `Services — ${site.name}`;
  }, []);

  return (
    <div ref={scope}>
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[70vh] md:pb-24 md:pt-52">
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
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6 text-lemon">What We Do</p>
          <h1 className="max-w-5xl font-display text-mega font-normal uppercase leading-[0.88] tracking-tightest text-buttermilk">
            Services.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            At {site.name}, we provide a full spectrum of construction solutions tailored to meet the unique needs of every client. With a commitment to precision, innovation, and integrity, we ensure that every project — big or small — is completed to the highest standards of quality and safety.
          </p>
        </div>
      </section>

      {/* Editorial Services List */}
      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="space-y-24 md:space-y-32">
            {orderedServices.map((s, i) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                data-reveal
                data-cursor="Explore"
                className={`group grid items-center gap-10 md:grid-cols-12 md:gap-16 ${
                  i % 2 !== 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className={`md:col-span-7 ${i % 2 !== 0 ? 'md:order-2' : ''}`}>
                  <RevealImage
                    src={s.image}
                    alt={s.title}
                    className="aspect-[16/10] w-full"
                    imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className={`flex flex-col justify-center md:col-span-5 ${i % 2 !== 0 ? 'md:order-1 md:text-right' : ''}`}>
                  <div className={`flex items-center gap-6 ${i % 2 !== 0 ? 'md:justify-end' : ''}`}>
                    <span className="font-display text-6xl font-normal text-charcoal md:text-8xl transition-colors duration-500 group-hover:text-lemon">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className={`h-px w-12 bg-buttermilk/20 ${i % 2 !== 0 ? 'hidden md:block' : ''}`} />
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-normal tracking-tightest text-buttermilk transition-colors group-hover:text-lemon md:text-5xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-concrete md:text-lg">
                    {s.short}
                  </p>
                  <div className={`mt-8 flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-buttermilk transition group-hover:text-lemon ${i % 2 !== 0 ? 'md:justify-end' : ''}`}>
                    Explore Service <ArrowUpRight size={16} />
                  </div>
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