import Counter from '../ui/Counter';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';

const stats = [
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 15, suffix: '+', label: 'Years of Experience' }, // Updated from 20 to 15
  { value: 95, suffix: '%', label: 'Happy Clients' },
  { value: 20, suffix: '+', label: 'Team Members' },
];

export default function Stats() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="border-y border-buttermilk/10 bg-starry py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal className="text-center md:text-left">
              <p className="font-display text-5xl font-normal text-buttermilk md:text-7xl">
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