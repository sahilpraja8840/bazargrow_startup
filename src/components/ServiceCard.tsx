import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';
import { ServiceIcon } from './ServiceIcon';

interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
}

export function ServiceCard({ service, className = '' }: ServiceCardProps) {
  return (
    <article
      className={`group flex flex-col h-full rounded-xl bg-white border border-[#E2E8F0] p-6 transition-all duration-200 hover:border-[#10366B]/30 hover:shadow-[0_12px_28px_-12px_rgba(16,54,107,0.14)] ${className}`}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F7F9FC] text-[#10366B] border border-[#E2E8F0] transition-colors duration-200 group-hover:bg-[#10366B] group-hover:text-white group-hover:border-[#10366B]">
          <ServiceIcon name={service.icon} className="w-5 h-5" />
        </div>
        <span className="font-mono text-xs font-medium text-[#62718A] tabular-nums">
          {service.order}
        </span>
      </div>

      <h3 className="text-[19px] font-semibold leading-snug text-[#10366B] mb-2.5">
        {service.name}
      </h3>

      <p className="text-[14.5px] leading-relaxed text-[#42526E] mb-5">
        {service.shortDescription}
      </p>

      <ul className="space-y-2 mb-6 flex-1">
        {service.benefits.slice(0, 3).map((benefit) => (
          <li
            key={benefit}
            className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#172B4D]"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F28C00] shrink-0"
            />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="pt-4 border-t border-[#EEF2F7] mt-auto">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10366B] transition-colors hover:text-[#DC7E00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10366B]"
        >
          <span>Learn More</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
