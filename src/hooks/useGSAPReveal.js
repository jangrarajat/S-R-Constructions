import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/animations';

gsap.registerPlugin(ScrollTrigger);

export function useRevealOnScroll({
  selector = '[data-reveal]',
  y = 40,
  duration = 1,
  start = 'top 85%',
} = {}) {
  const scope = useRef(null);

  useEffect(() => {
    // If reduced motion, do nothing
    if (prefersReducedMotion()) return;
    if (!scope.current) return;

    // Create a safe context
    const ctx = gsap.context(() => {
      // Wait for React to finish rendering DOM elements
      const timeout = setTimeout(() => {
        // Re-check if scope still exists (component might have unmounted)
        if (!scope.current) return;

        const items = scope.current.querySelectorAll(selector);
        
        items.forEach((item) => {
          // Double check item is attached to DOM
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
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }, 100); // 100ms delay ensures DOM is stable

      // Cleanup timeout on unmount
      return () => clearTimeout(timeout);
    }, scope);

    return () => ctx.revert();
  }, [selector, y, duration, start]);

  return scope;
}