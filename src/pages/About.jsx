import { useEffect, useState } from 'react';
import RevealImage from '../components/ui/RevealImage';
import SectionHeading from '../components/ui/SectionHeading';
import Counter from '../components/ui/Counter';
import CTASection from '../components/sections/CTASection';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import { site } from '../data/site';
import { Plus, Minus } from 'lucide-react'; // Icons for FAQ

const ABOUT_HERO_IMAGES = [
  '/images/about-hero.jpg',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=80',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=80',
];

const IMG2 = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80';
const IMG3 = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80';
const IMG_PILLAR = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80';
const IMG_INFO = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80';

const values = [
  { t: 'Precision', d: 'We measure twice. Tolerances are not a suggestion.' },
  { t: 'Integrity', d: 'What we quote is what we build. No substitutions.' },
  { t: 'Collaboration', d: 'The client, designer and builder are one team.' },
  { t: 'Craft', d: 'Finishes are judged by touch, not just sight.' },
];

const leadership = [
  { name: 'Mahipal', role: 'Project Coordinator (10+ Years)', desc: 'Efficient project coordinator playing a key role in planning, executing and ensuring timely delivery of projects. Strong organizational skills and attention to detail.' },
  { name: 'Meghraj', role: 'Senior Engineer (10+ Years)', desc: 'Experienced Senior Engineer with in-depth technical knowledge. Expertise in solving complex engineering challenges, ensuring quality standards and efficient construction processes.' },
  { name: 'Chandrakumar Thite', role: 'Mentor & Associate (45+ Years)', desc: 'A professional with a vast experience of over 45 years. He is the guiding and motivating force, providing necessary guidance to the team.' },
];

const pillars = [
  { num: '01.', title: 'OUR PEOPLE', desc: 'Our expert engineers and builders bring dedication, skill, and passion to every project, ensuring quality craftsmanship and lasting results.' },
  { num: '02.', title: 'OUR PROCESS', desc: 'We follow a transparent process focused on precision, planning, and efficiency, delivering projects on schedule with reliable, consistent outcomes.' },
  { num: '03.', title: 'PARTNERSHIP', desc: 'Through strong partnerships with clients, suppliers, and communities, we build trust and collaboration that lead to successful, enduring projects together.' },
];

const faqs = [
  { q: 'How do you ensure client satisfaction?', a: 'We prioritize clear communication, transparency, and attention to detail at every stage of the project. From the initial consultation to the final handover, our team works closely with clients to ensure expectations are met — and often exceeded. Regular updates, quality checks, and client feedback loops keep the process smooth and stress-free.' },
  { q: 'Can you assist with budgeting and financial planning for my project?', a: 'Yes, we provide detailed cost estimates and work closely with you to plan your budget effectively without compromising on quality.' },
  { q: 'Do you provide tailored solutions for custom properties?', a: 'Absolutely. We specialize in custom builds and tailor our construction processes to meet the unique architectural and structural needs of your property.' },
  { q: 'What makes your construction process transparent and reliable?', a: 'Our transparent process involves regular progress reports, open communication channels, and a strict adherence to safety and quality standards at every milestone.' },
];

