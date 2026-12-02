import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import RevealImage from '../ui/RevealImage';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import { site } from '../../data/site';

const INTRO_IMG =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80';

export default function Intro() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-ink py-24 md:py-40">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="md:col-span-5">
          <RevealImage
            src={INTRO_IMG}
            alt="Architect reviewing construction blueprints on site"
            className="aspect-[4/5] w-full"
          />
        </div>
        <div className="flex flex-col justify-center md:col-span-7 md:pl-8">
          <p className="eyebrow mb-6" data-reveal>Who We Are</p>
          <h2
            className="font-display text-4xl font-bold leading-[0.95] tracking-tightest text-warmwhite md:text-6xl"
            data-reveal
          >
            We build with intent. Every line drawn, every load calculated, every finish chosen — deliberate.
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-concrete" data-reveal>
            Since {site.founded}, {site.name} has delivered residential, commercial and
            industrial projects across India. Our in-house team of architects,
            engineers and craftsmen work as one — because great buildings are
            never the product of a single discipline.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-concrete" data-reveal>
            We don't just construct. We resolve.
          </p>
          <div className="mt-10 flex items-center gap-8" data-reveal>
            <div>
              <p className="font-display text-4xl font-extrabold text-warmwhite">
                {new Date().getFullYear() - site.founded}<span className="text-orange">+</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-concrete">Years of practice</p>
            </div>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.18em] text-warmwhite transition hover:text-orange"
            >
              Explore About Us
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}