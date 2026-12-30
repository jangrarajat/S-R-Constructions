import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../utils/animations';

gsap.registerPlugin(ScrollTrigger);

export default function PageTransition({ children }) {
  const { pathname } = useLocation();
  const wrapRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const curtain = curtainRef.current;
    if (!wrap || !curtain) return;

    // IMPORTANT: Kill all ScrollTriggers from the previous page
    // to prevent React 'removeChild' errors and 'end' calculation errors
    ScrollTrigger.getAll().forEach(t => t.kill());
    
    // Scroll to top instantly before animation starts
    window.scrollTo(0, 0);

    if (prefersReducedMotion()) {
      gsap.set(curtain, { yPercent: -100 });
      gsap.set(wrap, { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();
    tl.set(curtain, { yPercent: 0 })
      .to(curtain, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
      .fromTo(
        wrap,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', onComplete: () => {
          // Refresh ScrollTrigger after the new page is fully rendered
          ScrollTrigger.refresh();
        } },
        '-=0.5'
      );

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95] bg-lemon"
        style={{ transform: 'translateY(-100%)' }}
      />
      <div ref={wrapRef}>{children}</div>
    </>
  );
}