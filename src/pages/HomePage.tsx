import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Compass,
  Layers,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { MEDIA_ASSETS } from '../data/media';
import { SERVICE_GROUPS, getServicesBySlugs } from '../data/services';
import { ABOUT_SECTIONS, FAQ_ITEMS, PROCESS_STEPS, WHY_CHOOSE_ITEMS } from '../data/content';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { PACKAGES } from '../data/packages';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { MobileLeadBar } from '../components/MobileLeadBar';
import { GrowthGoalsStrip } from '../components/GrowthGoalsStrip';
import { SolutionFinder } from '../components/SolutionFinder';
import { LanguageSelector } from '../components/LanguageSelector';
import { BrandLogo } from '../components/BrandLogo';

const WHY_ICONS = [Layers, Wallet, ShieldCheck, UserCheck, Compass];

export function HomePage() {
  const { t } = useLanguage();
  const visibilityGroup = SERVICE_GROUPS[0];
  const presenceGroup = SERVICE_GROUPS[1];
  const supportGroup = SERVICE_GROUPS[2];

  const visibilityServices = getServicesBySlugs(visibilityGroup.slugs);
  const presenceServices = getServicesBySlugs(presenceGroup.slugs);
  const supportServices = getServicesBySlugs(supportGroup.slugs);

  const featuredPortfolio = PORTFOLIO_ITEMS.slice(0, 2);
  const archivePortfolio = PORTFOLIO_ITEMS.slice(2, 5);

  const whatsappUrl = `https://wa.me/${BRAND_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    BRAND_INFO.contact.whatsappPrefill
  )}`;

  return (
    <div>
      {/* 1. Editorial Hero with Shop Owner Enquiry Visual & +91 Quick-Start Bar */}
      <section className="bg-white border-b border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy + Quick-Start Mobile Capture */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[2px] w-8 bg-[#F28C00]" aria-hidden="true" />
                <span className="text-[13px] font-medium text-[#687385]">
                  {t.hero.kicker}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.15rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-[#10366B]">
                {t.hero.title}
              </h1>

              <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.7] text-[#687385] max-w-[50ch]">
                {t.hero.subtitle}
              </p>

              {/* +91 Mobile Quick-Start Capture (inspired by user reference) */}
              <MobileLeadBar className="mt-7 max-w-[460px]" />

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  to="/services"
                  className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10366B]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="link-underline inline-flex items-center gap-1.5 text-[14px] font-medium text-[#687385] hover:text-[#10366B]"
                >
                  <span>{t.hero.secondaryCta}</span>
                </Link>
              </div>
            </motion.div>

            {/* Right User-Provided Indian Local Business Owner Visual */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden bg-white border border-[#E4E7EC]">
                {/* Trim the thin gray strip along the very top edge cleanly */}
                <img
                  src={MEDIA_ASSETS.userHeroRetailOwner}
                  alt="Smiling Indian retail shop owner receiving a new customer enquiry in his store"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block -mt-[5.5%]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[12.5px] text-[#687385]">
                <span>{t.hero.captionLeft}</span>
                <span className="hidden sm:inline text-[#10366B] font-medium">
                  {t.hero.captionRight}
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Quiet Audience Bar */}
        <div className="bg-[#F7F8FA] border-t border-[#E4E7EC]">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-4 flex flex-col md:flex-row md:items-center gap-1.5 md:gap-8">
            <span className="text-[12.5px] font-semibold text-[#10366B] whitespace-nowrap shrink-0">
              {t.serving}
            </span>
            <p className="text-[13.5px] text-[#687385]">
              {BRAND_INFO.targetCustomers.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* Honest Bazaargrow Growth Banner (brand-native replacement of Justdial banner reference) */}
      <section className="bg-white border-b border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <BrandLogo variant="default" className="!h-10 !w-[152px] shrink-0" />
            <span aria-hidden="true" className="hidden sm:block h-11 w-px bg-[#E4E7EC] shrink-0" />
            <div>
              <p className="font-display text-[17px] sm:text-[18px] font-semibold text-[#10366B] leading-snug">
                {t.banner.headline}
              </p>
              <p className="mt-1 text-[13.5px] text-[#687385] max-w-xl">
                {t.banner.subline}
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#10366B] px-5 py-3 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0B264C]"
          >
            <span>{t.banner.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 3-Step Business Goals Strip (brand-native adaptation of goals reference) */}
      <GrowthGoalsStrip />

      {/* 2. Editorial Services — Group A: Business Visibility (White Band) */}
      <section id="services" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 mb-14 border-b border-[#E4E7EC]">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
                {t.servicesEyebrow}
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.55rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-[#10366B]">
                {t.servicesTitle}
              </h2>
            </div>
            <Link
              to="/services"
              className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10366B] whitespace-nowrap shrink-0"
            >
              <span>{t.servicesLink}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Image + Category Framing */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#10366B] mb-2 tabular-nums">
                A. {visibilityGroup.label}
              </p>
              <h3 className="font-display text-[24px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.2] text-[#10366B]">
                {visibilityGroup.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#687385] mb-8">
                {visibilityGroup.description}
              </p>
              <EditorialImage
                src={MEDIA_ASSETS.visibilityRetail}
                alt="Clean architectural storefront of a modern local retail showroom in morning daylight"
                aspectClass="aspect-[4/3]"
              />
            </div>

            {/* Right Clean Hairline Editorial Index */}
            <div className="lg:col-span-7 divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC] lg:mt-1">
              {visibilityServices.map((service) => (
                <article
                  key={service.id}
                  className="group py-8 first:pt-7 last:pb-7"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                    <span className="text-[13px] font-semibold text-[#C96F00] tabular-nums shrink-0 w-8">
                      {service.order}
                    </span>
                    <div className="flex-1">
                      <h4 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-[#10366B]">
                        <Link
                          to={`/services/${service.slug}`}
                          className="hover:text-[#0B264C] transition-colors"
                        >
                          {service.name}
                        </Link>
                      </h4>
                      <p className="mt-2.5 text-[15px] leading-[1.68] text-[#687385] max-w-xl">
                        {service.shortDescription}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-[14px] text-[#172B4D]">
                        {service.benefits.slice(0, 3).map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-[3px] w-[10px] bg-[#F28C00] shrink-0"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5">
                        <Link
                          to={`/services/${service.slug}`}
                          className="link-underline inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#10366B]"
                        >
                          <span>Explore service</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Editorial Services — Group B: Digital Presence & Content (Off-white Band, Reversed) */}
      <section className="bg-[#F7F8FA] py-20 sm:py-28 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-[13px] font-semibold text-[#10366B] mb-2">
              B. {presenceGroup.label}
            </p>
            <h3 className="font-display text-[clamp(1.65rem,2.8vw,2.25rem)] font-semibold tracking-[-0.02em] leading-[1.18] text-[#10366B]">
              {presenceGroup.title}
            </h3>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#687385]">
              {presenceGroup.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Dominant Photographic Feature */}
            <div className="lg:col-span-6 space-y-8">
              <EditorialImage
                src={MEDIA_ASSETS.mediaShoot}
                alt="Photographer framing ceramic showroom products during a sunlit commercial shoot"
                aspectClass="aspect-[4/3]"
              />
              {presenceServices[0] && (
                <article className="pt-6 border-t border-[#D8DDE6]">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-[13px] font-semibold text-[#C96F00] tabular-nums">
                      {presenceServices[0].order}
                    </span>
                    <h4 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-[#10366B]">
                      {presenceServices[0].name}
                    </h4>
                  </div>
                  <p className="pl-8 text-[15px] leading-[1.68] text-[#687385]">
                    {presenceServices[0].shortDescription}
                  </p>
                  <div className="pl-8 mt-4">
                    <Link
                      to={`/services/${presenceServices[0].slug}`}
                      className="link-underline inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#10366B]"
                    >
                      <span>Explore service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              )}
            </div>

            {/* Right Asymmetric Editorial Stack for Remaining 3 Services */}
            <div className="lg:col-span-6 divide-y divide-[#D8DDE6] border-t border-b border-[#D8DDE6]">
              {presenceServices.slice(1).map((service) => (
                <article key={service.id} className="group py-8">
                  <div className="flex items-baseline gap-4">
                    <span className="text-[13px] font-semibold text-[#C96F00] tabular-nums shrink-0">
                      {service.order}
                    </span>
                    <div className="flex-1">
                      <h4 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#10366B]">
                        <Link to={`/services/${service.slug}`}>
                          {service.name}
                        </Link>
                      </h4>
                      <p className="mt-2.5 text-[15px] leading-[1.68] text-[#687385]">
                        {service.shortDescription}
                      </p>
                      <p className="mt-3 text-[13.5px] text-[#172B4D]">
                        {service.benefits.join(' · ')}
                      </p>
                      <div className="mt-4">
                        <Link
                          to={`/services/${service.slug}`}
                          className="link-underline inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#10366B]"
                        >
                          <span>Explore service</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Editorial Services — Group C: Customer Communication & Support (Deep Navy Architectural Band) */}
      <section className="bg-[#10366B] text-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#F28C00] mb-2">
                C. {supportGroup.label}
              </p>
              <h3 className="font-display text-[clamp(1.65rem,2.7vw,2.2rem)] font-semibold tracking-[-0.02em] leading-[1.18] text-white">
                {supportGroup.title}
              </h3>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-[15.5px] leading-[1.7] text-white/75">
                {supportGroup.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/15">
            {supportServices.map((service, idx) => (
              <article
                key={service.id}
                className={`group pt-10 ${
                  idx === 0 ? 'pb-10 md:pb-0 md:pr-12' : 'md:pl-12'
                }`}
              >
                <span className="text-[13px] font-semibold text-[#F28C00] tabular-nums">
                  {service.order}
                </span>
                <h4 className="mt-3 font-display text-[22px] font-semibold text-white leading-snug">
                  {service.name}
                </h4>
                <p className="mt-3 text-[15px] leading-[1.7] text-white/75 max-w-md">
                  {service.shortDescription}
                </p>
                <ul className="mt-5 space-y-2 text-[14px] text-white/90">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-[3px] w-[10px] bg-[#F28C00] shrink-0"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Link
                    to={`/services/${service.slug}`}
                    className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-white hover:text-[#F28C00] transition-colors"
                  >
                    <span>Explore service</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Solution Finder (inspired by user directory filter reference) */}
      <SolutionFinder />

      {/* 5. About Us Editorial Two-Column */}
      <section className="bg-[#F7F8FA] py-20 sm:py-28 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <EditorialImage
                src={MEDIA_ASSETS.aboutStudio}
                alt="Bright minimalist consulting studio meeting room with natural oak table and deep navy chairs"
                aspectClass="aspect-[4/3]"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
                About Bazaargrow
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-[#10366B]">
                {ABOUT_SECTIONS.heading}
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.72] text-[#687385]">
                {ABOUT_SECTIONS.intro}
              </p>

              <div className="mt-8 space-y-6 pt-7 border-t border-[#E4E7EC]">
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-[#10366B] mb-1.5">
                    Our Mission
                  </h3>
                  <p className="text-[14.5px] leading-[1.68] text-[#687385]">
                    {ABOUT_SECTIONS.mission}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-[#10366B] mb-1.5">
                    Our Approach
                  </h3>
                  <p className="text-[14.5px] leading-[1.68] text-[#687385]">
                    {ABOUT_SECTIONS.approach}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10366B]"
                >
                  <span>Read more about us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us — Restrained Editorial Ledger */}
      <section className="bg-white py-20 sm:py-26 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
                Why Choose Us
              </p>
              <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.2rem)] font-semibold tracking-[-0.02em] leading-[1.18] text-[#10366B]">
                Built for clarity, dependability, and practical business outcomes.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCE0E6] border-t border-b border-[#DCE0E6]">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                return (
                  <div
                    key={item.id}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-center gap-3">
                      <Icon
                        className="w-4 h-4 text-[#10366B] shrink-0"
                        strokeWidth={1.75}
                      />
                      <h3 className="font-display text-[17px] font-semibold text-[#10366B]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-[14.5px] leading-[1.68] text-[#687385] pl-7 sm:pl-0">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. How It Works — Refined Horizontal Four Steps */}
      <section
        id="how-it-works"
        className="bg-white py-20 sm:py-28 border-t border-[#E4E7EC] scroll-mt-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
              How It Works
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-[#10366B]">
              Four clear steps from first conversation to ongoing support.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.id}
                className="pt-6 border-t-2 border-[#10366B]/15 flex flex-col"
              >
                <span className="font-display text-[36px] font-medium tracking-[-0.03em] leading-none text-[#F28C00] tabular-nums mb-5">
                  {step.step}
                </span>
                <h3 className="font-display text-[18px] font-semibold text-[#10366B] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#687385]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Portfolio — Creative Agency Showcase */}
      <section className="bg-[#F7F8FA] py-20 sm:py-28 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
                Portfolio & Sample Work
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-[#10366B]">
                Selected demonstration concepts.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#687385]">
                Illustrative layouts prepared to demonstrate our design and
                execution standards. Clearly marked as sample concepts rather
                than published client case studies.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10366B] whitespace-nowrap shrink-0"
            >
              <span>View all sample work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 2 Large Featured Photographic Plates */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
            {featuredPortfolio.map((item) => (
              <article key={item.id} className="group">
                <Link to="/portfolio" className="block">
                  <EditorialImage
                    src={item.imagePath || MEDIA_ASSETS.portfolioRetailWeb}
                    alt={item.title}
                    aspectClass="aspect-[16/10]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-[#DCE0E6] pb-5">
                    <div>
                      <p className="text-[12.5px] text-[#687385] mb-1">
                        <span>{item.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#C96F00] font-medium">
                          {item.label}
                        </span>
                      </p>
                      <h3 className="font-display text-[21px] font-semibold text-[#10366B]">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#10366B] shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Clean Agency Archive Rows */}
          <div className="divide-y divide-[#DCE0E6] border-t border-b border-[#DCE0E6]">
            {archivePortfolio.map((item, idx) => (
              <Link
                key={item.id}
                to="/portfolio"
                className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline hover:bg-white/70 transition-colors px-2 -mx-2"
              >
                <span className="md:col-span-1 text-[13px] font-medium text-[#687385] tabular-nums">
                  0{idx + 3}
                </span>
                <span className="md:col-span-5 font-display text-[17px] font-semibold text-[#10366B]">
                  {item.title}
                </span>
                <span className="md:col-span-3 text-[13.5px] text-[#687385]">
                  {item.category}
                </span>
                <span className="md:col-span-2 text-[12.5px] font-medium text-[#C96F00]">
                  {item.label}
                </span>
                <span className="hidden md:flex md:col-span-1 justify-end text-[#10366B]">
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Pricing Overview — Simple & Restrained */}
      <section className="bg-white py-20 sm:py-26 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
                Packages & Quotations
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-[#10366B]">
                Scoped around what your business actually needs.
              </h2>
            </div>
            <Link
              to="/pricing"
              className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10366B] whitespace-nowrap shrink-0"
            >
              <span>Compare package inclusions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#E4E7EC] divide-y md:divide-y-0 md:divide-x divide-[#E4E7EC]">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col py-8 md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <p className="text-[12.5px] font-medium text-[#C96F00] mb-2">
                  {pkg.highlighted ? 'Popular Starting Mix' : 'Tailored Scope'}
                </p>
                <h3 className="font-display text-[19px] font-semibold text-[#10366B] leading-snug">
                  {pkg.name}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#687385] flex-1">
                  {pkg.tagline}
                </p>
                <div className="mt-6 pt-5 border-t border-[#F0F2F5] space-y-4">
                  <div className="flex items-center gap-2 text-[14px] font-semibold text-[#10366B]">
                    <Check className="w-4 h-4 text-[#F28C00] shrink-0" />
                    <span>{pkg.priceLabel}</span>
                  </div>
                  <Link
                    to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    className={`link-underline inline-flex items-center gap-1.5 text-[13.5px] font-semibold ${
                      pkg.highlighted ? 'text-[#C96F00]' : 'text-[#10366B]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section id="faq" className="bg-[#F7F8FA] py-20 sm:py-26 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold tracking-[-0.02em] leading-[1.18] text-[#10366B]">
                Straightforward answers to common questions.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* 11. Welcoming Two-Column Contact Band */}
      <section className="bg-white py-20 sm:py-26 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
                Get in Touch
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.55rem)] font-semibold tracking-[-0.025em] leading-[1.14] text-[#10366B]">
                Ready to discuss what your business needs next?
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#687385] max-w-lg">
                Tell us about your business location, current online presence,
                and the services you are considering. We will follow up with a
                clear, no-obligation recommendation.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#F28C00] px-6 py-3.5 text-[14px] font-semibold text-[#0B264C] whitespace-nowrap transition-colors hover:bg-[#D87C00]"
                >
                  <span>Go to Enquiry Form</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#10366B] px-6 py-3.5 text-[14px] font-semibold text-[#10366B] whitespace-nowrap transition-colors hover:bg-[#10366B] hover:text-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 space-y-8">
              {/* Language Preference Card (English / Hindi) */}
              <LanguageSelector />

              <div className="divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC]">
                <div className="py-4">
                  <p className="text-[12.5px] font-medium text-[#687385] mb-1">
                    Email (placeholder)
                  </p>
                  <a
                    href={`mailto:${BRAND_INFO.contact.email}`}
                    className="font-display text-[17px] font-semibold text-[#10366B] hover:text-[#C96F00] transition-colors break-all"
                  >
                    {BRAND_INFO.contact.email}
                  </a>
                </div>
                <div className="py-4">
                  <p className="text-[12.5px] font-medium text-[#687385] mb-1">
                    Phone (placeholder)
                  </p>
                  <a
                    href={`tel:${BRAND_INFO.contact.phone.replace(/\s+/g, '')}`}
                    className="font-display text-[17px] font-semibold text-[#10366B] hover:text-[#C96F00] transition-colors tabular-nums"
                  >
                    {BRAND_INFO.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
