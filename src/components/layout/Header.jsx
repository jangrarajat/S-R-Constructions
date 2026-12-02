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
            ? 'border-b border-warmwhite/10 bg-ink/90 py-3 backdrop-blur-md'
            : 'bg-gradient-to-b from-ink/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
          <Link
            to="/"
            className="font-display text-2xl font-extrabold tracking-tightest text-warmwhite"
            aria-label={`${site.name} home`}
          >
            ATLAS<span className="text-orange">.</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `nav-link font-display text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isActive ? 'active text-orange' : 'text-warmwhite/80 hover:text-warmwhite'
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
              className="border border-orange bg-orange px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-transparent hover:text-orange"
            >
              Contact Us
            </Link>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex h-11 w-11 items-center justify-center text-warmwhite lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}