import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../../data/services';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import RevealImage from '../ui/RevealImage';
import SectionHeading from '../ui/SectionHeading';

export default function ServicesPreview() {
  const scope = useRevealOnScroll();
  const preview = services.slice(0, 4);

  return (
    <section ref={scope} className="bg-ink py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="What We Do" title={<>Services engineered<br />for every scale.</>} />
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.18em] text-warmwhite transition hover:text-orange"
            data-reveal
          >
            All Services
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="mt-16 space-y-6 md:mt-24">
          {preview.map((s, i) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              data-reveal
              data-cursor="View Service"
              className={`group grid items-stretch gap-6 border-t border-warmwhite/10 py-8 transition-colors hover:border-orange md:grid-cols-12 md:gap-10 ${
                i % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="order-2 flex items-start gap-6 md:order-1 md:col-span-1">
                <span className="font-display text-xs text-concrete">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="order-1 md:order-2 md:col-span-5">
                <RevealImage
                  src={s.image}
                  alt={s.title}
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="order-3 flex flex-col justify-between md:col-span-6 md:py-2">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tightest text-warmwhite transition-colors group-hover:text-orange md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-concrete md:text-base">
                    {s.short}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-warmwhite transition group-hover:text-orange">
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