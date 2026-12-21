import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { MEDIA_ASSETS } from '../data/media';
import { ABOUT_SECTIONS, WHY_CHOOSE_ITEMS } from '../data/content';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { EnquiryCtaBanner } from '../components/EnquiryCtaBanner';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="About Us"
        title={ABOUT_SECTIONS.heading}
        description={ABOUT_SECTIONS.intro}
      />

      {/* Editorial Feature Image & Who We Are */}
      <section className="bg-white py-18 sm:py-26">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <EditorialImage
                src={MEDIA_ASSETS.aboutStudio}
                alt="Sunlit consulting studio meeting room representing Bazaargrow advisory"
                aspectClass="aspect-[4/3]"
                priority
              />
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#10366B] mb-2.5">
                  Who We Are
                </h2>
                <p className="text-[15.5px] leading-[1.72] text-[#687385]">
                  {ABOUT_SECTIONS.whoWeAre}
                </p>
              </div>
              <div className="pt-6 border-t border-[#E4E7EC]">
                <h2 className="font-display text-[22px] font-semibold text-[#10366B] mb-2.5">
                  Our Mission
                </h2>
                <p className="text-[15.5px] leading-[1.72] text-[#687385]">
                  {ABOUT_SECTIONS.mission}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-14 border-t border-[#E4E7EC] grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display text-[22px] font-semibold text-[#10366B] mb-3">
                Our Vision
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-[#687385]">
                {ABOUT_SECTIONS.vision}
              </p>
            </div>
            <div>
              <h2 className="font-display text-[22px] font-semibold text-[#10366B] mb-3">
                Our Approach
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-[#687385]">
                {ABOUT_SECTIONS.approach}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Support */}
      <section className="bg-[#F7F8FA] py-18 sm:py-24 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-2">
                Who We Serve
              </p>
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold tracking-[-0.02em] leading-[1.18] text-[#10366B]">
                Tailored for growing local and regional businesses.
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-t border-b border-[#DCE0E6]">
              {BRAND_INFO.targetCustomers.map((group) => (
                <div
                  key={group}
                  className="py-5 sm:pr-8 sm:border-b sm:border-[#DCE0E6] text-[15.5px] font-medium text-[#172B4D]"
                >
                  {group}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-18 sm:py-24 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold tracking-[-0.02em] text-[#10366B]">
              Why businesses work with Bazaargrow.
            </h2>
            <Link
              to="/services"
              className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10366B]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC]">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <span className="md:col-span-1 text-[13px] font-semibold text-[#C96F00] tabular-nums">
                  {item.order}
                </span>
                <h3 className="md:col-span-4 font-display text-[18px] font-semibold text-[#10366B]">
                  {item.title}
                </h3>
                <p className="md:col-span-7 text-[15px] leading-[1.68] text-[#687385]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </div>
  );
}