export default function About() {
  const scope = useRevealOnScroll();
  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const currentSrc = ABOUT_HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= ABOUT_HERO_IMAGES.length;

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    document.title = `About — ${site.name}`;
  }, []);

  const handleError = () => {
    setImgLoaded(false);
    setSrcIndex((i) => i + 1);
  };

  const handleLoad = (e) => {
    if (e?.target?.naturalWidth === 0) {
      handleError();
      return;
    }
    setImgLoaded(true);
  };

  return (
    <div ref={scope}>
      {/* Hero Section */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[80vh] md:pb-24 md:pt-52">
        <div className="absolute inset-0 z-0">
          {!allFailed && (
            <img
              key={currentSrc}
              src={currentSrc}
              alt="About ANIVANI"
              className={`h-full w-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={handleLoad}
              onError={handleError}
            />
          )}
          {!imgLoaded && !allFailed && <div className="absolute inset-0 animate-pulse bg-charcoal" />}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">About Anivani</p>
          <h1 className="max-w-5xl font-display text-mega font-normal uppercase leading-[0.88] tracking-tightest text-buttermilk">
            Builders of<br />consequence.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            {site.name} is a design-led construction firm established in {site.founded}. We deliver buildings that
            perform as well as they look — across residential, commercial, industrial and civic sectors.
          </p>
        </div>
      </section>

      {/* Foundation Section */}
      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-2 md:gap-24 md:px-10">
          <div>
            <p className="eyebrow mb-6" data-reveal>Our Foundation</p>
            <h2 className="font-display text-4xl font-normal leading-[0.95] tracking-tightest text-buttermilk md:text-5xl" data-reveal>
              Built on experience.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-concrete" data-reveal>
              <p>
                The foundation of our company <strong>{site.name}</strong> rests on our team of experienced and dedicated professionals. Mahipal and Meghraj, together have an experience of over 15 years in the construction industry. With this experience, we bring a unique blend of expertise, dedication and quality to our company.
              </p>
              <p>
                We are privileged to have got support of Mr. CHANDRAKUMAR THITE, a professional with a vast experience of over 45 years, to be our mentor and associate. He is the guiding and motivating force, who provides us with necessary guidance.
              </p>
              <p>
                We believe that our complementary skills and experience enable our company to effectively manage and deliver a wide range of construction projects. We are strongly committed to quality, timeliness and customer satisfaction.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <RevealImage src={IMG2} alt="Construction team" className="aspect-[4/5] w-full" />
          </div>
        </div>
      </section>

      {/* Leadership / Team Section */}
      <section className="bg-starry py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionHeading eyebrow="Leadership" title={<>The people<br />behind the work.</>} />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {leadership.map((p) => (
              <div key={p.name} data-reveal className="border border-buttermilk/10 bg-ink/30 p-8">
                <h3 className="font-display text-2xl text-buttermilk">{p.name}</h3>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-lemon">{p.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-concrete">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="text-center md:text-left" data-reveal>
            <p className="eyebrow mb-4">{site.name}</p>
            <h2 className="font-display text-4xl font-normal leading-[0.95] tracking-tightest text-buttermilk md:text-5xl">
              Built on Three Pillars of Excellence
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-concrete">
              Our success is founded on people, process, and partnership delivering unmatched value and trust in every project.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-buttermilk/10 md:grid-cols-3">
            {pillars.map((item) => (
              <div key={item.num} data-reveal className="bg-ink p-8 md:p-12">
                <span className="font-display text-6xl font-extrabold text-starry md:text-8xl transition-colors duration-500 hover:text-lemon">
                  {item.num}
                </span>
                <h3 className="mt-6 font-display text-2xl text-buttermilk">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-concrete">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-starry py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:grid md:grid-cols-12 md:gap-16 md:px-10">
          <div className="md:col-span-5">
            <p className="eyebrow mb-6" data-reveal>Community Question</p>
            <h2 className="font-display text-4xl font-normal leading-[0.95] tracking-tightest text-buttermilk md:text-5xl" data-reveal>
              We offer commitment across every building project.
            </h2>
            <div className="mt-8">
              <RevealImage src={IMG_PILLAR} alt="Construction QA" className="aspect-square w-full max-w-md" />
            </div>
          </div>
          
          <div className="mt-12 md:col-span-7 md:mt-0">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  data-reveal
                  className="border-b border-buttermilk/10 pb-4"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    className="flex w-full items-center justify-between py-4 text-left font-display text-lg text-buttermilk transition-colors hover:text-lemon"
                  >
                    {faq.q}
                    {openFaq === index ? <Minus size={20} className="text-lemon" /> : <Plus size={20} />}
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="pb-4 text-sm leading-relaxed text-concrete">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-ink py-24 md:py-40">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 md:grid-cols-2 md:gap-24 md:px-10">
          <div className="order-2 md:order-1">
            <p className="eyebrow mb-6" data-reveal>Info Box</p>
            <h2 className="font-display text-4xl font-normal leading-[0.95] tracking-tightest text-buttermilk md:text-5xl" data-reveal>
              The first thing we build is trust.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-concrete" data-reveal>
              <p>
                We combine experience, innovation, and accountability to deliver projects that stand the test of time. Our team ensures every detail is managed with precision — from initial planning to project completion.
              </p>
              <p>
                Whether it's residential, commercial, or industrial, we bring clarity and trust to every phase of construction.
              </p>
              <p className="text-buttermilk italic">
                Our success begins with strong relationships. By listening to our clients and collaborating closely, we create spaces that reflect both vision and value. Every project is more than construction — it's a partnership built on trust, quality, and commitment.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <RevealImage src={IMG_INFO} alt="Trust and Partnership" className="aspect-[4/5] w-full" />
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="border-y border-buttermilk/10 bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
            {[
              { v: 180, s: '+', l: 'Projects Completed' },
              { v: 20, s: '+', l: 'Years of Experience' },
              { v: 95, s: '%', l: 'Happy Clients' },
              { v: 240, s: '+', l: 'Team Members' },
            ].map((s) => (
              <div key={s.l} data-reveal className="text-center md:text-left">
                <p className="font-display text-5xl font-normal text-buttermilk md:text-7xl">
                  <Counter end={s.v} suffix={s.s} />
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-concrete">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}