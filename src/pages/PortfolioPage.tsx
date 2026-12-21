import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolio';
import { PortfolioCategory } from '../types';
import { PageHeader } from '../components/PageHeader';
import { PortfolioVisual } from '../components/PortfolioVisual';
import { EnquiryCtaBanner } from '../components/EnquiryCtaBanner';

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');

  const items =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Portfolio"
        title="Demonstration concepts illustrating how we present businesses."
        description="A curated selection of sample layouts across websites, photography, local search presence, and promotional campaigns. Clearly marked as demonstration work."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          {/* Notice */}
          <div className="bg-[#F7F8FA] border-t border-b border-[#E4E7EC] px-5 py-4 mb-10 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#10366B] shrink-0 mt-1" />
            <p className="text-[13.5px] leading-[1.65] text-[#687385]">
              <strong className="font-semibold text-[#10366B]">
                Sample Demonstration Notice:
              </strong>{' '}
              The projects displayed below are sample concepts demonstrating
              visual direction and deliverable structure — not published client
              case studies.
            </p>
          </div>

          {/* Underline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter demonstration projects"
            className="flex overflow-x-auto gap-7 border-b border-[#E4E7EC] mb-14"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative py-3.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#10366B]'
                      : 'text-[#687385] hover:text-[#10366B]'
                  }`}
                >
                  {category}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F28C00]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Large 2-column Agency Plates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {items.map((item) => (
              <article key={item.id} className="group flex flex-col">
                <PortfolioVisual
                  type={item.visualType}
                  title={item.title}
                  imagePath={item.imagePath}
                  aspectClass="aspect-[16/10]"
                />
                <div className="pt-5 flex flex-col flex-1 border-b border-[#E4E7EC] pb-6">
                  <p className="text-[12.5px] text-[#687385] mb-2">
                    <span>{item.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-medium text-[#C96F00]">{item.label}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.businessType}</span>
                  </p>
                  <h2 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-[#10366B]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#687385] flex-1">
                    {item.summary}
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/contact?service=${encodeURIComponent(item.category)}`}
                      className="link-underline inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#10366B]"
                    >
                      <span>Discuss a similar project</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner
        title="Looking for a tailored approach for your business?"
        description="Share your industry, location, and goals to discuss a practical scope."
      />
    </div>
  );
}
