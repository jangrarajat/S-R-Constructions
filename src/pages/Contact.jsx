import { useEffect, useState } from 'react';
import { site, getWhatsAppLink } from '../data/site';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const HERO_IMAGES = [
  '/images/contact-hero.jpg',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=80',
];

const projectTypes = [
  'Residential Construction', 'Commercial Construction', 'Industrial Construction', 
  'Infrastructure', 'Renovation', 'Interior', 'Other',
];
const budgets = ['Under ₹50L', '₹50L – ₹1Cr', '₹1Cr – ₹5Cr', '₹5Cr – ₹20Cr', '₹20Cr+'];

export default function Contact() {
  const scope = useRevealOnScroll();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: '', location: '', budget: '', description: '' });
  const [errors, setErrors] = useState({});

  const [srcIndex, setSrcIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const currentSrc = HERO_IMAGES[srcIndex];
  const allFailed = srcIndex >= HERO_IMAGES.length;

  useEffect(() => {
    document.title = `Contact — ${site.name}`;
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.type) e.type = 'Select a project type';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', type: '', location: '', budget: '', description: '' });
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
              alt="Contact Atlas"
              className={`h-full w-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={(e) => { if (e.target.naturalWidth > 0) setImgLoaded(true); else setSrcIndex(i => i + 1); }}
              onError={() => setSrcIndex(i => i + 1)}
            />
          )}
          {!imgLoaded && !allFailed && <div className="absolute inset-0 animate-pulse bg-charcoal" />}
          
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">Contact</p>
          <h1 className="max-w-5xl font-display text-mega font-extrabold uppercase leading-[0.88] tracking-tightest text-warmwhite">
            Let's talk.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            Tell us about your project. We respond to every inquiry within one business day.
          </p>
        </div>
      </section>

      <section className="bg-ink pb-24 pt-16 md:pb-40 md:pt-24">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-4">
            <div className="space-y-8">
              <div data-reveal>
                <div className="flex items-center gap-3 text-orange"><Phone size={18} /><span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Phone</span></div>
                <a href={`tel:${site.phoneHref}`} className="mt-3 block text-lg text-warmwhite hover:text-orange">{site.phone}</a>
              </div>
              <div data-reveal>
                <div className="flex items-center gap-3 text-orange"><Mail size={18} /><span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Email</span></div>
                <a href={`mailto:${site.email}`} className="mt-3 block text-lg text-warmwhite hover:text-orange">{site.email}</a>
              </div>
              <div data-reveal>
                <div className="flex items-center gap-3 text-orange"><MapPin size={18} /><span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Office</span></div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-concrete">{site.address}</p>
              </div>
              <div data-reveal>
                <div className="flex items-center gap-3 text-orange"><Clock size={18} /><span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Hours</span></div>
                <p className="mt-3 text-sm text-concrete">{site.hours}</p>
              </div>
              <div data-reveal>
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="inline-block border border-[#25D366]/40 px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#25D366] transition hover:bg-[#25D366] hover:text-ink">
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-12 overflow-hidden" data-reveal>
              <iframe title="Office location" src={site.mapEmbed} width="100%" height="260" style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>

          <div className="md:col-span-8">
            {submitted ? (
              <div className="border border-orange/40 bg-orange/10 p-8">
                <h2 className="font-display text-2xl font-bold text-warmwhite">Thank you.</h2>
                <p className="mt-3 text-sm leading-relaxed text-concrete">Your inquiry has been received. Our team will respond within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate data-reveal>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Full Name *</label>
                    <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange" />
                    {errors.name && <p className="mt-1 text-xs text-orange">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Phone *</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange" />
                    {errors.phone && <p className="mt-1 text-xs text-orange">{errors.phone}</p>}
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Email *</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange" />
                    {errors.email && <p className="mt-1 text-xs text-orange">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Project Type *</label>
                    <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border border-warmwhite/20 bg-ink px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange">
                      <option value="">Select type</option>
                      {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.type && <p className="mt-1 text-xs text-orange">{errors.type}</p>}
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Project Location</label>
                    <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange" />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Estimated Budget</label>
                    <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full border border-warmwhite/20 bg-ink px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange">
                      <option value="">Select budget</option>
                      {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Project Description</label>
                  <textarea rows={6} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-warmwhite/20 bg-transparent px-4 py-3 text-sm text-warmwhite outline-none focus:border-orange" />
                </div>
                <button type="submit" className="inline-flex items-center gap-3 bg-orange px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-warmwhite">
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}