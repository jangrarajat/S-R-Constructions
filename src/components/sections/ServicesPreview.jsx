import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../../data/services';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import RevealImage from '../ui/RevealImage';
import SectionHeading from '../ui/SectionHeading';

const FEATURED_SLUGS = [
  'civil-engineering',
  'structural-engineering',
  'mechanical-engineering',
  'electrical-engineering',
];

export default function ServicesPreview() {
  const scope = useRevealOnScroll();
  const preview = FEATURED_SLUGS.map((slug) => services.find((s) => s.slug === slug)).filter(Boolean);

  return (
    <section ref={scope} className="bg-ink py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="What We Do" title={<>Services engineered<br />for every scale.</>} />
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.18em] text-buttermilk transition hover:text-lemon"
            data-reveal
          >
            All Services
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="mt-16 space-y-12 md:mt-24 md:space-y-24">
          {preview.map((s, i) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              data-reveal
              data-cursor="View Service"
              className={`group grid items-center gap-8 border-t border-buttermilk/10 pt-8 md:grid-cols-12 md:gap-16 ${
                i % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={`md:col-span-6 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <RevealImage
                  src={s.image}
                  alt={s.title}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className={`md:col-span-6 ${i % 2 === 1 ? 'md:order-1 md:pr-12' : 'md:pl-12'}`}>
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl font-normal text-gold md:text-7xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-normal tracking-tight text-buttermilk transition-colors group-hover:text-lemon md:text-5xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-concrete md:text-base">
                  {s.short}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-buttermilk transition group-hover:text-lemon">
                  Explore Service <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}