import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Facebook, ArrowUpRight } from 'lucide-react';
import { navLinks, site } from '../../data/site';
import { services } from '../../data/services';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/10 bg-premium-gradient-alt pt-20 pb-8">
      {/* Background glow effect behind the footer */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-gold/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          
          {/* Brand & About */}
          <div className="md:col-span-4">
            <Link to="/" className="font-display text-3xl font-extrabold tracking-tightest text-cream">
              ATLAS<span className="text-gold-glossy">.</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-silver">
              {site.description}
            </p>
            
            {/* Social Icons with Glossy Hover */}
            <div className="mt-8 flex items-center gap-4">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="group flex h-10 w-10 items-center justify-center rounded-full border border-cream/10 bg-navy-dark/50 text-silver transition-all duration-300 hover:border-gold/50 hover:bg-gold-glossy hover:text-navy-dark">
                <Instagram size={18} className="transition-transform group-hover:scale-110" />
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="group flex h-10 w-10 items-center justify-center rounded-full border border-cream/10 bg-navy-dark/50 text-silver transition-all duration-300 hover:border-gold/50 hover:bg-gold-glossy hover:text-navy-dark">
                <Linkedin size={18} className="transition-transform group-hover:scale-110" />
              </a>
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="group flex h-10 w-10 items-center justify-center rounded-full border border-cream/10 bg-navy-dark/50 text-silver transition-all duration-300 hover:border-gold/50 hover:bg-gold-glossy hover:text-navy-dark">
                <Facebook size={18} className="transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">Navigate</h3>
            <ul className="mt-6 space-y-3 text-sm text-silver">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors duration-300 hover:text-gold-glossy">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">Services</h3>
            <ul className="mt-6 space-y-3 text-sm text-silver">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition-colors duration-300 hover:text-gold-glossy">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">Contact</h3>
            <ul className="mt-6 space-y-3 text-sm text-silver">
              <li><a href={`tel:${site.phoneHref}`} className="transition-colors duration-300 hover:text-gold-glossy">{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="transition-colors duration-300 hover:text-gold-glossy">{site.email}</a></li>
              <li className="leading-relaxed">{site.address}</li>
              <li className="leading-relaxed">{site.hours}</li>
            </ul>
            
            <Link 
              to="/contact" 
              className="mt-6 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:text-gold"
            >
              Start a project <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-xs text-silver md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors duration-300 hover:text-gold">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors duration-300 hover:text-gold">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}