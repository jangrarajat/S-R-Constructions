import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import gsap from 'gsap';
import { navLinks, site, getWhatsAppLink } from '../../data/site';

export default function MobileMenu({ open, onClose }) {
  const rootRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    if (!rootRef.current) return;
    const root = rootRef.current;
    const links = linksRef.current;

    if (open) {
      document.body.classList.add('no-scroll');
      gsap.killTweensOf(root);
      gsap.killTweensOf(links);
      gsap.set(root, { display: 'flex' });
      const tl = gsap.timeline();
      tl.fromTo(
        root,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power4.inOut' }
      ).fromTo(
        links,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );
    } else {
      document.body.classList.remove('no-scroll');
      const tl = gsap.timeline({ onComplete: () => gsap.set(root, { display: 'none' }) });
      tl.to(links, { y: -30, opacity: 0, stagger: 0.03, duration: 0.25 })
        .to(root, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'power4.inOut' }, '-=0.1');
    }
  }, [open]);

  return (
    <div
      ref={rootRef}
      // z-index 120 taaki ye Header (z-100) ke upar aaye
      className="fixed inset-0 z-[120] hidden flex-col bg-navy-dark"
      style={{ display: 'none' }}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <Link to="/" onClick={onClose} className="font-display text-2xl font-extrabold text-cream">
          ATLAS<span className="text-gold-glossy">.</span>
        </Link>
        <button
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center text-cream transition-colors hover:text-gold"
          aria-label="Close menu"
        >
          <X size={28} />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center gap-2 px-6">
        {navLinks.map((link, i) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            ref={(el) => (linksRef.current[i] = el)}
            className={({ isActive }) =>
              `font-display text-4xl font-bold uppercase tracking-tightest sm:text-5xl ${
                isActive ? 'text-gold-glossy' : 'text-cream hover:text-gold'
              }`
            }
            end={link.to === '/'}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-2 border-t border-cream/10 px-6 py-8 text-sm text-silver">
        <a href={`tel:${site.phoneHref}`} className="block hover:text-gold">
          {site.phone}
        </a>
        <a href={`mailto:${site.email}`} className="block hover:text-gold">
          {site.email}
        </a>
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block pt-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-glossy"
        >
          Chat on WhatsApp →
        </a>
      </div>
    </div>
  );
}