import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import RevealImage from '../ui/RevealImage';

const EXP_IMG = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80';

export default function ExperienceSection() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-5xl font-bold leading-[1.05] text-buttermilk md:text-6xl lg:text-7xl" data-reveal>
              <span className="block text-lemon">15 Years of</span>
              <span className="block text-stroke">Trusted</span>
              <span className="block">Expertise</span>
            </h2>
            
            <p className="mt-8 max-w-md text-base leading-relaxed text-concrete md:text-lg" data-reveal>
              Our commitment to quality, safety, and customer satisfaction sets us apart in the industry.
            </p>
            
            <div className="mt-10" data-reveal>
              <Link
                to="/about"
                className="group inline-flex items-center gap-4 bg-lemon px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-buttermilk"
              >
                Discover Us
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Image with Floating Yellow Box */}
          <div className="relative" data-reveal>
            <RevealImage
              src={EXP_IMG}
              alt="Construction site engineer"
              className="aspect-[4/5] w-full md:aspect-square lg:aspect-[4/5]"
            />
            
            {/* Floating Yellow Box */}
            <div className="absolute -bottom-8 -left-8 bg-lemon p-8 text-ink shadow-2xl md:-bottom-10 md:-left-10 md:p-10">
              <p className="font-display text-6xl font-bold md:text-8xl">15</p>
              <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.2em] md:text-sm">
                Years of<br />Experience
              </p>
              {/* Optional small arrow at bottom right of box */}
              <ArrowRight className="absolute bottom-4 right-4 -rotate-45" size={20} />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}