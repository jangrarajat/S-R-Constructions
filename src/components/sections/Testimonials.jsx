
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

import 'swiper/css';

import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import SectionHeading from '../ui/SectionHeading';

const testimonials = [
  {
    number: '01',
    name: 'Mr. Dinesh Tailor',
    company: 'Shree Cement Ltd., Nawalgarh',
    review:
      'The overall approach towards project execution was impressive. The team demonstrated strong technical understanding, maintained professional coordination and paid close attention to construction quality throughout the work.',
  },
  {
    number: '02',
    name: 'Mr. Navdeep',
    company: 'Havells India Ltd., Ghiloth',
    review:
      'What stood out was the professionalism and attention to detail. From initial planning to execution, the team maintained clear communication and delivered a well-organised construction experience.',
  },
  {
    number: '03',
    name: 'Mr. Vikash / Mr. Sharadh',
    company: 'RAINBOW CHILDRENS MIDICARE LIMITED Gurgaon',
    review:
      'A professional team with a good understanding of infrastructure requirements. Their focus on quality, proper coordination and systematic execution made the overall project process smooth.',
  },
  {
    number: '04',
    name: 'Mr. Subhash',
    company: 'DDA Golf Course, Dwarka',
    review:
      'The quality of workmanship and finishing deserves appreciation. The team maintained a practical approach towards execution and showed commitment to delivering work with attention to every detail.',
  },
  {
    number: '05',
    name: 'Mr. Rahul Dev',
    company: 'Kingfa Science & Technology India Ltd., Bhiwadi',
    review:
      'A dependable approach to construction and project management. Their planning, technical knowledge and ability to coordinate different project requirements made a positive impression.',
  },
  {
    number: '06',
    name: 'Mr. Hanuman',
    company: 'BirlaNu Ltd. Jhajjar',
    review:
      'The team demonstrated dedication towards quality and professional standards. Their structured working process and attention to construction details reflected a serious commitment to the project.',
  },
  {
    number: '07',
    name: 'Mr. Mustkin',
    company: 'Karma LakeLand, Manesar',
    review:
      'The overall construction approach reflected a good balance of planning, execution and finishing. The team showed professionalism throughout and maintained focus on delivering quality work.',
  },
];

export default function Testimonials() {
  const scope = useRevealOnScroll();

  return (
    <section
      ref={scope}
      className="overflow-hidden bg-ink py-24 md:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Client Testimonials"
            title={
              <>
                Built on trust.<br />
                Backed by relationships.
              </>
            }
          />

          {/* Navigation */}
          <div className="flex items-center gap-3" data-reveal>
            <button
              type="button"
              aria-label="Previous testimonial"
              className="test-prev flex h-12 w-12 items-center justify-center border border-buttermilk/20 text-buttermilk transition hover:border-lemon hover:text-lemon"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              className="test-next flex h-12 w-12 items-center justify-center border border-buttermilk/20 text-buttermilk transition hover:border-lemon hover:text-lemon"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="mt-16 md:mt-24" data-reveal>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              prevEl: '.test-prev',
              nextEl: '.test-next',
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 40,
              },
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.number}>
                <div className="flex h-full min-h-[390px] flex-col justify-between border-l border-buttermilk/20 pl-6 md:min-h-[420px] md:pl-10">

                  {/* Quote Icon */}
                  <div>
                    <div className="mb-8 flex items-center justify-between">
                      <Quote
                        size={38}
                        strokeWidth={1}
                        className="text-lemon"
                      />

                      <span className="font-display text-xs tracking-[0.2em] text-concrete">
                        {item.number} / 07
                      </span>
                    </div>

                    {/* Review */}
                    <p className="font-display text-xl leading-relaxed text-buttermilk md:text-3xl">
                      “{item.review}”
                    </p>
                  </div>

                  {/* Client Information */}
                  <div className="mt-12 border-t border-buttermilk/15 pt-6">
                    <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-lemon">
                      {item.name}
                    </p>

                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-concrete">
                      {item.company}
                    </p>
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
