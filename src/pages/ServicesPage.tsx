import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_GROUPS, getServicesBySlugs } from '../data/services';
import { MEDIA_ASSETS } from '../data/media';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { EnquiryCtaBanner } from '../components/EnquiryCtaBanner';

type GroupFilter = 'all' | 'visibility' | 'presence' | 'support';

const FILTER_TABS: { id: GroupFilter; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'visibility', label: 'Business Visibility' },
  { id: 'presence', label: 'Digital Presence & Content' },
  { id: 'support', label: 'Communication & Support' },
];

export function ServicesPage() {
  const [activeGroup, setActiveGroup] = useState<GroupFilter>('all');

  const visibleGroups =
    activeGroup === 'all'
      ? SERVICE_GROUPS
      : SERVICE_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <div>
      <PageHeader
        kicker="Services"
        title="Nine focused digital growth services, structured in three disciplines."
        description="Select individual services to address a specific gap or combine them into a coordinated growth plan tailored to your business."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 rounded-sm bg-[#F28C00] px-5 py-3 text-[14px] font-semibold text-[#0B264C] transition-colors hover:bg-[#D87C00]"
          >
            <span>Compare Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-sm border border-[#10366B] px-5 py-3 text-[14px] font-semibold text-[#10366B] transition-colors hover:bg-[#10366B] hover:text-white"
          >
            Let’s Talk
          </Link>
        </div>
      </PageHeader>

      {/* Filter Bar */}
      <div className="bg-white border-b border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 flex overflow-x-auto gap-8">
          {FILTER_TABS.map((tab) => {
            const active = activeGroup === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGroup(tab.id)}
                className={`relative py-4 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#10366B]'
                    : 'text-[#687385] hover:text-[#10366B]'
                }`}
              >
                {tab.label}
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
      </div>

      {/* Editorial Grouped Sections */}
      <div>
        {visibleGroups.map((group, groupIndex) => {
          const items = getServicesBySlugs(group.slugs);
          const isDark = group.id === 'support';
          const isOffWhite = group.id === 'presence';

          const wrapperClass = isDark
            ? 'bg-[#10366B] text-white'
            : isOffWhite
            ? 'bg-[#F7F8FA] text-[#172B4D]'
            : 'bg-white text-[#172B4D]';

          const dividerClass = isDark
            ? 'divide-white/15 border-white/15'
            : 'divide-[#E4E7EC] border-[#E4E7EC]';

          const groupImage =
            group.id === 'visibility'
              ? {
                  src: MEDIA_ASSETS.visibilityRetail,
                  alt: 'Modern local retail storefront representing business visibility',
                }
              : group.id === 'presence'
              ? {
                  src: MEDIA_ASSETS.mediaShoot,
                  alt: 'Commercial showroom photography shoot representing digital presence and content',
                }
              : null;

          return (
            <section
              key={group.id}
              className={`${wrapperClass} py-18 sm:py-24 ${
                groupIndex > 0 && !isDark ? 'border-t border-[#E4E7EC]' : ''
              }`}
            >
              <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                  <div className="lg:col-span-5">
                    <p
                      className={`text-[13px] font-semibold mb-2 ${
                        isDark ? 'text-[#F28C00]' : 'text-[#C96F00]'
                      }`}
                    >
                      Discipline {group.code} · {group.label}
                    </p>
                    <h2
                      className={`font-display text-[clamp(1.65rem,2.7vw,2.2rem)] font-semibold tracking-[-0.02em] leading-[1.18] ${
                        isDark ? 'text-white' : 'text-[#10366B]'
                      }`}
                    >
                      {group.title}
                    </h2>
                    <p
                      className={`mt-3 text-[15px] leading-[1.68] ${
                        isDark ? 'text-white/75' : 'text-[#687385]'
                      }`}
                    >
                      {group.description}
                    </p>

                    {groupImage && (
                      <div className="mt-8">
                        <EditorialImage
                          src={groupImage.src}
                          alt={groupImage.alt}
                          aspectClass="aspect-[4/3]"
                        />
                      </div>
                    )}
                  </div>

                  <div
                    className={`lg:col-span-7 divide-y border-t border-b ${dividerClass}`}
                  >
                    {items.map((service) => (
                      <article key={service.id} className="group py-8">
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                          <span
                            className={`text-[13px] font-semibold tabular-nums shrink-0 w-7 ${
                              isDark ? 'text-[#F28C00]' : 'text-[#C96F00]'
                            }`}
                          >
                            {service.order}
                          </span>
                          <div className="flex-1">
                            <h3
                              className={`font-display text-[21px] font-semibold tracking-[-0.015em] ${
                                isDark ? 'text-white' : 'text-[#10366B]'
                              }`}
                            >
                              <Link to={`/services/${service.slug}`}>
                                {service.name}
                              </Link>
                            </h3>
                            <p
                              className={`mt-2.5 text-[15px] leading-[1.68] max-w-xl ${
                                isDark ? 'text-white/75' : 'text-[#687385]'
                              }`}
                            >
                              {service.shortDescription}
                            </p>
                            <ul
                              className={`mt-4 space-y-1.5 text-[14px] ${
                                isDark ? 'text-white/90' : 'text-[#172B4D]'
                              }`}
                            >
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
                            <div className="mt-5">
                              <Link
                                to={`/services/${service.slug}`}
                                className={`link-underline inline-flex items-center gap-1.5 text-[13.5px] font-semibold ${
                                  isDark
                                    ? 'text-white hover:text-[#F28C00]'
                                    : 'text-[#10366B]'
                                }`}
                              >
                                <span>Learn More</span>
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
          );
        })}
      </div>

      <EnquiryCtaBanner />
    </div>
  );
}
