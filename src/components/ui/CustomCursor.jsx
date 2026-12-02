import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../../utils/animations';

export default function CustomCursor() {
  const dotRef = useRef(null);   // small always-visible dot
  const ringRef = useRef(null);  // large orange disc on hover
  const labelRef = useRef(null);

  useEffect(() => {
    // Skip on touch devices and reduced motion
    if (typeof window === 'undefined') return;
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    // Show custom cursor (hides OS cursor via CSS class)
    document.body.classList.add('custom-cursor-active');

    // Initial state
    gsap.set(dot, { xPercent: -50, yPercent: -50, scale: 1, opacity: 1 });
    gsap.set(ring, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
    gsap.set(label, { opacity: 0 });

    // Fast dot, slower ring → nice trailing effect
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.15, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.15, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' });

    let visible = false;

    const onMove = (e) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const text = target.getAttribute('data-cursor') || '';
        label.textContent = text;
        gsap.to(dot, { scale: 0, duration: 0.2 });
        gsap.to(ring, { scale: 1, duration: 0.35, ease: 'power3.out' });
        gsap.to(label, { opacity: text ? 1 : 0, duration: 0.2, delay: 0.1 });
      }
    };

    const onOut = (e) => {
      if (e.target.closest('[data-cursor]')) {
        gsap.to(dot, { scale: 1, duration: 0.2 });
        gsap.to(ring, { scale: 0, duration: 0.3 });
        gsap.to(label, { opacity: 0, duration: 0.15 });
      }
    };

    // Hide when leaving the window
    const onLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    };
    const onEnter = () => {
      visible = true;
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <>
      {/* Small white dot — always visible on desktop */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-2 w-2 rounded-full bg-orange md:block"
      />
      {/* Large orange disc — expands over [data-cursor] elements */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-24 w-24 items-center justify-center rounded-full bg-orange md:flex"
      >
        <span
          ref={labelRef}
          className="text-center font-display text-[10px] font-bold uppercase leading-tight tracking-[0.15em] text-ink"
        />
      </div>
    </>
  );
}