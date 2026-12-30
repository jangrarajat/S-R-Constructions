import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import { prefersReducedMotion } from '../../utils/animations';
import SectionHeading from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const stages = [
  { n: '01', t: 'Initial Consultation', d: 'We listen. Goals, constraints, budget and timeline are defined before any drawing begins.' },
  { n: '02', t: 'Planning & Design', d: 'Concept design, structural planning and services coordination progress in parallel.' },
  { n: '03', t: 'Budget & Estimation', d: 'Every line item costed. Value engineering applied where it matters.' },
  { n: '04', t: 'Site Preparation', d: 'Surveys, soil tests, mobilisation and enabling works — planned to avoid surprises.' },
  { n: '05', t: 'Construction Execution', d: 'Weekly reporting, stage inspections and proactive problem-solving on site.' },
  { n: '06', t: 'Quality Inspection', d: 'Third-party QA checks at every milestone — structure, services and finishes.' },
  { n: '07', t: 'Project Handover', d: 'Snagging, as-built documentation and a walk-through with your operations team.' },
];

export default function ProcessTimeline() {
  const scope = useRevealOnScroll();
  const lineRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let timer;
    let tween;

    timer = setTimeout(() => {
      const lineEl = lineRef.current;
      const rootEl = rootRef.current;
      
      if (!lineEl || !rootEl) return;

      tween = gsap.fromTo(
        lineEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: rootEl,
            start: 'top 60%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      );
    }, 100);

    return () => {
      clearTimeout(timer);
      if (tween) {
        if (tween.scrollTrigger) tween.scrollTrigger.kill();
        tween.kill();
      }
    };
  }, []);

  return (
    <section ref={scope} className="bg-ink py-24 md:py-40">
      <div ref={rootRef} className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionHeading eyebrow="Our Process" title={<>How we<br />build.</>} />
        <div className="relative mt-16 md:mt-24">
          <div className="absolute left-[7px] top-0 h-full w-px bg-buttermilk/10 md:left-1/2" />
          
          {/* Progress Line */}
          <div
            ref={lineRef}
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-lemon md:left-1/2"
          />
          
          <div className="space-y-12 md:space-y-24">
            {stages.map((s, i) => (
              <div
                key={s.n}
                data-reveal
                className="relative grid pl-10 md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-lemon bg-ink md:left-1/2 md:-translate-x-1/2" />
                {i % 2 === 0 ? (
                  <>
                    <div className="md:pr-16 md:text-right">
                      <span className="font-display text-sm font-semibold text-lemon">{s.n}</span>
                      <h3 className="mt-2 font-display text-2xl font-normal text-buttermilk md:text-3xl">
                        {s.t}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-concrete md:ml-auto">
                        {s.d}
                      </p>
                    </div>
                    <div className="hidden md:block" />
                  </>
                ) : (
                  <>
                    <div className="hidden md:block" />
                    <div className="md:pl-16">
                      <span className="font-display text-sm font-semibold text-lemon">{s.n}</span>
                      <h3 className="mt-2 font-display text-2xl font-normal text-buttermilk md:text-3xl">
                        {s.t}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-concrete">
                        {s.d}
                      </p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}