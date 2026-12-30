import { ArrowUpRight } from 'lucide-react';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import SectionHeading from '../ui/SectionHeading';

const sectors = [
  {
    title: 'Industrial',
    image: 'https://res.cloudinary.com/dobxire9c/image/upload/v1797608403/WhatsApp_Image_2026-04-04_at_1.33.00_PM_2_ncgiyu.jpg',
  },
  {
    title: 'Commercial',
    image: 'https://res.cloudinary.com/dobxire9c/image/upload/v1797602183/Picture12_fb6jsi.jpg',
  },
  {
    title: 'Residential',
    image: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796490482/PhotoshopExtension_Image_2_ec1gtl.png',
  },
  
];

export default function Sectors() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-starry py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        
        <SectionHeading 
          eyebrow="Our Expertise" 
          title={<>Sectors We<br />Work In.</>} 
        />

        {/* Grid Layout */}
        <div className="mt-16 grid grid-cols-1 border-t border-l border-buttermilk/10 sm:grid-cols-2 md:mt-24 md:grid-cols-3">
          {sectors.map((sector, i) => (
            <div
              key={sector.title}
              data-reveal
              className="group relative flex h-64 items-center justify-center overflow-hidden border-b border-r border-buttermilk/10 p-6 md:h-80"
            >
              {/* Background Image (Hidden initially, reveals on hover) */}
              <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                {/* Dark overlay so text is readable on the image */}
                <div className="absolute inset-0 bg-ink/70 transition-opacity duration-500" />
              </div>

              {/* Default State: Clean Typography (Visible before hover) */}
              <h3 className="relative z-10 font-display text-2xl font-normal text-buttermilk transition-all duration-500 group-hover:-translate-y-4 group-hover:text-lemon md:text-3xl">
                {sector.title}
              </h3>
              
              {/* Arrow (Appears on hover) */}
              <ArrowUpRight 
                size={28} 
                className="absolute bottom-8 right-8 z-10 translate-y-4 text-lemon opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" 
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}