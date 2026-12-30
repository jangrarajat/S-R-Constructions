import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import RevealImage from '../ui/RevealImage';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import { site } from '../../data/site';

const INTRO_IMG = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80';

// Yeh function paragraph ke har word ko Title Case me badal dega
const toTitleCase = (str) => {
  return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
};

// Aapka paragraph yahan hai
const paragraphText = "We deliver industrial , commercial and residential  projects across India. Our in-house team of architects, engineers and craftsmen work as one — because great buildings are never the product of a single discipline.";

export default function Intro() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-starry py-24 md:py-40 overflow-hidden">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-12 md:gap-16 md:px-10">
        
        {/* Left Side: Image */}
        <div className="md:col-span-5 md:pt-12" data-reveal>
          <RevealImage
            src={INTRO_IMG}
            alt="Architect reviewing construction blueprints on site"
            className="aspect-[3/4] w-full"
            imgClassName="hover:scale-105 transition-transform duration-1000"
          />
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center md:col-span-7 md:pl-8">
          <p className="eyebrow mb-6 text-lemon" data-reveal>Who We Are</p>
          
          <h2 className="font-display text-4xl font-normal leading-[1.1] text-buttermilk md:text-5xl lg:text-6xl" data-reveal>
            We build with intent. Every line drawn, every load calculated, every finish chosen — <span className="text-lemon">deliberate.</span>
          </h2>
          
          <p className="mt-8 max-w-xl text-base leading-relaxed text-concrete md:text-lg" data-reveal>
            At <span className="text-buttermilk font-semibold">{site.name}</span>, {toTitleCase(paragraphText)}
          </p>

          <div className="mt-12 flex flex-col md:flex-row md:items-center gap-10" data-reveal>
            {/* Fixed 15 Years Stat */}
            <div className="flex items-center gap-4">
              <p className="font-display text-6xl font-bold text-buttermilk">
                15<span className="text-lemon">+</span>
              </p>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-[0.2em] text-buttermilk font-semibold">Years of</span>
                <span className="text-xs uppercase tracking-[0.2em] text-concrete">Experience</span>
              </div>
            </div>
            
            <div className="hidden md:block h-12 w-px bg-buttermilk/20" />

            {/* CTA Link */}
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.18em] text-buttermilk transition-colors hover:text-lemon"
            >
              <span className="relative overflow-hidden">
                Explore About Us
                <span className="absolute bottom-0 left-0 h-px w-full bg-lemon -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
              </span>
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}