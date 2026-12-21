import { PortfolioCategory, PortfolioItem } from '../types';
import { MEDIA_ASSETS } from './media';

export interface PortfolioDisplayItem extends PortfolioItem {
  imagePath?: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Business Websites',
  'Google Business Profile',
  'Promotional Creatives',
  'Business Photography',
  'Local SEO',
];

/**
 * Demonstration concepts illustrating the format and structure of Bazaargrow deliverables.
 * Clearly flagged as sample demonstration work until real client case studies are published.
 */
export const PORTFOLIO_ITEMS: PortfolioDisplayItem[] = [
  {
    id: 'demo-01',
    title: 'Retail Showroom Website Concept',
    category: 'Business Websites',
    businessType: 'Home Furnishings Showroom',
    summary:
      'A responsive website concept structured for clear catalogue browsing, showroom location visibility, and straightforward enquiry capture.',
    highlights: [
      'Clean mobile-first catalogue navigation',
      'Direct phone and enquiry integration',
      'Structured business hours and directions',
    ],
    visualType: 'website',
    imagePath: MEDIA_ASSETS.portfolioRetailWeb,
    isDemonstration: true,
    label: 'Sample Demonstration',
  },
  {
    id: 'demo-02',
    title: 'Bakery & Café Photography Direction',
    category: 'Business Photography',
    businessType: 'Artisan Bakery & Café',
    summary:
      'An editorial shot-list and visual direction sample demonstrating natural-light storefront, counter ambiance, and product imagery.',
    highlights: [
      'Balanced natural-light interior framing',
      'Consistent product showcase angles',
      'Formatted for web and Maps listings',
    ],
    visualType: 'photography',
    imagePath: MEDIA_ASSETS.portfolioBakeryPhoto,
    isDemonstration: true,
    label: 'Sample Demonstration',
  },
  {
    id: 'demo-03',
    title: 'Boutique Storefront Local Presence',
    category: 'Google Business Profile',
    businessType: 'Independent Retail Showroom',
    summary:
      'A demonstration profile blueprint aligning categories, storefront photography, opening hours, and direct customer call actions.',
    highlights: [
      'Clear primary and secondary categories',
      'Updated services, hours, and contact actions',
      'Organized Q&A and customer photo structure',
    ],
    visualType: 'gbp',
    imagePath: MEDIA_ASSETS.visibilityRetail,
    isDemonstration: true,
    label: 'Sample Demonstration',
  },
  {
    id: 'demo-04',
    title: 'Seasonal Festival Campaign Series',
    category: 'Promotional Creatives',
    businessType: 'Local Apparel Retailer',
    summary:
      'Sample monthly creative direction maintaining consistent brand typography, restrained offer hierarchy, and timely festival greetings.',
    highlights: [
      'Coordinated color and typography system',
      'Offer announcement and countdown formats',
      'Sized for messaging and social channels',
    ],
    visualType: 'creative',
    isDemonstration: true,
    label: 'Sample Demonstration',
  },
  {
    id: 'demo-05',
    title: 'Regional Service Search Blueprint',
    category: 'Local SEO',
    businessType: 'Commercial Electrical Services',
    summary:
      'An illustrative local search optimization roadmap mapping service keywords, city landing content, and listing consistency checks.',
    highlights: [
      'Service + city keyword grouping',
      'Listing accuracy and citation checklist',
      'Competitor visibility review format',
    ],
    visualType: 'seo',
    isDemonstration: true,
    label: 'Sample Demonstration',
  },
  {
    id: 'demo-06',
    title: 'Studio Product Shoot Production',
    category: 'Business Websites',
    businessType: 'Home & Lifestyle Brand',
    summary:
      'A coordinated production example combining in-studio photography with clean product page layouts for retail brands.',
    highlights: [
      'Structured product specification directory',
      'Request-a-quote workflow for bulk enquiries',
      'Accessible contact details across devices',
    ],
    visualType: 'website',
    imagePath: MEDIA_ASSETS.mediaShoot,
    isDemonstration: true,
    label: 'Sample Demonstration',
  },
];
