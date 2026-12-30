import { useEffect, useState } from 'react';
import { site } from '../data/site';
import ProcessTimeline from '../components/sections/ProcessTimeline';
import RevealImage from '../components/ui/RevealImage';
import CTASection from '../components/sections/CTASection';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';

const HERO_IMAGES = [
  '/images/process-hero.jpg',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=80',
];
const IMG = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80';

export default function Process() {
  const scope = useRevealOnScroll();
  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const currentSrc = HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= HERO_IMAGES.length;

  useEffect(() => {
    document.title = `Our Process — ${site.name}`;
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
              alt="Our Process"
              className={`h-full w-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={(e) => { if (e.target.naturalWidth > 0) setImgLoaded(true); else setSrcIndex(i => i + 1); }}
              onError={() => setSrcIndex(i => i + 1)}
            />
          )}
          {!imgLoaded && !allFailed && <div className="absolute inset-0 animate-pulse bg-charcoal" />}
          
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">Our Process</p>
          <h1 className="max-w-5xl font-display text-mega font-extrabold uppercase leading-[0.88] tracking-tightest text-warmwhite">
            Process.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            From the first conversation to the final handover, every stage is planned, documented and measured. No surprises, no shortcuts.
          </p>
        </div>
      </section>

      <section className="bg-ink py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <RevealImage src={IMG} alt="Planning and design" className="aspect-[16/9] w-full" />
        </div>
      </section>

      <ProcessTimeline />

      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <h2 className="font-display text-3xl font-bold tracking-tightest text-warmwhite md:text-5xl" data-reveal>
            What you can expect.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { t: 'Weekly Reports', d: 'Progress, cost and schedule updates every Friday — with photographs.' },
              { t: 'Single Point of Contact', d: 'One project manager, reachable, accountable, and on your side.' },
              { t: 'Stage Inspections', d: 'Independent QA checks at every structural and services milestone.' },
            ].map((item) => (
              <div key={item.t} data-reveal>
                <h3 className="font-display text-xl font-bold text-warmwhite">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-concrete">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}