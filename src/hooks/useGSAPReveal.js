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
    const ctx = gsap.context(() => {
      const items = scope.current.querySelectorAll(selector);
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start, once: true },
          }
        );
      });
    }, scope);
    return () => ctx.revert();
  }, [selector, stagger, y, duration, start]);

  return scope;
}