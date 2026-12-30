import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../ui/Button';
import { prefersReducedMotion } from '../../utils/animations';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE_SOURCES = [
  'https://images.openai.com/static-rsc-4/aUeJnw_c52YaumMzySlKvq92RGxWrFIg8BDsru5fMt1zUTG1T2oW0JLJCe0U-qrHP_ZUtVEjzJ2NL7RM1y_ddYnOTV53gcRc3w9-rmVFh3cUZJ-49IvkWze7_X0ZNeYfTjdMzeom58dyt1u6jmKhHIMq-rerczc6HKb3VXIUZeSsNcH-EUfm_9AhEsY9w9No?purpose=fullsize'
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
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Image reveal animation
      tl.fromTo(
        mediaRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'power4.inOut' }
      )
      // Text slide up (Both lines together)
      .fromTo(
        '[data-hero-title] > span',
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power4.out' },
        '-=1'
      )
      // Side texts fade in
      .fromTo(
        '[data-hero-fade]',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' },
        '-=0.8'
      );

      // Parallax effect on scroll
      gsap.to(bgRef.current, {
        yPercent: 15,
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
    // bg-ink hata kar bg-black (pure black) kiya gaya hai taaki blue tint na aaye
    <section ref={rootRef} className="relative flex h-[100svh] flex-col justify-between overflow-hidden bg-black">
      
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 z-0 h-[115%] w-full will-change-transform">
        <div ref={mediaRef} className="relative h-full w-full overflow-hidden" style={{ clipPath: 'inset(0% 0 0 0)' }}>
          {allFailed && <div className="absolute inset-0 bg-black" />}
          {!allFailed && (
            <img
              key={currentSrc}
              ref={imgRef}
              src={currentSrc}
              alt="Modern construction"
              className={`h-full w-full object-cover transition-opacity duration-700 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              fetchPriority="high"
              decoding="async"
              onLoad={handleLoad}
              onError={handleError}
            />
          )}
          
          {/* Overlays ko hata kar sirf ek light black gradient rakha hai taaki text padhne me aaye aur blue tint na ho */}
          <div className="pointer-events-none absolute inset-0 bg-black/40" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-6 pt-20 md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-[1600px]">
          
          <h1 
            data-hero-title 
            className="font-display font-bold uppercase leading-[0.85] tracking-tightest text-buttermilk"
          >
            <span className="block overflow-hidden py-2">
              <span className="block text-[13vw] md:text-[11vw] lg:text-[10vw]">
                BUILT ON TRUST.
              </span>
            </span>
            <span className="block overflow-hidden py-2">
              <span className="block text-[13vw] mb-5 text-lemon md:text-[11vw] lg:text-[10vw]">
                DEFINED BY QUALITY.
              </span>
            </span>
          </h1>

        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="relative z-10 w-full px-6 pb-8 md:px-12 lg:px-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-8 md:flex-row md:items-end">
          
          {/* Left: Est Date */}
          <div data-hero-fade className="text-sm font-medium tracking-widest text-buttermilk/60 uppercase">
            
          </div>

          {/* Right: Paragraph & Button */}
          <div data-hero-fade className="flex flex-row items-start gap-6 md:items-end md:text-right">
            <p className="max-w-xs text-sm leading-relaxed text-buttermilk/80 md:text-base">
              We create places that deserve to be called home. Engineering exceptional spaces through innovation.
            </p>
            <Button to="/projects" variant="solid" className="bg-lemon z-50 text-ink hover:bg-buttermilk">
              Explore Projects
            </Button>
          </div>

        </div>
      </div>
      
    </section>
  );
}