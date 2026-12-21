import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/brand';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActiveLink = (to: string) => {
    if (to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    if (to.startsWith('/#')) {
      return location.pathname === '/' && location.hash === to.slice(1);
    }
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 h-[68px] w-full bg-white transition-colors duration-200 border-b ${
        scrolled ? 'border-[#D5DBE3]' : 'border-[#E4E7EC]'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Official Unmodified Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10366B]"
          aria-label="Bazaargrow.com Home"
        >
          <BrandLogo variant="default" className="!h-10 !w-[158px]" />
        </Link>

        {/* Zone 2: Clean typographic navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const active = isActiveLink(link.to);
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`link-underline py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10366B] ${
                  active
                    ? 'text-[#10366B]'
                    : 'text-[#687385] hover:text-[#10366B]'
                }`}
              >
                {t.nav[link.label]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#F28C00]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center rounded-sm bg-[#F28C00] px-5 py-2.5 text-[13.5px] font-semibold text-[#0B264C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D87C00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10366B]"
          >
            {t.nav.quoteCta}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center w-11 h-11 rounded-sm text-[#10366B] hover:bg-[#F7F8FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10366B]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-[#E4E7EC] bg-white shadow-sm"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-[1240px] px-5 py-4 divide-y divide-[#F0F2F5]"
            >
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.to);
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`flex items-center justify-between py-3.5 text-[15px] font-medium transition-colors ${
                      active ? 'text-[#10366B]' : 'text-[#687385] hover:text-[#10366B]'
                    }`}
                  >
                    <span>{t.nav[link.label]}</span>
                    {active && (
                      <span className="h-[2px] w-4 bg-[#F28C00]" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-4">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center rounded-sm bg-[#F28C00] px-5 py-3 text-[14.5px] font-semibold text-[#0B264C] transition-colors hover:bg-[#D87C00]"
                >
                  {t.nav.quoteCta}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
