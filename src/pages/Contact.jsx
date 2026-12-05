import { useEffect, useState } from 'react';
import { site, getWhatsAppLink } from '../data/site';
import { useRevealOnScroll } from '../hooks/useGSAPReveal';
import { Phone, Mail, MapPin, Clock, Linkedin, MessageCircle } from 'lucide-react';

const HERO_IMAGES = [
  '/images/contact-hero.jpg', 
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=80'
];

const projectTypes = [
  'Residential Construction', 'Commercial Construction', 'Industrial Construction', 
  'Infrastructure', 'Renovation', 'Interior', 'Other'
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

  useEffect(() => { document.title = `Contact — ${site.name}`; }, []);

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
    <div ref={scope} className="bg-ink min-h-screen">
      
      {/* Hero Section */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink pb-16 pt-48 md:min-h-[70vh] md:pb-24 md:pt-52">
        <div className="absolute inset-0 z-0">
          {!allFailed && (
            <img 
              key={currentSrc} 
              src={currentSrc} 
              alt="Contact ANIVANI" 
              className={`h-full w-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`} 
              onLoad={(e) => { if (e.target.naturalWidth > 0) setImgLoaded(true); else setSrcIndex(i => i + 1); }} 
              onError={() => setSrcIndex(i => i + 1)} 
            />
          )}
          {!imgLoaded && !allFailed && <div className="absolute inset-0 animate-pulse bg-starry" />}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <p className="eyebrow mb-6">Contact</p>
          <h1 className="max-w-5xl font-display text-mega font-normal uppercase leading-[0.88] tracking-tightest text-buttermilk">
            Let's talk.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-concrete">
            Tell us about your project. We respond to every inquiry within one business day.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-starry pb-24 pt-16 md:pb-40 md:pt-24">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-10">
          
          {/* Left Sidebar */}
          <div className="md:col-span-4">
            <div className="space-y-8">
              <div data-reveal>
                <div className="flex items-center gap-3 text-lemon">
                  <Phone size={18} />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Phone</span>
                </div>
                <a href={`tel:${site.phoneHref}`} className="mt-3 block text-lg text-buttermilk hover:text-lemon">{site.phone}</a>
              </div>
              
              <div data-reveal>
                <div className="flex items-center gap-3 text-lemon">
                  <Mail size={18} />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Email</span>
                </div>
                <a href={`mailto:${site.email}`} className="mt-3 block text-lg text-buttermilk hover:text-lemon">{site.email}</a>
              </div>
              
              <div data-reveal>
                <div className="flex items-center gap-3 text-lemon">
                  <MapPin size={18} />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Office</span>
                </div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-concrete">{site.address}</p>
              </div>
              
              <div data-reveal>
                <div className="flex items-center gap-3 text-lemon">
                  <Clock size={18} />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.18em]">Hours</span>
                </div>
                <p className="mt-3 text-sm text-concrete">{site.hours}</p>
              </div>

              {/* Contact Buttons */}
              <div className="flex flex-wrap gap-3 pt-4" data-reveal>
                <a 
                  href={getWhatsAppLink()} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-lemon text-ink inline-flex items-center gap-2 px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:bg-buttermilk hover:-translate-y-0.5"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
                
                <a 
                  href={`tel:${site.phoneHref}`} 
                  className="bg-lemon text-ink inline-flex items-center gap-2 px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:bg-buttermilk hover:-translate-y-0.5"
                >
                  <Phone size={16} /> Call Now
                </a>
                
                <a 
                  href={site.socials.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="border border-buttermilk/20 text-buttermilk inline-flex items-center gap-2 px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:border-lemon hover:text-lemon hover:-translate-y-0.5"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="mt-12 overflow-hidden" data-reveal>
              <iframe 
                title="Office location" 
                src={site.mapEmbed} 
                width="100%" 
                height="260" 
                style={{ border: 0, filter: 'grayscale(100%) invert(92%)' }} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade" 
              />
            </div>
          </div>

          {/* Right Form */}
          <div className="md:col-span-8 border border-buttermilk/10 bg-ink/50 p-6 md:p-10">
            {submitted ? (
              <div className="border border-lemon/40 bg-lemon/10 p-8">
                <h2 className="font-display text-2xl text-buttermilk">Thank you.</h2>
                <p className="mt-3 text-sm leading-relaxed text-concrete">Your inquiry has been received. Our team will respond within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate data-reveal>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Full Name *</label>
                    <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-buttermilk/20 bg-transparent px-4 py-3 text-sm text-buttermilk outline-none focus:border-lemon" />
                    {errors.name && <p className="mt-1 text-xs text-lemon">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Phone *</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-buttermilk/20 bg-transparent px-4 py-3 text-sm text-buttermilk outline-none focus:border-lemon" />
                    {errors.phone && <p className="mt-1 text-xs text-lemon">{errors.phone}</p>}
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Email *</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-buttermilk/20 bg-transparent px-4 py-3 text-sm text-buttermilk outline-none focus:border-lemon" />
                    {errors.email && <p className="mt-1 text-xs text-lemon">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Project Type *</label>
                    <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border border-buttermilk/20 bg-ink px-4 py-3 text-sm text-buttermilk outline-none focus:border-lemon">
                      <option value="">Select type</option>
                      {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.type && <p className="mt-1 text-xs text-lemon">{errors.type}</p>}
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Project Location</label>
                    <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full border border-buttermilk/20 bg-transparent px-4 py-3 text-sm text-buttermilk outline-none focus:border-lemon" />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Estimated Budget</label>
                    <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full border border-buttermilk/20 bg-ink px-4 py-3 text-sm text-buttermilk outline-none focus:border-lemon">
                      <option value="">Select budget</option>
                      {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-concrete">Project Description</label>
                  <textarea rows={6} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-buttermilk/20 bg-transparent px-4 py-3 text-sm text-buttermilk outline-none focus:border-lemon" />
                </div>
                <button 
                  type="submit" 
                  className="bg-lemon text-ink inline-flex items-center gap-3 px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-300 hover:bg-buttermilk hover:-translate-y-0.5"
                >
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