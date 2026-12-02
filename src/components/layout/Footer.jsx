import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Facebook, ArrowUpRight } from 'lucide-react';
import { navLinks, site } from '../../data/site';
import { services } from '../../data/services';

export default function Footer() {
  return (
    <footer className="border-t border-warmwhite/10 bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="font-display text-3xl font-extrabold tracking-tightest text-warmwhite">
              ATLAS<span className="text-orange">.</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-concrete">
              {site.description}
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-concrete transition hover:text-orange">
                <Instagram size={18} />
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-concrete transition hover:text-orange">
                <Linkedin size={18} />
              </a>
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-concrete transition hover:text-orange">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">Navigate</h3>
            <ul className="mt-6 space-y-3 text-sm text-concrete">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition hover:text-warmwhite">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">Services</h3>
            <ul className="mt-6 space-y-3 text-sm text-concrete">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition hover:text-warmwhite">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">Contact</h3>
            <ul className="mt-6 space-y-3 text-sm text-concrete">
              <li>
                <a href={`tel:${site.phoneHref}`} className="transition hover:text-warmwhite">{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition hover:text-warmwhite">{site.email}</a>
              </li>
              <li className="leading-relaxed">{site.address}</li>
              <li className="leading-relaxed">{site.hours}</li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-warmwhite transition hover:text-orange"
            >
              Start a project <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-warmwhite/10 pt-8 text-xs text-concrete md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition hover:text-warmwhite">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-warmwhite">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}