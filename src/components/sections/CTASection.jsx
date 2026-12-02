import Button from '../ui/Button';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';

const BG =
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=80';

export default function CTASection() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="relative overflow-hidden bg-ink">
      <img
        src={BG}
        alt="Construction team on a site at golden hour"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="relative mx-auto max-w-[1600px] px-6 py-28 text-center md:px-10 md:py-48">
        <p className="eyebrow mb-6" data-reveal>Start a Conversation</p>
        <h2
          className="mx-auto max-w-4xl font-display text-giant font-bold leading-[0.95] tracking-tightest text-warmwhite"
          data-reveal
        >
          Let's build something extraordinary.
        </h2>
        <div className="mt-10 flex justify-center" data-reveal>
          <Button to="/contact">Start Your Project</Button>
        </div>
      </div>
    </section>
  );
}