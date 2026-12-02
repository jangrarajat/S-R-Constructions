import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import Button from '../ui/Button';
import { site } from '../../data/site';
import { prefersReducedMotion } from '../../utils/animations';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE_SOURCES = [
  '/images/hero.jpg', // Local image (100% guarantee to load if present)
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=80',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=80',
];

export default function Hero() {
  const rootRef = useRef(null);
  const mediaRef = useRef(null);
  const bgRef = useRef(null);
  const imgRef = useRef(null);

  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);

  const currentSrc = HERO_IMAGE_SOURCES[srcIndex];
  const allFailed = srcIndex >= HERO_IMAGE_SOURCES.length;

  useEffect(() => {
    if (!rootRef.current) return;

    if (prefersReducedMotion()) {
      gsap.set([mediaRef.current, imgRef.current], {
        clipPath: 'inset(0%)',
        scale: 1,
      });
      gsap.set(
        '[data-hero-eyebrow], [data-hero-line] > span, [data-hero-sub], [data-hero-cta] > *, [data-hero-scroll]',
        { opacity: 1, y: 0, yPercent: 0 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        mediaRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'power4.inOut' }
      )
        .fromTo(
          imgRef.current,
          { scale: 1.25 },
          { scale: 1, duration: 2.2, ease: 'power3.out' },
          0
        )
        .fromTo(
          '[data-hero-eyebrow]',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.9'
        )
        .fromTo(
          '[data-hero-line] > span',
          { yPercent: 110 },
          { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power4.out' },
          '-=0.6'
        )
        .fromTo(
          '[data-hero-sub]',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          '[data-hero-cta] > *',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '[data-hero-scroll]',
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.2'
        );

      gsap.to(imgRef.current, {
        scale: 1.08,
        duration: 20,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 2.2,
      });

      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleError = (e) => {
    console.warn(`[Hero] Image failed to load: ${currentSrc}`, e?.target?.currentSrc);
    setImgLoaded(false);
    setSrcIndex((i) => i + 1);
  };

  const handleLoad = (e) => {
    if (e?.target?.naturalWidth === 0) {
      handleError(e);
      return;
    }
    setImgLoaded(true);
  };

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink"
    >
      {/* Background Image Layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <div
          ref={mediaRef}
          className="relative h-full w-full overflow-hidden"
          style={{ clipPath: 'inset(0% 0 0 0)' }}
        >
          {allFailed && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-charcoal via-ink to-charcoal">
              <p className="px-6 text-center font-display text-xs uppercase tracking-[0.3em] text-concrete">
                Add your hero image at <span className="text-orange">public/images/hero.jpg</span>
              </p>
            </div>
          )}

          {!allFailed && (
            <img
              key={currentSrc}
              ref={imgRef}
              src={currentSrc}
              alt="Modern construction site with cranes and steel structure at dusk"
              className={`h-full w-full object-cover will-change-transform transition-opacity duration-700 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              fetchpriority="high"
              decoding="async"
              onLoad={handleLoad}
              onError={handleError}
            />
          )}

          {!imgLoaded && !allFailed && (
            <div className="absolute inset-0 animate-pulse bg-charcoal" />
          )}

          {/* Overlays - carefully tuned so header and text are readable */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(16,16,16,0.5)_100%)]" />
        </div>
      </div>

      {/* Content Layer - `pt-48` ensures spacing from header */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-20 pt-48 md:px-10 md:pb-28 md:pt-52">
        <p data-hero-eyebrow className="eyebrow mb-6">
          {site.name} — Est. {site.founded}
        </p>
        <h1 className="font-display font-extrabold uppercase leading-[0.88] tracking-tightest text-warmwhite">
          <span data-hero-line className="block overflow-hidden">
            <span className="block text-mega">Building</span>
          </span>
          <span data-hero-line className="block overflow-hidden">
            <span className="block text-mega">
              Tomorrow<span className="text-orange">.</span>
            </span>
          </span>
        </h1>
        <p
          data-hero-sub
          className="mt-8 max-w-xl text-base leading-relaxed text-warmwhite/70 md:text-lg"
        >
          {site.description}
        </p>
        <div data-hero-cta className="mt-10 flex flex-wrap gap-4">
          <Button to="/projects">Explore Our Projects</Button>
          <Button to="/contact" variant="outline">Start Your Project</Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        data-hero-scroll
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-warmwhite/60"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}