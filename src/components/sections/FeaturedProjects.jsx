import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import RevealImage from '../ui/RevealImage';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import Button from '../ui/Button';

export default function FeaturedProjects() {
  const scope = useRevealOnScroll();
  const featured = projects.slice(0, 5);

  return (
    <section ref={scope} className="bg-ink py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6" data-reveal>Selected Work</p>
            <h2
              className="font-display text-giant font-normal leading-[0.95] tracking-tightest text-buttermilk"
              data-reveal
            >
              Projects that<br />define us.
            </h2>
          </div>
          <div data-reveal>
            <Button to="/projects" variant="outline">View All Projects</Button>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12 md:gap-8">
          {featured.map((p, i) => {
            const layouts = [
              'md:col-span-8 md:row-span-2',
              'md:col-span-4',
              'md:col-span-4',
              'md:col-span-5',
              'md:col-span-7',
            ];
            return (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                data-reveal
                data-cursor="View Project"
                className={`group relative block ${layouts[i] || 'md:col-span-4'}`}
              >
                <div className="relative overflow-hidden">
                  <RevealImage
                    src={p.cover}
                    alt={p.title}
                    className={i === 0 ? 'aspect-[16/11] w-full' : 'aspect-[4/3] w-full'}
                    imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-lemon">
                      {p.categoryLabel} — {p.year}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tightest text-buttermilk transition-colors group-hover:text-lemon md:text-3xl">
                      {p.title}
                    </h3>
              
                  </div>
                  <ArrowUpRight
                    size={22}
                    className="mt-1 text-buttermilk transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lemon"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}