import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, Minus, Plus } from 'lucide-react';
import { INCLUSION_LABELS, PACKAGES } from '../data/packages';
import { SERVICES } from '../data/services';
import { PackageInclusionStatus, ServiceSlug } from '../types';
import { PageHeader } from '../components/PageHeader';
import { EnquiryCtaBanner } from '../components/EnquiryCtaBanner';

const CYCLE_ORDER: PackageInclusionStatus[] = ['included', 'optional', 'excluded'];

export function PricingPage() {
  const [editableInclusions, setEditableInclusions] = useState<
    Record<string, Record<ServiceSlug, PackageInclusionStatus>>
  >(() =>
    Object.fromEntries(PACKAGES.map((pkg) => [pkg.id, { ...pkg.inclusions }]))
  );
  const [editMode, setEditMode] = useState(false);

  const toggleInclusion = (pkgId: string, slug: ServiceSlug) => {
    setEditableInclusions((prev) => {
      const current = prev[pkgId]?.[slug] ?? 'excluded';
      if (current === 'custom') return prev;
      const next =
        CYCLE_ORDER[(CYCLE_ORDER.indexOf(current) + 1) % CYCLE_ORDER.length];
      return {
        ...prev,
        [pkgId]: {
          ...prev[pkgId],
          [slug]: next,
        },
      };
    });
  };

  const resetInclusions = () => {
    setEditableInclusions(
      Object.fromEntries(PACKAGES.map((pkg) => [pkg.id, { ...pkg.inclusions }]))
    );
  };

  const renderStatus = (status: PackageInclusionStatus) => {
    if (status === 'included') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#10366B]">
          <Check className="w-4 h-4 text-[#F28C00]" strokeWidth={2.5} />
          <span>{INCLUSION_LABELS.included}</span>
        </span>
      );
    }
    if (status === 'optional') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C96F00]">
          <Plus className="w-3.5 h-3.5" />
          <span>{INCLUSION_LABELS.optional}</span>
        </span>
      );
    }
    if (status === 'custom') {
      return (
        <span className="text-[13px] text-[#687385]">
          {INCLUSION_LABELS.custom}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-[13px] text-[#687385]/70">
        <Minus className="w-3.5 h-3.5" />
        <span>{INCLUSION_LABELS.excluded}</span>
      </span>
    );
  };

  return (
    <div>
      <PageHeader
        kicker="Pricing & Packages"
        title="Simple packages quoted to match your actual scope."
        description="Every business starts from a different place. Compare inclusions across our four solution structures and request a tailored quotation."
      />

      {/* Editorial 4-column Hairline Grid */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E4E7EC] divide-y md:divide-y-0 lg:divide-x divide-[#E4E7EC]">
            {PACKAGES.map((pkg) => {
              const pkgInclusions = editableInclusions[pkg.id];
              const includedServices = SERVICES.filter(
                (srv) => pkgInclusions?.[srv.slug] === 'included'
              );
              const optionalServices = SERVICES.filter(
                (srv) => pkgInclusions?.[srv.slug] === 'optional'
              );

              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col py-9 lg:px-7 first:lg:pl-0 last:lg:pr-0 ${
                    pkg.highlighted ? 'md:border-t-2 md:border-t-[#F28C00]' : ''
                  }`}
                >
                  <p className="text-[12.5px] font-semibold text-[#C96F00] mb-2">
                    {pkg.highlighted ? 'Recommended Balance' : 'Solution Package'}
                  </p>
                  <h2 className="font-display text-[21px] font-semibold text-[#10366B] leading-snug">
                    {pkg.name}
                  </h2>
                  <p className="mt-3 text-[14px] leading-[1.68] text-[#687385]">
                    {pkg.description}
                  </p>

                  <div className="my-6 py-4 border-y border-[#E4E7EC]">
                    <p className="font-display text-[18px] font-semibold text-[#10366B]">
                      {pkg.priceLabel}
                    </p>
                    <p className="mt-1 text-[12.5px] text-[#687385]">
                      {pkg.bestFor}
                    </p>
                  </div>

                  <div className="flex-1 mb-8 space-y-2.5">
                    {pkg.id === 'pkg-custom' ? (
                      <p className="text-[13.5px] leading-[1.65] text-[#687385]">
                        Select any combination of our nine services for a
                        phased or custom-scoped proposal.
                      </p>
                    ) : (
                      <>
                        <p className="text-[12.5px] font-medium text-[#687385] tabular-nums">
                          {includedServices.length} included
                          {optionalServices.length > 0
                            ? ` · ${optionalServices.length} add-on${
                                optionalServices.length > 1 ? 's' : ''
                              }`
                            : ''}
                        </p>
                        <ul className="space-y-2 pt-1">
                          {includedServices.map((srv) => (
                            <li
                              key={srv.id}
                              className="flex items-start gap-2 text-[13.5px] text-[#172B4D]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#F28C00] shrink-0 mt-1" />
                              <span>{srv.shortName}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>

                  <Link
                    to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-sm px-4 py-3 text-[13.5px] font-semibold transition-colors ${
                      pkg.highlighted
                        ? 'bg-[#F28C00] text-[#0B264C] hover:bg-[#D87C00]'
                        : 'bg-[#10366B] text-white hover:bg-[#0B264C]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Comparison Table */}
      <section className="bg-[#F7F8FA] py-18 sm:py-24 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-2">
                Comparison
              </p>
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold tracking-[-0.02em] text-[#10366B]">
                Service inclusions at a glance.
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#687385]">
                Inclusions remain editable in browser state to preview custom
                scopes, and are stored centrally in code for easy updates.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {editMode && (
                <button
                  type="button"
                  onClick={resetInclusions}
                  className="px-4 py-2 rounded-sm border border-[#CBD5E1] bg-white text-[13.5px] font-medium text-[#687385] hover:text-[#10366B] transition-colors"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setEditMode((prev) => !prev)}
                className={`px-4 py-2 rounded-sm text-[13.5px] font-semibold transition-colors ${
                  editMode
                    ? 'bg-[#F28C00] text-[#0B264C] hover:bg-[#D87C00]'
                    : 'bg-white border border-[#10366B] text-[#10366B] hover:bg-[#10366B] hover:text-white'
                }`}
              >
                {editMode ? 'Done Editing' : 'Edit Inclusions'}
              </button>
            </div>
          </div>

          {editMode && (
            <div className="mb-6 border-t border-b border-[#F28C00]/40 bg-white px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-[#172B4D]">
              <Info className="w-4 h-4 text-[#C96F00] shrink-0 mt-0.5" />
              <span>
                Click any cell under Starter, Growth, or Complete to cycle
                between <strong>Included</strong>, <strong>Add-on</strong>, and{' '}
                <strong>Not Included</strong>.
              </span>
            </div>
          )}

          <div className="overflow-x-auto border-t border-b border-[#DCE0E6] bg-white">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E7EC] bg-[#F7F8FA]">
                  <th className="py-4 px-5 text-[13px] font-semibold text-[#10366B] w-[34%]">
                    Core Service
                  </th>
                  {PACKAGES.map((pkg) => (
                    <th
                      key={pkg.id}
                      className="py-4 px-4 text-[13px] font-semibold text-[#10366B]"
                    >
                      {pkg.name.replace(' Solutions', '').replace(' Packages', '')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {SERVICES.map((service) => (
                  <tr
                    key={service.id}
                    className="hover:bg-[#F7F8FA]/70 transition-colors"
                  >
                    <td className="py-4 px-5">
                      <Link
                        to={`/services/${service.slug}`}
                        className="text-[14px] font-medium text-[#172B4D] hover:text-[#10366B] transition-colors"
                      >
                        <span className="text-[12px] text-[#687385] mr-3 tabular-nums">
                          {service.order}
                        </span>
                        {service.name}
                      </Link>
                    </td>
                    {PACKAGES.map((pkg) => {
                      const status = editableInclusions[pkg.id]?.[service.slug];
                      const canEdit = editMode && status !== 'custom';

                      return (
                        <td key={pkg.id} className="py-4 px-4">
                          {canEdit ? (
                            <button
                              type="button"
                              onClick={() => toggleInclusion(pkg.id, service.slug)}
                              className="w-full text-left px-2 py-1 -mx-2 hover:bg-[#F0F2F5] transition-colors"
                            >
                              {renderStatus(status)}
                            </button>
                          ) : (
                            renderStatus(status)
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </div>
  );
}
