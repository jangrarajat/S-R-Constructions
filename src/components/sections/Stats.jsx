import Counter from '../ui/Counter';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';

const stats = [
  { value: 180, suffix: '+', label: 'Projects Completed' },
  { value: 20, suffix: '+', label: 'Years of Experience' },
  { value: 95, suffix: '%', label: 'Happy Clients' },
  { value: 240, suffix: '+', label: 'Team Members' },
];

export default function Stats() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="border-y border-warmwhite/10 bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal className="text-center md:text-left">
              <p className="font-display text-5xl font-extrabold text-warmwhite md:text-7xl">
                <Counter end={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-concrete">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}