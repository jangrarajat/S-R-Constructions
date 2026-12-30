import BeforeAfterSlider from '../ui/BeforeAfterSlider';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import SectionHeading from '../ui/SectionHeading';
import { useNavigate } from 'react-router-dom';

const comparisons = [
  {
    id: 1,
    title: 'Shree Cement Ltd., Nawalgarh',
    location: 'Mumbai',
    category: 'Industrial',
    beforeImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1797608403/WhatsApp_Image_2026-04-04_at_1.33.00_PM_2_ncgiyu.jpg',
    afterImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1798609213/Modern_Arched_Industrial_Warehouse_colhmz.png',
  },
  {
    id: 2,
    title: 'Karma LakeLand, Manesar',
    location: 'Alibaug',
    category: 'Commercial',
    beforeImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1797602173/IMG-20241031-WA0072_rl9d2i.jpg',
    afterImage: 'https://res.cloudinary.com/dobxire9c/image/upload/v1797602183/Picture12_fb6jsi.jpg',
  },
];

export default function BeforeAfterSection() {
  const scope = useRevealOnScroll();
  const navigate = useNavigate();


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
                {/* <p className="mt-2 text-sm text-concrete">{item.location}</p> */}
              <button
  onClick={() => navigate("/projects")}
  className="mt-6 self-start border-b border-buttermilk pb-1 font-display text-xs font-semibold uppercase tracking-[0.18em] text-buttermilk transition hover:border-lemon hover:text-lemon"
>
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