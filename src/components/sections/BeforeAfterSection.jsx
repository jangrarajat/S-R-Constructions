import BeforeAfterSlider from '../ui/BeforeAfterSlider';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import SectionHeading from '../ui/SectionHeading';

const comparisons = [
  {
    id: 1,
    title: 'The Vertica Tower',
    location: 'Mumbai',
    category: 'Commercial',
    beforeImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796470593/Screenshot_2026-12-05_170603_y1yjqi.png',
    afterImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796470593/Screenshot_2026-12-05_170615_aj5smm.png',
  },
  {
    id: 2,
    title: 'Villa Monolith',
    location: 'Alibaug',
    category: 'Residential',
    beforeImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796465975/Screenshot_2026-12-05_154553_cygbti.png',
    afterImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1796465975/Screenshot_2026-12-05_154604_rxovgd.png',
  },
];

export default function BeforeAfterSection() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-starry py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionHeading
          eyebrow="Transformation"
          title={<>From Vision<br />to Reality.</>}
        />
        <p className="mt-6 max-w-xl text-base leading-relaxed text-concrete" data-reveal>
          Every great structure begins with a vision. Discover the transformation behind our work.
        </p>

        <div className="mt-16 space-y-16 md:space-y-24">
          {comparisons.map((item) => (
            <div key={item.id} data-reveal className="grid gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-8">
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                />
              </div>
              <div className="flex flex-col justify-center md:col-span-4">
                <p className="text-xs uppercase tracking-[0.2em] text-lemon">{item.category}</p>
                <h3 className="mt-2 font-display text-3xl text-buttermilk">{item.title}</h3>
                <p className="mt-2 text-sm text-concrete">{item.location}</p>
                <button className="mt-6 self-start border-b border-buttermilk pb-1 font-display text-xs font-semibold uppercase tracking-[0.18em] text-buttermilk transition hover:border-lemon hover:text-lemon">
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}