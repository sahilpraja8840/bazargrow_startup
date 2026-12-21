export type ServiceSlug =
  | 'google-business-profile-verification'
  | 'professional-business-photography-videography'
  | 'dynamic-business-website'
  | 'local-seo-optimization'
  | 'online-review-reputation-management'
  | 'business-phone-ivr-solutions'
  | 'monthly-promotional-content'
  | 'email-newsletter-marketing'
  | 'dedicated-account-manager';

export type ServiceIconName =
  | 'map-pin'
  | 'camera'
  | 'globe'
  | 'search'
  | 'message-square'
  | 'phone-call'
  | 'palette'
  | 'mail'
  | 'user-check';

export interface ServiceItem {
  id: string;
  order: string;
  slug: ServiceSlug;
  name: string;
  shortName: string;
  icon: ServiceIconName;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  deliverables: string[];
  idealFor: string[];
  note?: string;
  category: 'Visibility' | 'Brand & Web' | 'Engagement' | 'Support';
}

export interface WhyChooseItem {
  id: string;
  order: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export type PortfolioCategory =
  | 'All'
  | 'Business Websites'
  | 'Google Business Profile'
  | 'Promotional Creatives'
  | 'Business Photography'
  | 'Local SEO';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  businessType: string;
  summary: string;
  highlights: string[];
  visualType: 'website' | 'gbp' | 'creative' | 'photography' | 'seo';
  isDemonstration: true;
  label: string;
}

export type PackageInclusionStatus = 'included' | 'optional' | 'custom' | 'excluded';

export interface PackagePlan {
  id: string;
  name: string;
  tagline: string;
  description: string;
  priceLabel: string;
  highlighted?: boolean;
  ctaLabel: string;
  bestFor: string;
  inclusions: Record<ServiceSlug, PackageInclusionStatus>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ContactEnquiryPayload {
  fullName: string;
  businessName: string;
  phoneNumber: string;
  email: string;
  businessLocation: string;
  requiredService: string;
  message: string;
  submittedAt: string;
}

export interface ContactEnquiryResponse {
  mode: 'demo';
  referenceId: string;
  message: string;
  payload: ContactEnquiryPayload;
}
