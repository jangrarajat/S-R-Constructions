import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { prefersReducedMotion } from '../../utils/animations';

export default function PageTransition({ children }) {
  const { pathname } = useLocation();
  const wrapRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const curtain = curtainRef.current;
    if (!wrap || !curtain) return;

    if (prefersReducedMotion()) {
      gsap.set(curtain, { yPercent: -100 });
      return;
    }

    const tl = gsap.timeline();
    tl.set(curtain, { yPercent: 0 })
      .to(curtain, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
      .fromTo(
        wrap,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );

    window.scrollTo(0, 0);

    return () => tl.kill();
  }, [pathname]);

  return (
    <>
      {/* Curtain is now Gold (bg-orange maps to Gold in config) */}
      <div
        ref={curtainRef}
        className="pointer-events-none fixed inset-0 z-[95] bg-orange"
        style={{ transform: 'translateY(-100%)' }}
      />
      <div ref={wrapRef}>{children}</div>
    </>
  );
}