import { ServiceItem, ServiceSlug } from '../types';

export interface ServiceGroup {
  id: 'visibility' | 'presence' | 'support';
  code: string;
  label: string;
  title: string;
  description: string;
  slugs: ServiceSlug[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'visibility',
    code: '01',
    label: 'Business Visibility',
    title: 'Get discovered accurately when local customers search',
    description:
      'Strong search fundamentals ensure nearby buyers find the right location, hours, contact details, and customer feedback before making a decision.',
    slugs: [
      'google-business-profile-verification',
      'local-seo-optimization',
      'online-review-reputation-management',
    ],
  },
  {
    id: 'presence',
    code: '02',
    label: 'Digital Presence & Content',
    title: 'Present your business with clarity and credible visuals',
    description:
      'From mobile-friendly websites and on-site photography to seasonal creatives and email updates, keep every customer touchpoint consistent.',
    slugs: [
      'dynamic-business-website',
      'professional-business-photography-videography',
      'monthly-promotional-content',
      'email-newsletter-marketing',
    ],
  },
  {
    id: 'support',
    code: '03',
    label: 'Customer Communication & Support',
    title: 'Handle enquiries professionally with dedicated coordination',
    description:
      'Turn interest into reliable conversations with structured business call routing and a single point of contact managing your ongoing services.',
    slugs: [
      'business-phone-ivr-solutions',
      'dedicated-account-manager',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-01',
    order: '01',
    slug: 'google-business-profile-verification',
    name: 'Google Business Profile Verification',
    shortName: 'Google Business Profile',
    icon: 'map-pin',
    category: 'Visibility',
    shortDescription:
      'Structured setup, verification assistance, and profile optimization to strengthen how your business appears on Google Search and Maps.',
    fullDescription:
      'Your Google Business Profile is often the first impression local customers see when they search for your services. We assist with profile setup, guide you through Google’s verification requirements, and organize your business information accurately so customers can find and contact you easily.',
    benefits: [
      'Google Business Profile setup and verification assistance.',
      'Business information optimization.',
      'Improved visibility on Google Search and Maps.',
    ],
    deliverables: [
      'Profile setup and category alignment',
      'Verification workflow guidance and checklist',
      'Business hours, contact details, and description optimization',
      'Service area and attribute structuring',
    ],
    idealFor: [
      'Retail shops and showrooms',
      'Clinics, salons, and local service providers',
      'Newly opened businesses establishing local presence',
    ],
    note: 'Verification is completed and approved solely by Google according to its policies. Bazaargrow provides setup and verification assistance and does not guarantee verification approval or specific search rankings.',
  },
  {
    id: 'srv-02',
    order: '02',
    slug: 'professional-business-photography-videography',
    name: 'Professional Business Photography & Videography',
    shortName: 'Photography & Videography',
    icon: 'camera',
    category: 'Brand & Web',
    shortDescription:
      'Authentic business photoshoots and promotional videos showcasing your products, services, storefront, and working environment.',
    fullDescription:
      'Clear, genuine visuals help customers trust your business before they walk through the door or pick up the phone. We coordinate business photography and short promotional videos tailored for your website, Google Business Profile, and marketing campaigns.',
    benefits: [
      'Professional business photoshoots.',
      'Promotional business videos.',
      'Visual content showcasing products, services and business infrastructure.',
    ],
    deliverables: [
      'Planned storefront, interior, and workspace photography',
      'Product and service highlight imagery',
      'Short-form promotional video edits for digital channels',
      'Web-ready and profile-ready image sizing',
    ],
    idealFor: [
      'Showrooms, restaurants, and hospitality venues',
      'Manufacturers, workshops, and office-based firms',
      'Retail brands introducing seasonal catalogues',
    ],
  },
  {
    id: 'srv-03',
    order: '03',
    slug: 'dynamic-business-website',
    name: 'Dynamic Business Website',
    shortName: 'Dynamic Business Website',
    icon: 'globe',
    category: 'Brand & Web',
    shortDescription:
      'Mobile-friendly, structured websites built to present your business clearly, build credibility, and capture customer enquiries.',
    fullDescription:
      'A well-structured website gives your business a dependable home online that works across phones, tablets, and desktops. We design and build dynamic websites centered on clear service presentation, fast browsing, and straightforward enquiry paths.',
    benefits: [
      'Professional and mobile-friendly website development.',
      'Business information and service integration.',
      'Websites designed to build credibility and generate enquiries.',
    ],
    deliverables: [
      'Responsive design tailored to your brand identity',
      'Structured pages for services, about, and contact',
      'Integrated enquiry forms and click-to-call / WhatsApp links',
      'Foundation setup ready for future updates and expansion',
    ],
    idealFor: [
      'SMEs and MSMEs establishing an official online presence',
      'Consultants, agencies, and service businesses',
      'Retailers needing a professional digital storefront',
    ],
  },
  {
    id: 'srv-04',
    order: '04',
    slug: 'local-seo-optimization',
    name: 'Local SEO Optimization',
    shortName: 'Local SEO Optimization',
    icon: 'search',
    category: 'Visibility',
    shortDescription:
      'Focused local keyword research, Maps listing refinement, and competitor review to support better visibility in nearby searches.',
    fullDescription:
      'When customers look for a business near them, clear local signals matter. Our local SEO work focuses on organizing your local keywords, improving consistency across your business listings, and reviewing nearby market competition to support steady organic discovery.',
    benefits: [
      'Local keyword optimization.',
      'Google Maps visibility improvement.',
      'Business ranking optimization for relevant local searches.',
      'Competitor analysis and local market visibility.',
    ],
    deliverables: [
      'Local keyword mapping for core products and services',
      'On-page local metadata and content alignment',
      'Google Business Profile local optimization support',
      'Local competitor and visibility benchmark review',
    ],
    idealFor: [
      'Multi-service local businesses targeting specific cities or neighborhoods',
      'Showrooms and clinics competing for regional searches',
      'Growing SMEs expanding into nearby areas',
    ],
    note: 'Search rankings depend on search engine algorithms, competition, location, and customer activity. We follow structured optimization practices and do not guarantee specific ranking positions.',
  },
  {
    id: 'srv-05',
    order: '05',
    slug: 'online-review-reputation-management',
    name: 'Online Review & Reputation Management',
    shortName: 'Review & Reputation',
    icon: 'message-square',
    category: 'Engagement',
    shortDescription:
      'Practical processes for monitoring customer feedback, responding professionally, and building a trustworthy online reputation.',
    fullDescription:
      'Prospective customers frequently read reviews before deciding whom to contact. We help you stay on top of incoming feedback, craft thoughtful replies, and encourage genuine customer reviews through ethical, straightforward workflows.',
    benefits: [
      'Customer review management.',
      'Building a positive online reputation.',
      'Monitoring and managing customer feedback.',
    ],
    deliverables: [
      'Review monitoring and periodic summary updates',
      'Professional response guidance for positive and critical feedback',
      'Ethical review-request templates for genuine customers',
      'Reputation hygiene recommendations',
    ],
    idealFor: [
      'Customer-facing retail stores and showrooms',
      'Healthcare, wellness, and hospitality businesses',
      'Service providers relying on word-of-mouth trust',
    ],
  },
  {
    id: 'srv-06',
    order: '06',
    slug: 'business-phone-ivr-solutions',
    name: 'Business Phone & IVR Solutions',
    shortName: 'Business Phone & IVR',
    icon: 'phone-call',
    category: 'Support',
    shortDescription:
      'Dedicated business phone lines and structured IVR menus so every caller receives a clear, professional experience.',
    fullDescription:
      'First-call impressions shape customer confidence. We help businesses set up dedicated phone lines and Interactive Voice Response (IVR) greeting menus that guide callers to the right person or department without confusion.',
    benefits: [
      'Dedicated business phone solutions.',
      'Interactive Voice Response (IVR).',
      'Professional call-handling experience for customers.',
    ],
    deliverables: [
      'Dedicated business number setup coordination',
      'Structured IVR welcome message and call menu planning',
      'Call-routing configuration to team members or departments',
      'Basic guidance on after-hours call messages',
    ],
    idealFor: [
      'Businesses separating personal and business phone lines',
      'Teams handling sales, support, and booking calls',
      'Growing SMEs aiming for consistent customer call handling',
    ],
  },
  {
    id: 'srv-07',
    order: '07',
    slug: 'monthly-promotional-content',
    name: 'Monthly Promotional Content',
    shortName: 'Promotional Content',
    icon: 'palette',
    category: 'Engagement',
    shortDescription:
      'Consistent monthly creatives for business offers, announcements, festivals, and special occasions tailored to your brand.',
    fullDescription:
      'Staying visible requires regular communication. Our monthly promotional content service supplies branded graphics and messaging for seasonal offers, important business updates, and festival greetings so you never miss a timely moment to connect.',
    benefits: [
      'Monthly business promotional creatives.',
      'Festival and occasion-based marketing content.',
      'Offers, announcements and promotional campaigns.',
    ],
    deliverables: [
      'Planned monthly content calendar aligned to key dates',
      'Custom-branded promotional graphics and offer banners',
      'Festival and seasonal greeting creatives',
      'Announcement visuals ready for social and messaging channels',
    ],
    idealFor: [
      'Retail shops running regular offers and festival sales',
      'Local brands maintaining an active digital presence',
      'Service providers promoting seasonal packages',
    ],
  },
  {
    id: 'srv-08',
    order: '08',
    slug: 'email-newsletter-marketing',
    name: 'Email Newsletter & Marketing',
    shortName: 'Email Marketing',
    icon: 'mail',
    category: 'Engagement',
    shortDescription:
      'Clean, readable email newsletters and campaign messages designed to keep existing customers informed and engaged.',
    fullDescription:
      'Direct email communication helps you stay connected with customers who already know your business. We prepare structured newsletters, product updates, and promotional announcements that encourage repeat engagement without overwhelming your audience.',
    benefits: [
      'Professional email newsletters.',
      'Business updates and promotional campaigns.',
      'Customer engagement and retention.',
    ],
    deliverables: [
      'Branded email newsletter layout creation',
      'Campaign copy structured for clarity and readability',
      'Update, launch, and seasonal announcement templates',
      'Audience hygiene and send-schedule planning',
    ],
    idealFor: [
      'B2B suppliers and distributors communicating with clients',
      'Service providers sharing updates and periodic offers',
      'Retail businesses maintaining repeat customer relationships',
    ],
  },
  {
    id: 'srv-09',
    order: '09',
    slug: 'dedicated-account-manager',
    name: 'Dedicated Account Manager',
    shortName: 'Account Manager',
    icon: 'user-check',
    category: 'Support',
    shortDescription:
      'A single, reliable point of contact to coordinate your services, share regular progress updates, and support ongoing needs.',
    fullDescription:
      'Managing multiple vendors slows growing businesses down. With a dedicated account manager, you have one clear contact at Bazaargrow who understands your goals, coordinates deliverables across services, and keeps you informed at every step.',
    benefits: [
      'Dedicated point of contact for every business.',
      'Regular performance updates.',
      'Service coordination and ongoing support.',
    ],
    deliverables: [
      'Assigned single point of contact for communication',
      'Scheduled progress reviews and service summaries',
      'Cross-service coordination from onboarding through execution',
      'Responsive support for updates and change requests',
    ],
    idealFor: [
      'Busy business owners who prefer one unified contact',
      'Multi-service package clients seeking organized execution',
      'SMEs planning structured, long-term digital growth',
    ],
  },
];

export const getServiceBySlug = (slug: string): ServiceItem | undefined =>
  SERVICES.find((service) => service.slug === slug);

export const getServicesBySlugs = (slugs: ServiceSlug[]): ServiceItem[] =>
  slugs
    .map((slug) => SERVICES.find((service) => service.slug === slug))
    .filter((item): item is ServiceItem => Boolean(item));
