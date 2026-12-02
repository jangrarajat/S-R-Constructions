import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import SectionHeading from '../ui/SectionHeading';

const testimonials = [
  {
    name: 'Rohit Mehta',
    role: 'Managing Director, Vertica Holdings',
    quote:
      'Atlas treated our tower like their own project. When a metro coordination issue threatened the programme, their team had a revised method statement on my desk within 48 hours. That is the difference.',
  },
  {
    name: 'Ananya Iyer',
    role: 'Homeowner, Villa Monolith',
    quote:
      'We wanted a house that felt like it belonged to the land. What we got was a home that feels like it grew from it. The concrete work alone is worth the visit.',
  },
  {
    name: 'Vikram Shetty',
    role: 'Director, Meridian Logistics',
    quote:
      'The park was operational on schedule, and every dock tested correctly on day one. In warehousing, that matters more than design awards.',
  },
  {
    name: 'Priya Kapoor',
    role: 'Founder, The Foundry Loft',
    quote:
      'They respected the building. That is rare. The heritage features are intact and the new work disappears into the original fabric.',
  },
];

export default function Testimonials() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-charcoal py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Client Voices" title={<>Trusted by<br />those who build.</>} />
          <div className="flex items-center gap-3" data-reveal>
            <button className="test-prev flex h-12 w-12 items-center justify-center border border-warmwhite/20 text-warmwhite transition hover:border-orange hover:text-orange">
              <ChevronLeft size={20} />
            </button>
            <button className="test-next flex h-12 w-12 items-center justify-center border border-warmwhite/20 text-warmwhite transition hover:border-orange hover:text-orange">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="mt-16 md:mt-24" data-reveal>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={32}
            slidesPerView={1}
            navigation={{ prevEl: '.test-prev', nextEl: '.test-next' }}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            loop
            breakpoints={{ 768: { slidesPerView: 2 } }}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="flex h-full flex-col justify-between border-t border-warmwhite/15 pt-8">
                  <p className="font-display text-xl leading-relaxed text-warmwhite/90 md:text-2xl">
                    “{t.quote}”
                  </p>
                  <div className="mt-10">
                    <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-orange">
                      {t.name}
                    </p>
                    <p className="mt-1 text-xs text-concrete">{t.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}