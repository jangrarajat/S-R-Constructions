import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getProject, projects } from '../data/projects';
import { site } from '../data/site';
import Button from '../components/ui/Button';
import Lightbox from '../components/ui/Lightbox';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import CTASection from '../components/sections/CTASection';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const scope = useRevealOnScroll();
  const [lbIndex, setLbIndex] = useState(null);

  useEffect(() => {
    if (project) document.title = `${project.title} — ${site.name}`;
  }, [project]);

  if (!project) return <Navigate to="/projects" replace />;

  const related = projects.filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, 3);

  const galleryAll = [project.hero, ...project.gallery];

  return (
    <div ref={scope}>
      <section className="relative flex min-h-[80vh] items-end bg-ink pt-40 md:min-h-[90vh]">
        <img src={project.hero} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
          <Link to="/projects" className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">
            ← All Projects
          </Link>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-warmwhite/70">
            {project.categoryLabel} — {project.location} — {project.year}
          </p>
          <h1 className="mt-4 max-w-5xl font-display text-giant font-bold leading-[0.9] tracking-tightest text-warmwhite">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-warmwhite/80">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-12 md:gap-16 md:px-10">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6" data-reveal>Overview</p>
            <p className="text-xl leading-relaxed text-warmwhite md:text-2xl" data-reveal>
              {project.overview}
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="border-t border-warmwhite/15 pt-8" data-reveal>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-orange">
                Specifications
              </h3>
              <dl className="mt-6 space-y-4">
                {project.specs.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between border-b border-warmwhite/10 pb-3">
                    <dt className="text-sm text-concrete">{s.label}</dt>
                    <dd className="font-display text-sm font-semibold text-warmwhite">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-10">
          <div data-reveal>
            <p className="eyebrow mb-4">Challenge</p>
            <p className="text-base leading-relaxed text-concrete">{project.challenge}</p>
          </div>
          <div data-reveal>
            <p className="eyebrow mb-4">Solution</p>
            <p className="text-base leading-relaxed text-concrete">{project.solution}</p>
          </div>
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {galleryAll.map((src, i) => (
              <button
                key={i}
                onClick={() => setLbIndex(i)}
                data-reveal
                data-cursor="View"
                className={`group relative block overflow-hidden ${
                  i === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <img
                  src={src}
                  alt={`${project.title} — image ${i + 1}`}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <h2 className="font-display text-3xl font-bold tracking-tightest text-warmwhite md:text-5xl" data-reveal>
            Construction process.
          </h2>
          <div className="mt-12 grid gap-px bg-warmwhite/10 sm:grid-cols-2 md:grid-cols-3">
            {project.process.map((step, i) => (
              <div key={step} data-reveal className="bg-ink p-8">
                <span className="font-display text-xs font-semibold text-orange">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-warmwhite">{step}</h3>
              </div>
            ))}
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
                <Link key={p.slug} to={`/projects/${p.slug}`} data-reveal className="group block">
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

      <CTASection />

      <Lightbox
        images={galleryAll}
        index={lbIndex}
        onClose={() => setLbIndex(null)}
        onNavigate={setLbIndex}
      />
    </div>
  );
}