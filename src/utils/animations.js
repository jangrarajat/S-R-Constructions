import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const fadeUp = (el, options = {}) => {
  if (!el) return;
  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, y: 0 });
    return;
  }
  return gsap.fromTo(
    el,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
      ...options,
    }
  );
};

export const revealImage = (wrapper, img) => {
  if (!wrapper || !img) return;
  if (prefersReducedMotion()) {
    gsap.set(wrapper, { clipPath: 'inset(0%)' });
    gsap.set(img, { scale: 1 });
    return;
  }
  const tl = gsap.timeline({
    scrollTrigger: { trigger: wrapper, start: 'top 85%', once: true },
  });
  tl.fromTo(
    wrapper,
    { clipPath: 'inset(0 0 100% 0)' },
    { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power4.inOut' }
  ).fromTo(
    img,
    { scale: 1.25 },
    { scale: 1, duration: 1.6, ease: 'power3.out' },
    0
  );
  return tl;
};