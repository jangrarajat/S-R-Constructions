import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { getService, services } from '../data/services';
import { projects } from '../data/projects';
import RevealImage from '../components/ui/RevealImage';
import Button from '../components/ui/Button';
import CTASection from '../components/sections/CTASection';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import { site } from '../data/site';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  const scope = useRevealOnScroll();

  useEffect(() => {
    if (service) document.title = `${service.title} — ${site.name}`;
  }, [service]);

  if (!service) return <Navigate to="/services" replace />;

  const related = projects
    .filter((p) => {
      const map = {
        'residential-construction': 'residential',
        'commercial-construction': 'commercial',
        'industrial-construction': 'industrial',
        'infrastructure-development': 'infrastructure',
        'renovation-remodeling': 'renovation',
        'interior-construction': 'interior',
      };
      return p.category === map[service.slug];
    })
    .slice(0, 3);

  return (
    <div ref={scope}>
      <section className="relative flex min-h-[70vh] items-end bg-ink pt-40 md:min-h-[80vh]">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
          <Link to="/services" className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">
            ← All Services
          </Link>
          <h1 className="mt-6 max-w-4xl font-display text-giant font-bold leading-[0.9] tracking-tightest text-warmwhite">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-warmwhite/80">
            {service.short}
          </p>
        </div>
      </section>

      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-12 md:gap-16 md:px-10">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6" data-reveal>Overview</p>
            <p className="text-xl leading-relaxed text-warmwhite md:text-2xl" data-reveal>
              {service.description}
            </p>
            <p className="mt-6 text-base leading-relaxed text-concrete" data-reveal>
              {service.approach}
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="border-t border-warmwhite/15 pt-8" data-reveal>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-orange">
                Scope of Work
              </h3>
              <ul className="mt-6 space-y-4">
                {service.scope.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-warmwhite">
                    <Check size={16} className="mt-0.5 shrink-0 text-orange" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10 border-t border-warmwhite/15 pt-8" data-reveal>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-orange">
                Key Benefits
              </h3>
              <ul className="mt-6 space-y-4">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-warmwhite">
                    <Check size={16} className="mt-0.5 shrink-0 text-orange" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ink pb-24 md:pb-40">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10">
            <h2 className="font-display text-3xl font-bold tracking-tightest text-warmwhite md:text-5xl" data-reveal>
              Related projects.
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/projects/${p.slug}`}
                  data-reveal
                  data-cursor="View"
                  className="group block"
                >
                  <div className="overflow-hidden">
                    <img
                      src={p.cover}
                      alt={p.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-warmwhite transition-colors group-hover:text-orange">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-concrete">{p.location}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-charcoal py-20 md:py-28">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center md:px-10">
          <div data-reveal>
            <h2 className="font-display text-3xl font-bold tracking-tightest text-warmwhite md:text-5xl">
              Need {service.title.toLowerCase()}?
            </h2>
            <p className="mt-3 max-w-xl text-base text-concrete">
              Tell us about your project. We'll respond with a considered plan, not a sales pitch.
            </p>
          </div>
          <div data-reveal>
            <Button to="/contact">Start a Project</Button>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}