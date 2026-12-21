import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, FOOTER_QUICK_LINKS } from '../data/brand';
import { SERVICES } from '../data/services';
import { BrandLogo } from './BrandLogo';
import { LanguageSelector } from './LanguageSelector';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#10366B] text-white">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-12 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              to="/"
              className="inline-flex bg-white px-4 py-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C00]"
              aria-label="Bazaargrow.com Home"
            >
              <BrandLogo variant="footer" className="!h-12 !w-[186px]" />
            </Link>

            <p className="text-[14.5px] leading-[1.7] text-white/75 max-w-xs">
              Complete digital growth solutions helping SMEs, MSMEs, retailers,
              and local businesses build a credible online presence.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13.5px] text-white/70">
              {BRAND_INFO.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-white transition-colors"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold tracking-wide text-white/55 mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-[14px] text-white/80">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="link-underline hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Nine Core Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold tracking-wide text-white/55 mb-5">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors leading-snug block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-[13px] font-semibold tracking-wide text-white/55">
              Enquiries
            </h3>
            <div className="space-y-4 text-[14px] text-white/85">
              <div>
                <a
                  href={`mailto:${BRAND_INFO.contact.email}`}
                  className="block hover:text-white transition-colors break-all"
                >
                  {BRAND_INFO.contact.email}
                </a>
                <span className="text-[12px] text-white/50">
                  Placeholder business email
                </span>
              </div>
              <div>
                <a
                  href={`tel:${BRAND_INFO.contact.phone.replace(/\s+/g, '')}`}
                  className="block hover:text-white transition-colors tabular-nums"
                >
                  {BRAND_INFO.contact.phone}
                </a>
                <span className="text-[12px] text-white/50">
                  Placeholder business phone
                </span>
              </div>
              <p className="text-white/70 text-[13.5px]">
                {BRAND_INFO.contact.officeHours}
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-sm bg-[#F28C00] px-5 py-2.5 text-[13.5px] font-semibold text-[#0B264C] transition-colors hover:bg-[#D87C00]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-16 pt-6 border-t border-white/15 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[13px] text-white/55">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <p>© {year} {BRAND_INFO.name}. All rights reserved.</p>
            <span className="hidden sm:inline opacity-40">·</span>
            <p>{BRAND_INFO.tagline}</p>
          </div>
          <LanguageSelector compact />
        </div>
      </div>
    </footer>
  );
}
