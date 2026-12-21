import { PackagePlan, PackageInclusionStatus } from '../types';

/**
 * Editable package configuration.
 * Update package names, taglines, priceLabel, or individual service inclusions
 * here to reflect real pricing when ready — or drive these directly from the
 * future FastAPI / PostgreSQL backend.
 */
export const PACKAGES: PackagePlan[] = [
  {
    id: 'pkg-starter',
    name: 'Business Starter Solutions',
    tagline: 'Establish a credible local online foundation',
    description:
      'Suited for new businesses, shops, and professionals taking their first structured step online with clear contact details and local discoverability.',
    priceLabel: 'Request a Quote',
    ctaLabel: 'Request a Quote',
    bestFor: 'New shops, clinics, and independent service providers',
    inclusions: {
      'google-business-profile-verification': 'included',
      'professional-business-photography-videography': 'optional',
      'dynamic-business-website': 'optional',
      'local-seo-optimization': 'optional',
      'online-review-reputation-management': 'included',
      'business-phone-ivr-solutions': 'excluded',
      'monthly-promotional-content': 'optional',
      'email-newsletter-marketing': 'excluded',
      'dedicated-account-manager': 'included',
    },
  },
  {
    id: 'pkg-growth',
    name: 'Business Growth Solutions',
    tagline: 'Build visibility, trust, and consistent outreach',
    description:
      'Designed for active SMEs and local businesses ready to pair a mobile-friendly website with local SEO, visual assets, and ongoing promotional content.',
    priceLabel: 'Request a Quote',
    highlighted: true,
    ctaLabel: 'Request a Quote',
    bestFor: 'Retail showrooms, growing SMEs, and local brands',
    inclusions: {
      'google-business-profile-verification': 'included',
      'professional-business-photography-videography': 'included',
      'dynamic-business-website': 'included',
      'local-seo-optimization': 'included',
      'online-review-reputation-management': 'included',
      'business-phone-ivr-solutions': 'optional',
      'monthly-promotional-content': 'included',
      'email-newsletter-marketing': 'optional',
      'dedicated-account-manager': 'included',
    },
  },
  {
    id: 'pkg-complete',
    name: 'Complete Digital Growth Solutions',
    tagline: 'All nine core services coordinated under one roof',
    description:
      'A unified growth engagement combining online visibility, professional website, authentic media, call handling, promotional content, email marketing, and dedicated account management.',
    priceLabel: 'Request a Quote',
    ctaLabel: 'Request a Quote',
    bestFor: 'Established MSMEs and multi-service enterprises',
    inclusions: {
      'google-business-profile-verification': 'included',
      'professional-business-photography-videography': 'included',
      'dynamic-business-website': 'included',
      'local-seo-optimization': 'included',
      'online-review-reputation-management': 'included',
      'business-phone-ivr-solutions': 'included',
      'monthly-promotional-content': 'included',
      'email-newsletter-marketing': 'included',
      'dedicated-account-manager': 'included',
    },
  },
  {
    id: 'pkg-custom',
    name: 'Custom Business Packages',
    tagline: 'Tailored around your exact priorities and budget',
    description:
      'Select only the individual services you need today and expand as your business grows. Every custom scope is reviewed and quoted clearly.',
    priceLabel: 'Request a Quote',
    ctaLabel: 'Request Custom Quote',
    bestFor: 'Businesses with specific or phased requirements',
    inclusions: {
      'google-business-profile-verification': 'custom',
      'professional-business-photography-videography': 'custom',
      'dynamic-business-website': 'custom',
      'local-seo-optimization': 'custom',
      'online-review-reputation-management': 'custom',
      'business-phone-ivr-solutions': 'custom',
      'monthly-promotional-content': 'custom',
      'email-newsletter-marketing': 'custom',
      'dedicated-account-manager': 'custom',
    },
  },
];

export const INCLUSION_LABELS: Record<PackageInclusionStatus, string> = {
  included: 'Included',
  optional: 'Add-on',
  custom: 'On Selection',
  excluded: 'Not Included',
};
