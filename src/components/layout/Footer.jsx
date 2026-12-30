import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Facebook, ArrowUpRight, Twitter, TwitterIcon, LucideTwitter } from 'lucide-react';
import { navLinks, site } from '../../data/site';
import { services } from '../../data/services';
import { FaXTwitter } from 'react-icons/fa6';
// Title Case Function
const toTitleCase = (str) => {
  if (!str) return '';
  return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
};

export default function Footer() {
  return (
    <footer className="border-t border-buttermilk/10 bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center">
              <img
                src="https://res.cloudinary.com/dobxire9c/image/upload/v1798625350/Anivani_LoO_3_iz2zax.png"
                alt="ANIVANI"
                className="h-8 w-auto md:h-10"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-concrete">
              {site.description}
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-concrete transition hover:text-lemon">
                <Linkedin size={18} />
              </a>
                 <a href={site.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-concrete transition hover:text-lemon">
                <FaXTwitter size={18} />
              </a>
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-concrete transition hover:text-lemon">
                <Instagram size={18} />
              </a>
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-concrete transition hover:text-lemon">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-lemon">Navigate</h3>
            <ul className="mt-6 space-y-3 text-sm text-concrete">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition hover:text-buttermilk">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-lemon">Services</h3>
            <ul className="mt-6 space-y-3 text-sm text-concrete">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition hover:text-buttermilk">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-lemon">Contact</h3>
            <ul className="mt-6 space-y-3 text-sm text-concrete">
              {/* Number 1 */}
              <li>
                <a href={`tel:${site.phone}`} className="transition hover:text-buttermilk">{site.phone}</a>
              </li>
              {/* Number 2 */}
              <li>
                <a href={`tel:${site.phoneHref}`} className="transition hover:text-buttermilk">+91 {site.phoneHref.replace('+91', '')}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition hover:text-buttermilk">{site.email}</a>
              </li>
              {/* Applied Title Case Here */}
              <li className="leading-relaxed">{toTitleCase(site.address)}</li>
              <li className="leading-relaxed">{site.hours}</li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-buttermilk transition hover:text-lemon"
            >
              Start a project <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-buttermilk/10 pt-8 text-xs text-concrete md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition hover:text-buttermilk">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-buttermilk">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}