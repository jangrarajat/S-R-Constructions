import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { prefersReducedMotion } from '../utils/animations';

/**
 * Provides the refs and timeline control for a full-screen page-transition
 * curtain + content reveal. Attach `curtainRef` to the curtain element and
 * `contentRef` to the wrapper that holds the routed page content.
 *
 * Usage:
 *   const { curtainRef, contentRef } = usePageTransition();
 *   <div ref={curtainRef} className="fixed inset-0 z-[95] bg-orange" />
 *   <div ref={contentRef}>{children}</div>
 */
export function usePageTransition() {
  const { pathname } = useLocation();
  const curtainRef = useRef(null);
  const contentRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const curtain = curtainRef.current;
    const content = contentRef.current;
    if (!curtain || !content) return;

    // Kill any in-flight timeline from a previous navigation
    if (tlRef.current) tlRef.current.kill();

    // Reduced motion: skip animation entirely
    if (prefersReducedMotion()) {
      gsap.set(curtain, { yPercent: -100 });
      gsap.set(content, { opacity: 1, y: 0 });
      window.scrollTo(0, 0);
      return;
    }

    const tl = gsap.timeline();
    tlRef.current = tl;

    // Reset scroll position as the curtain comes down
    window.scrollTo(0, 0);

    tl.set(curtain, { yPercent: 0 }) // start fully covering the viewport
      .to(curtain, {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
      })
      .fromTo(
        content,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [pathname]);

  return { curtainRef, contentRef };
}

export default usePageTransition;