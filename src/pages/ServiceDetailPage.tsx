import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { SERVICES, getServiceBySlug } from '../data/services';
import { EnquiryCtaBanner } from '../components/EnquiryCtaBanner';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <section className="py-28 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
            Service Not Found
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#10366B]">
            We could not locate that service page.
          </h1>
          <div className="mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-sm bg-[#10366B] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#0B264C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Services</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const currentIndex = SERVICES.findIndex((item) => item.id === service.id);
  const prevService = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
  const nextService =
    currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;

  return (
    <div>
      {/* Editorial Header */}
      <section className="bg-[#F7F8FA] border-b border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <Link
            to="/services"
            className="link-underline inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#687385] hover:text-[#10366B] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="text-[13px] text-[#687385] mb-3">
                <span className="font-semibold text-[#C96F00] tabular-nums">
                  Service {service.order}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{service.category}</span>
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold tracking-[-0.025em] leading-[1.12] text-[#10366B]">
                {service.name}
              </h1>
              <p className="mt-5 text-[16.5px] leading-[1.7] text-[#687385] max-w-2xl">
                {service.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(service.name)}`}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#F28C00] px-6 py-3.5 text-[14px] font-semibold text-[#0B264C] whitespace-nowrap transition-colors hover:bg-[#D87C00]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center rounded-sm border border-[#10366B] px-6 py-3.5 text-[14px] font-semibold text-[#10366B] whitespace-nowrap transition-colors hover:bg-[#10366B] hover:text-white"
              >
                Compare Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-7 space-y-14">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#10366B] mb-6">
                  Key Benefits
                </h2>
                <ul className="divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC]">
                  {service.benefits.map((benefit, idx) => (
                    <li
                      key={benefit}
                      className="py-5 flex items-baseline gap-5 text-[15.5px] leading-relaxed text-[#172B4D]"
                    >
                      <span className="text-[12.5px] font-semibold text-[#C96F00] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#10366B] mb-6">
                  Scope & Typical Deliverables
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-5 border-t border-[#E4E7EC]">
                  {service.deliverables.map((item, idx) => (
                    <div key={item}>
                      <span className="text-[12px] font-medium text-[#687385] tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="mt-1 text-[15px] font-medium text-[#172B4D] leading-snug">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {service.note && (
                <div className="bg-[#F7F8FA] border-t border-b border-[#E4E7EC] px-6 py-5 flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#10366B] shrink-0 mt-1" />
                  <p className="text-[13.5px] leading-[1.68] text-[#687385]">
                    <strong className="font-semibold text-[#10366B]">
                      Important note:{' '}
                    </strong>
                    {service.note}
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 lg:col-start-9 space-y-10">
              <div className="pt-6 border-t-2 border-[#10366B]">
                <h3 className="font-display text-[17px] font-semibold text-[#10366B] mb-4">
                  Well Suited For
                </h3>
                <ul className="space-y-3 text-[14.5px] text-[#687385]">
                  {service.idealFor.map((audience) => (
                    <li key={audience} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-[3px] w-[10px] bg-[#F28C00] shrink-0"
                      />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E4E7EC]">
                <h3 className="font-display text-[17px] font-semibold text-[#10366B] mb-2.5">
                  Enquire About {service.shortName}
                </h3>
                <p className="text-[14px] leading-[1.68] text-[#687385] mb-5">
                  Available as an individual engagement or combined inside a
                  custom digital growth package.
                </p>
                <Link
                  to={`/contact?service=${encodeURIComponent(service.name)}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#10366B] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B264C]"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-20 pt-8 border-t border-[#E4E7EC] grid grid-cols-1 sm:grid-cols-2 gap-8">
            {prevService ? (
              <Link
                to={`/services/${prevService.slug}`}
                className="group block"
              >
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#687385]">
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>Previous Service</span>
                </span>
                <p className="mt-1.5 font-display text-[18px] font-semibold text-[#10366B]">
                  {prevService.name}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextService ? (
              <Link
                to={`/services/${nextService.slug}`}
                className="group block sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#687385]">
                  <span>Next Service</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <p className="mt-1.5 font-display text-[18px] font-semibold text-[#10366B]">
                  {nextService.name}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </div>
  );
}
