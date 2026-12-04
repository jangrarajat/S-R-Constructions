import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { navLinks, site } from '../../data/site';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-[100] w-full transition-all duration-500 ${
          scrolled
            ? 'bg-gradient-to-r from-navy-dark/95 via-navy/90 to-gold/10 py-3 backdrop-blur-xl border-b border-gold/20 shadow-[0_10px_30px_-10px_rgba(212,175,55,0.15)]'
            : 'bg-gradient-to-b from-navy-dark/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
          <Link
            to="/"
            className="font-display text-2xl font-extrabold tracking-tightest text-cream transition-opacity hover:opacity-90"
            aria-label={`${site.name} home`}
          >
            ATLAS<span className="text-gold-glossy">.</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `nav-link font-display text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isActive ? 'active text-gold-glossy' : 'text-cream/80 hover:text-cream'
                  }`
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              to="/contact"
              className="bg-gold-glossy px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </div>

          {/* Hamburger menu button - hidden when menu is open */}
          {!open && (
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center text-cream transition-colors hover:text-gold lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={26} />
            </button>
          )}
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}