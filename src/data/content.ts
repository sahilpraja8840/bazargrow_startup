import { FaqItem, ProcessStep, WhyChooseItem } from '../types';

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'why-01',
    order: '01',
    title: 'One coordinated growth partner',
    description:
      'Bring Google Business Profile assistance, website development, photography, local SEO, IVR, and marketing under one roof without managing separate vendors.',
  },
  {
    id: 'why-02',
    order: '02',
    title: 'Built for growing business budgets',
    description:
      'Recommendations stay practical and proportionate to SMEs, MSMEs, retailers, and local businesses — focusing on work that supports enquiries.',
  },
  {
    id: 'why-03',
    order: '03',
    title: 'Clear, honest communication',
    description:
      'No unrealistic promises about instant rankings or automated approvals. You get structured fundamentals and straightforward progress updates.',
  },
  {
    id: 'why-04',
    order: '04',
    title: 'Dedicated account oversight',
    description:
      'Every client works with a single point of contact who understands business priorities and keeps ongoing tasks moving smoothly.',
  },
  {
    id: 'why-05',
    order: '05',
    title: 'Designed for long-term credibility',
    description:
      'We focus on durable digital foundations — accurate listings, trustworthy presentation, genuine customer feedback, and consistent outreach.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-01',
    step: '01',
    title: 'Understand Your Business',
    summary: 'Listen first before recommending anything.',
    detail:
      'We review your offerings, target customers, local presence, and business priorities to see where focused digital work will help most.',
  },
  {
    id: 'step-02',
    step: '02',
    title: 'Plan Your Digital Strategy',
    summary: 'Map the right mix of services and scope.',
    detail:
      'Together we select individual services or a tailored package across visibility, digital presence, and customer communication.',
  },
  {
    id: 'step-03',
    step: '03',
    title: 'Implement the Solutions',
    summary: 'Execute every deliverable with care.',
    detail:
      'From profile setup and photography to website launch and call-handling setup, work is coordinated through one clear timeline.',
  },
  {
    id: 'step-04',
    step: '04',
    title: 'Support and Grow',
    summary: 'Stay consistent as your business evolves.',
    detail:
      'Your dedicated account manager coordinates ongoing content, reviews updates, and keeps your online presence current over time.',
  },
];

export const ABOUT_SECTIONS = {
  heading: 'A practical digital partner for growing businesses.',
  intro:
    'Bazaargrow.com exists to give SMEs, MSMEs, retailers, and local businesses the clarity and execution typically expected from a dedicated agency — without unnecessary complexity.',
  whoWeAre:
    'We organize essential digital growth services under one roof: local search visibility, professional websites, authentic photography and videography, reputation workflows, business phone systems, and ongoing promotional communication.',
  mission:
    'To empower SMEs, MSMEs, retailers and local businesses with affordable, effective and result-oriented digital marketing solutions.',
  vision:
    'To become a dependable long-term digital partner for everyday businesses seeking a stronger, more credible online presence.',
  approach:
    'We begin with your real business priorities, recommend only what fits your stage, avoid inflated promises about search algorithms, and coordinate ongoing execution through a single dedicated contact.',
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    category: 'Services',
    question: 'What services does Bazaargrow provide?',
    answer:
      'Bazaargrow provides nine core digital growth services organized into three areas: Business Visibility (Google Business Profile Verification, Local SEO Optimization, Online Review & Reputation Management), Digital Presence & Content (Dynamic Business Website, Professional Business Photography & Videography, Monthly Promotional Content, Email Newsletter & Marketing), and Customer Communication & Support (Business Phone & IVR Solutions, Dedicated Account Manager).',
  },
  {
    id: 'faq-02',
    category: 'Value',
    question: 'How can Bazaargrow help my local business?',
    answer:
      'We help local businesses organize how customers discover, evaluate, and contact them online. By aligning your Google Business Profile, mobile-friendly website, genuine visuals, local keywords, customer feedback management, and call handling, your business presents a consistent and trustworthy image to nearby customers.',
  },
  {
    id: 'faq-03',
    category: 'Google Profile',
    question: 'How does Google Business Profile optimization work?',
    answer:
      'We assist with setting up or auditing your profile, selecting appropriate business categories, refining your business description, hours, service areas, and contact details, and guiding you through Google’s verification steps. Final verification and search rankings are controlled solely by Google and cannot be guaranteed.',
  },
  {
    id: 'faq-04',
    category: 'Websites',
    question: 'Do you develop business websites?',
    answer:
      'Yes. We build dynamic, mobile-friendly business websites tailored to showcase your company information, products, and services clearly, with straightforward paths for customers to call or submit enquiries.',
  },
  {
    id: 'faq-05',
    category: 'Marketing',
    question: 'Do you provide monthly marketing services?',
    answer:
      'Yes. Through Monthly Promotional Content and Email Newsletter & Marketing, we support regular business updates, offers, announcements, festival creatives, and customer retention campaigns.',
  },
  {
    id: 'faq-06',
    category: 'Packages',
    question: 'Can I choose individual services?',
    answer:
      'Yes. You may select individual services based on immediate priorities or combine them into Business Starter, Business Growth, Complete Digital Growth, or Custom Business Packages.',
  },
  {
    id: 'faq-07',
    category: 'Pricing',
    question: 'How can I get a custom quotation?',
    answer:
      'Use the Contact / Get a Quote form to share your business details, location, and required services. In this frontend preview, the form demonstrates full validation and confirmation locally until the backend API is connected.',
  },
  {
    id: 'faq-08',
    category: 'Support',
    question: 'Will I get a dedicated account manager?',
    answer:
      'Yes. Our Dedicated Account Manager service provides a single point of contact to coordinate your selected services, share regular progress updates, and handle ongoing communication.',
  },
];
