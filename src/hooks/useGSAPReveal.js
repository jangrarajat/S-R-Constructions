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

    let timer;
    let ctx;

    // Slight delay to ensure DOM is painted and ScrollTrigger has correct heights
    timer = setTimeout(() => {
      if (!scope.current) return;

      ctx = gsap.context(() => {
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
              scrollTrigger: { 
                trigger: item, 
                start, 
                once: true,
                // Safety fallback: if trigger fails, it will still be visible after 1 second
                onRefresh: (self) => {
                  if (!self.progress && self.isActive) {
                    gsap.to(item, { opacity: 1, y: 0, duration: 0.5 });
                  }
                }
              },
            }
          );
        });
      }, scope);

      // Refresh to catch newly calculated heights
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (ctx) ctx.revert();
    };
  }, [selector, stagger, y, duration, start]);

  return scope;
}