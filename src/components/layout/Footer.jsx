import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Facebook, ArrowUpRight } from 'lucide-react';
import { navLinks, site } from '../../data/site';
import { services } from '../../data/services';

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="font-display text-3xl font-extrabold tracking-tightest text-cream">
              ATLAS<span className="text-gold-glossy">.</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-silver">{site.description}</p>
            <div className="mt-8 flex items-center gap-4">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-silver transition hover:text-gold"><Instagram size={18} /></a>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-silver transition hover:text-gold"><Linkedin size={18} /></a>
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-silver transition hover:text-gold"><Facebook size={18} /></a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">Navigate</h3>
            <ul className="mt-6 space-y-3 text-sm text-silver">
              {navLinks.map((l) => (
                <li key={l.to}><Link to={l.to} className="transition hover:text-cream">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">Services</h3>
            <ul className="mt-6 space-y-3 text-sm text-silver">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`} className="transition hover:text-cream">{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">Contact</h3>
            <ul className="mt-6 space-y-3 text-sm text-silver">
              <li><a href={`tel:${site.phoneHref}`} className="transition hover:text-cream">{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="transition hover:text-cream">{site.email}</a></li>
              <li className="leading-relaxed">{site.address}</li>
              <li className="leading-relaxed">{site.hours}</li>
            </ul>
            <Link to="/contact" className="mt-6 rounded-sm inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-cream transition hover:text-gold">
              Start a project <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-xs text-silver md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition hover:text-cream">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-cream">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}