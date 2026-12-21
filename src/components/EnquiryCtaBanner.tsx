import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

interface EnquiryCtaBannerProps {
  title?: string;
  description?: string;
}

export function EnquiryCtaBanner({
  title = 'Discuss your business goals with Bazaargrow.',
  description = 'Share what you are building and which digital services you need. We will recommend a clear, practical scope tailored to your business.',
}: EnquiryCtaBannerProps) {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    BRAND_INFO.contact.whatsappPrefill
  )}`;

  return (
    <section className="bg-[#F7F8FA] border-t border-[#E4E7EC]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-18 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold text-[#C96F00] mb-3">
              Start a Conversation
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.16] text-[#10366B]">
              {title}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#687385] max-w-xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#F28C00] px-6 py-3.5 text-[14px] font-semibold text-[#0B264C] whitespace-nowrap transition-colors hover:bg-[#D87C00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10366B]"
            >
              <span>Let’s Talk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#10366B] bg-transparent px-6 py-3.5 text-[14px] font-semibold text-[#10366B] whitespace-nowrap transition-colors hover:bg-[#10366B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10366B]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
