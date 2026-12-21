export const BRAND_INFO = {
  name: 'Bazaargrow.com',
  shortName: 'Bazaargrow',
  tagline: 'Grow Your Business Online.',
  category: 'Complete Digital Growth Solutions',
  logoPath: '/assets/aistudio/image_9b747c6f.png',
  mission:
    'To provide SMEs, MSMEs, retailers and local businesses with practical, affordable and result-oriented digital marketing solutions that strengthen their online presence.',
  vision:
    'To be a trusted long-term digital growth partner for growing businesses seeking clear, dependable and well-coordinated online visibility.',
  approach:
    'We start by understanding each business, recommend only the services that fit its current stage, implement every element with care, and provide ongoing coordination through a dedicated point of contact.',
  contact: {
    email: 'contact@bazaargrow.com',
    emailPlaceholderNote: 'Business email placeholder — update before launch',
    phone: '+91 00000 00000',
    phonePlaceholderNote: 'Business phone placeholder — update before launch',
    whatsappNumber: '910000000000',
    whatsappPrefill:
      'Hello Bazaargrow, I would like to learn more about your digital growth services for my business.',
    officeHours: 'Monday to Saturday, 10:00 AM – 6:30 PM',
    locationPlaceholder: 'India · Serving local & growing businesses',
  },
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
  targetCustomers: [
    'Small and medium-sized enterprises',
    'MSMEs',
    'Local businesses',
    'Retail shops and showrooms',
    'Startups and entrepreneurs',
    'Service providers and professionals',
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Contact', to: '/contact' },
] as const;

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Our Work', to: '/portfolio' },
  { label: 'Pricing & Packages', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
] as const;
