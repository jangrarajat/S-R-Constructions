import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../../data/projects';
import { prefersReducedMotion } from '../../utils/animations';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalShowcase() {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let tween;
    let timer;

    // Use a slight delay so React StrictMode has fully finished its double-render
    timer = setTimeout(() => {
      const scrollEl = scrollRef.current;
      const containerEl = containerRef.current;
      
      if (!scrollEl || !containerEl) return;

      // Ensure we are on desktop
      if (window.innerWidth < 768) return;

      const getScrollAmount = () => {
        const trackWidth = scrollEl.scrollWidth;
        return -(trackWidth - window.innerWidth);
      };

      // Create the horizontal scroll tween
      tween = gsap.to(scrollEl, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: containerEl,
          start: 'top top',
          end: () => `+=${scrollEl.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      
    }, 100);

    // Cleanup function
    return () => {
      clearTimeout(timer);
      if (tween) {
        if (tween.scrollTrigger) tween.scrollTrigger.kill();
        tween.kill();
      }
    };
  }, []);

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-ink">
      {/* Mobile Fallback (Stacked vertically) */}
      <div className="flex flex-col gap-10 px-6 py-20 md:hidden">
        {projects.slice(0, 4).map((p) => (
          <div key={p.slug} className="overflow-hidden">
            <img src={p.hero} alt={p.title} className="aspect-[4/3] w-full object-cover" />
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-lemon">{p.categoryLabel}</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-buttermilk">{p.title}</h3>
          </div>
        ))}
      </div>

      {/* Desktop Horizontal Scroll */}
      <div className="hidden h-screen items-center md:flex">
        <div ref={scrollRef} className="flex h-full w-[400vw]">
          {projects.slice(0, 4).map((p, i) => (
            <div key={p.slug} className="hs-panel flex h-full w-screen items-center justify-center p-10">
              <div className="relative w-full max-w-6xl overflow-hidden">
                <img
                  src={p.hero}
                  alt={p.title}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute bottom-12 left-12 flex w-[calc(100%-6rem)] items-end justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lemon">{p.categoryLabel}</p>
                    <h3 className="mt-2 font-display text-5xl font-bold tracking-tightest text-buttermilk">{p.title}</h3>
                  </div>
                  <p className="text-lg text-buttermilk/70">{p.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}