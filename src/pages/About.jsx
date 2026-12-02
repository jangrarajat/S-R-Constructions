import { useEffect, useState } from 'react';
import RevealImage from '../components/ui/RevealImage';
import SectionHeading from '../components/ui/SectionHeading';
import Counter from '../components/ui/Counter';
import CTASection from '../components/sections/CTASection';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import { site } from '../data/site';

// Hero image fallback chain
const ABOUT_HERO_IMAGES = [
  '/images/about-hero.jpg', // Local image (recommended)
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=80',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=80',
];

const IMG2 =
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80';
const IMG3 =
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80';

const values = [
  { t: 'Precision', d: 'We measure twice. Tolerances are not a suggestion.' },
  { t: 'Integrity', d: 'What we quote is what we build. No substitutions.' },
  { t: 'Collaboration', d: 'The client, designer and builder are one team.' },
  { t: 'Craft', d: 'Finishes are judged by touch, not just sight.' },
];

const leadership = [
  { name: 'Arjun Rao', role: 'Managing Director', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Meera Shah', role: 'Principal Architect', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80' },
  { name: 'Kabir Nair', role: 'Head of Engineering', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80' },
  { name: 'Sanya Gupta', role: 'Director, Projects', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80' },
];

export default function About() {
  const scope = useRevealOnScroll();

  // Hero background image loading states
  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);

  const currentSrc = ABOUT_HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= ABOUT_HERO_IMAGES.length;

  useEffect(() => {
    document.title = `About — ${site.name}`;
  }, []);

  const handleError = () => {
    setImgLoaded(false);
    setSrcIndex((i) => i + 1);
  };

  const handleLoad = (e) => {
    if (e?.target?.naturalWidth === 0) {
      handleError();
      return;
    }
    setImgLoaded(true);
  };

  return (
    <div ref={scope}>
      {/* --- HERO SECTION WITH IMAGE --- */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[80vh] md:pb-24 md:pt-52">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          {allFailed && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-charcoal via-ink to-charcoal">
              <p className="px-6 text-center font-display text-xs uppercase tracking-[0.3em] text-concrete">
                Add image at <span className="text-orange">public/images/about-hero.jpg</span>
              </p>
            </div>
          )}

          {!allFailed && (
            <img
              key={currentSrc}
              src={currentSrc}
              alt="About Atlas Construction"
              className={`h-full w-full object-cover transition-opacity duration-700 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={handleLoad}
              onError={handleError}
            />
          )}

          {!imgLoaded && !allFailed && (
            <div className="absolute inset-0 animate-pulse bg-charcoal" />
          )}

          {/* Gradient Overlays to make text readable */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(16,16,16,0.5)_100%)]" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">About Atlas</p>
          <h1 className="max-w-5xl font-display text-mega font-extrabold uppercase leading-[0.88] tracking-tightest text-warmwhite">
            Builders of<br />consequence.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            {site.name} is a design-led construction firm established in {site.founded}. We deliver buildings that
            perform as well as they look — across residential, commercial, industrial and civic sectors.
          </p>
        </div>
      </section>

      {/* --- REST OF THE PAGE --- */}
      <section className="bg-ink py-16 md:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-6 md:grid-cols-12 md:gap-12 md:px-10">
          <div className="md:col-span-7">
            <RevealImage src={IMG2} alt="Architect at work" className="aspect-[4/3] w-full" />
          </div>
          <div className="flex flex-col justify-end md:col-span-5">
            <RevealImage src={IMG3} alt="Construction site" className="aspect-square w-full" />
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-2 md:gap-24 md:px-10">
          <div>
            <p className="eyebrow mb-6" data-reveal>Our History</p>
            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tightest text-warmwhite md:text-5xl" data-reveal>
              Two decades of doing the work.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-concrete" data-reveal>
              We started as a small contracting outfit with three projects and one principle: measure twice, build once. 
              Over {new Date().getFullYear() - site.founded} years, we've grown into a full-service construction firm 
              with an in-house design studio, joinery shop and site teams across multiple cities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-concrete" data-reveal>
              What has not changed is how we work: close to the client, close to the details, and honest about both.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-6" data-reveal>Mission & Vision</p>
            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tightest text-warmwhite md:text-5xl" data-reveal>
              Build better.<br />Leave it standing.
            </h2>
            <div className="mt-8 space-y-6" data-reveal>
              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-orange">Mission</h3>
                <p className="mt-2 text-base leading-relaxed text-concrete">
                  To deliver buildings of lasting value through precision engineering, honest communication and respect for craft.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-orange">Vision</h3>
                <p className="mt-2 text-base leading-relaxed text-concrete">
                  To be the construction partner of choice for clients who believe design and delivery should never compromise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-warmwhite/10 bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
            {[
              { v: 180, s: '+', l: 'Projects Completed' },
              { v: 20, s: '+', l: 'Years of Experience' },
              { v: 95, s: '%', l: 'Happy Clients' },
              { v: 240, s: '+', l: 'Team Members' },
            ].map((s) => (
              <div key={s.l} data-reveal className="text-center md:text-left">
                <p className="font-display text-5xl font-extrabold text-warmwhite md:text-7xl">
                  <Counter end={s.v} suffix={s.s} />
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-concrete">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionHeading eyebrow="What We Stand For" title={<>Core values.</>} />
          <div className="mt-16 grid gap-px bg-warmwhite/10 md:grid-cols-4">
            {values.map((v) => (
              <div key={v.t} data-reveal className="bg-ink p-8 md:p-10">
                <h3 className="font-display text-2xl font-bold text-warmwhite">{v.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-concrete">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionHeading eyebrow="Leadership" title={<>The people<br />behind the work.</>} />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
            {leadership.map((p) => (
              <div key={p.name} data-reveal>
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-warmwhite">{p.name}</h3>
                <p className="mt-1 text-sm text-orange">{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-2 md:px-10">
          <div>
            <p className="eyebrow mb-6" data-reveal>Safety & Quality</p>
            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tightest text-warmwhite md:text-5xl" data-reveal>
              Zero harm.<br />No exceptions.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-concrete" data-reveal>
              We operate a zero-harm policy across all sites, audited monthly by an independent safety consultant. 
              Our quality management system follows ISO 9001 principles, with third-party inspections at every structural milestone.
            </p>
          </div>
          <div>
            <RevealImage src={IMG3} alt="Site safety" className="aspect-video w-full" />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}