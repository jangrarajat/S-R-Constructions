import { useEffect, useState } from 'react';
import { site } from '../data/site';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import CTASection from '../components/sections/CTASection';
import RevealImage from '../components/ui/RevealImage';

const HERO_IMAGES = [
  '/images/careers-hero.jpg',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=80',
];
const IMG = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80';

const positions = [
  { title: 'Site Engineer', type: 'Full-time', location: 'Mumbai', dept: 'Engineering' },
  { title: 'Project Manager', type: 'Full-time', location: 'Pune', dept: 'Projects' },
  { title: 'Architectural Designer', type: 'Full-time', location: 'Mumbai', dept: 'Design' },
  { title: 'Quantity Surveyor', type: 'Full-time', location: 'Mumbai', dept: 'Commercial' },
  { title: 'Site Supervisor', type: 'Full-time', location: 'Multiple', dept: 'Site Operations' },
];

export default function Careers() {
  const scope = useRevealOnScroll();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: '', message: '' });
  const [errors, setErrors] = useState({});

  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const currentSrc = HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= HERO_IMAGES.length;

  useEffect(() => {
    document.title = `Careers — ${site.name}`;
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.role) e.role = 'Select a position';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', role: '', message: '' });
    }
  };

  return (
    <div ref={scope}>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[70vh] md:pb-24 md:pt-52">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          {!allFailed && (
            <img
              key={currentSrc}
              src={currentSrc}
              alt="Careers at Atlas"
              className={`h-full w-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={(e) => { if (e.target.naturalWidth > 0) setImgLoaded(true); else setSrcIndex(i => i + 1); }}
              onError={() => setSrcIndex(i => i + 1)}
            />
          )}
          {!imgLoaded && !allFailed && <div className="absolute inset-0 animate-pulse bg-charcoal" />}
          
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">Join Us</p>
          <h1 className="max-w-5xl font-display text-mega font-extrabold uppercase leading-[0.88] tracking-tightest text-warmwhite">
            Careers.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            We hire for craft and character. If you care about the details and want to work on buildings that last, we'd like to hear from you.
          </p>
        </div>
      </section>

      <section className="bg-ink py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <RevealImage src={IMG} alt="Team on site" className="aspect-[16/9] w-full" />
        </div>
      </section>

      <section className="bg-ink pb-24 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <h2 className="font-display text-3xl font-bold tracking-tightest text-warmwhite md:text-5xl" data-reveal>
            Open positions.
          </h2>
          <div className="mt-12 divide-y divide-warmwhite/10 border-y border-warmwhite/10">
            {positions.map((p) => (
              <div key={p.title} data-reveal className="flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-warmwhite md:text-2xl">{p.title}</h3>
                  <p className="mt-1 text-sm text-concrete">{p.dept} — {p.location}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-[0.18em] text-orange">{p.type}</span>
                  <a href="#apply" className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-warmwhite underline-offset-4 hover:text-orange hover:underline">
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="bg-charcoal py-24 md:py-40">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <h2 className="font-display text-3xl font-bold tracking-tightest text-warmwhite md:text-5xl" data-reveal>
            Apply.
          </h2>
          <p className="mt-4 text-base text-concrete" data-reveal>
            Send us your details and we'll get back to you within a week.
          </p>

          {submitted ? (
            <div className="mt-10 border border-orange/40 bg-orange/10 p-6 text-sm text-warmwhite">
              Thanks — your application has been received. We'll be in touch shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 space-y-5" noValidate data-reveal>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Full Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange"
                  />
                  {errors.name && <p className="mt-1 text-xs text-orange">{errors.name}</p>}
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange"
                  />
                  {errors.email && <p className="mt-1 text-xs text-orange">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Position</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full border border-warmwhite/20 bg-ink px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange"
                >
                  <option value="">Select a position</option>
                  {positions.map((p) => (
                    <option key={p.title} value={p.title}>{p.title}</option>
                  ))}
                </select>
                {errors.role && <p className="mt-1 text-xs text-orange">{errors.role}</p>}
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-orange px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-warmwhite"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
}