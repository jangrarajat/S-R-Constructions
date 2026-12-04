import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/animations';

gsap.registerPlugin(ScrollTrigger);

export function useRevealOnScroll({
  selector = '[data-reveal]',
  stagger = 0.08,
  y = 40,
  duration = 1,
  start = 'top 85%',
} = {}) {
  const scope = useRef(null);

  useEffect(() => {
    if (!scope.current || prefersReducedMotion()) return;

    // Use gsap.context to safely encapsulate animations and triggers
    const ctx = gsap.context(() => {
      // Check if scope.current exists before querying
      if (!scope.current) return;

      const items = scope.current.querySelectorAll(selector);
      
      items.forEach((item) => {
        // Safety check: if element is no longer in DOM, skip it
        if (!item) return;

        gsap.fromTo(
          item,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: start,
              once: true,
              // Safety: ensure trigger doesn't error out if element is removed
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, scope);

    // Cleanup context on unmount to prevent memory leaks and "Invalid scope" errors
    return () => ctx.revert();
  }, [selector, stagger, y, duration, start]);

  return scope;
}