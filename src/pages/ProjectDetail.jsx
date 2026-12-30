import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getProject, projects } from '../data/projects';
import { site } from '../data/site';
import Lightbox from '../components/ui/Lightbox';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import CTASection from '../components/sections/CTASection';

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

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const scope = useRevealOnScroll();
  const [lbIndex, setLbIndex] = useState(null);

  useEffect(() => {
    if (project) document.title = `${project.title} — ${site.name}`;
  }, [project]);

  if (!project) return <Navigate to="/projects" replace />;

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);

  const galleryAll = [project.hero, ...project.gallery];

  return (
    <div ref={scope}>
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-end bg-ink pt-40 md:min-h-[90vh]">
        <img
          src={project.hero}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
          <Link
            to="/projects"
            className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-lemon"
          >
            ← All Projects
          </Link>
        
          <h1 className="mt-4 max-w-5xl font-display text-giant font-normal leading-[0.9] tracking-tightest text-buttermilk">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-buttermilk/80">
            {project.summary}
          </p>
        </div>
      </section>

      {/* Overview & Specs */}
      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-12 md:gap-16 md:px-10">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6" data-reveal>Overview</p>
            <p className="text-xl leading-relaxed text-buttermilk md:text-2xl" data-reveal>
              {project.overview}
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="border-t border-buttermilk/15 pt-8" data-reveal>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-lemon">
                Specifications
              </h3>
              <dl className="mt-6 space-y-4">
                {project.specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-baseline justify-between border-b border-buttermilk/10 pb-3"
                  >
                    <dt className="text-sm text-concrete">{s.label}</dt>
                    <dd className="font-display text-sm font-semibold text-buttermilk">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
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

      {/* Gallery — natural ratio masonry, click to open fullscreen */}
      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="columns-1 gap-4 sm:columns-2 md:gap-6">
            {galleryAll.map((src, i) => (
              <button
                key={i}
                onClick={() => setLbIndex(i)}
                data-reveal
                data-cursor="View"
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-charcoal md:mb-6"
              >
                <img
                  src={src}
                  alt={`${project.title} — image ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full object-contain transition-transform duration-700 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 font-display text-[10px] uppercase tracking-[0.18em] text-buttermilk opacity-0 transition group-hover:opacity-100">
                  View
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Process */}
      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <h2
            className="font-display text-3xl font-normal tracking-tightest text-buttermilk md:text-5xl"
            data-reveal
          >
            Construction process.
          </h2>
          <div className="mt-12 grid gap-px bg-buttermilk/10 sm:grid-cols-2 md:grid-cols-3">
            {project.process.map((step, i) => (
              <div key={step} data-reveal className="bg-ink p-8">
                <span className="font-display text-xs font-semibold text-lemon">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg text-buttermilk">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Major Projects */}
      <section className="border-t border-buttermilk/10 bg-starry py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4 text-lemon">Execution Portfolio</p>
              <h2 className="font-display text-4xl font-normal text-buttermilk md:text-5xl">
                Major Projects.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-concrete">
              A detailed overview of our execution capabilities, showcasing our commitment to
              quality across diverse sectors and clients.
            </p>
          </div>

          <div className="w-full">
            <div className="hidden border-b border-buttermilk/20 pb-4 md:grid md:grid-cols-12 md:gap-6">
              <div className="font-display text-xs font-semibold uppercase tracking-widest text-lemon md:col-span-2">
                S.No.
              </div>
              <div className="font-display text-xs font-semibold uppercase tracking-widest text-lemon md:col-span-8">
                Nature of Work / Client
              </div>
              <div className="text-right font-display text-xs font-semibold uppercase tracking-widest text-lemon md:col-span-2">
                Year
              </div>
            </div>

            <div className="flex flex-col">
              {majorProjectsData.map((project) => (
                <div
                  key={project.id}
                  data-reveal
                  className="group grid grid-cols-1 gap-2 border-b border-buttermilk/10 py-6 transition-colors duration-300 hover:bg-ink/50 md:-mx-4 md:grid-cols-12 md:items-center md:gap-6 md:px-4 md:py-8"
                >
                  <div className="font-display text-lg text-buttermilk/50 transition-colors group-hover:text-lemon md:col-span-2">
                    {project.id}
                  </div>
                  <div className="text-base font-medium leading-relaxed text-buttermilk md:col-span-8">
                    {project.name}
                  </div>
                  <div className="text-sm font-semibold tracking-wider text-concrete md:col-span-2 md:text-right">
                    {project.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="border-t border-buttermilk/10 bg-ink pb-24 pt-24 md:pb-40">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10">
            <h2
              className="font-display text-3xl font-normal tracking-tightest text-buttermilk md:text-5xl"
              data-reveal
            >
              Related projects.
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/projects/${p.slug}`}
                  data-reveal
                  className="group block"
                >
                  <div className="overflow-hidden bg-charcoal">
                    <img
                      src={p.cover}
                      alt={p.title}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-buttermilk transition-colors group-hover:text-lemon">
                    {p.title}
                  </h3>
                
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