import {
  Camera,
  Check,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  PhoneCall,
  Search,
  UserCheck,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

/**
 * Calm, editorial Hero visual representing Bazaargrow's complete digital growth system.
 * Uses zero fake statistics, zero pulsing dots, and strict brand navy/orange discipline.
 */
export function HeroVisual() {
  const pillars = [
    { icon: MapPin, label: 'Google Business Profile', note: 'Setup & optimization' },
    { icon: Globe, label: 'Dynamic Website', note: 'Mobile-friendly enquiries' },
    { icon: Search, label: 'Local SEO', note: 'Nearby search visibility' },
    { icon: Camera, label: 'Photo & Video', note: 'Authentic business media' },
  ];

  const supportStrip = [
    { icon: MessageSquare, label: 'Reviews' },
    { icon: PhoneCall, label: 'Phone & IVR' },
    { icon: Palette, label: 'Promotions' },
    { icon: Mail, label: 'Email' },
    { icon: UserCheck, label: 'Account Mgr' },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle geometric navy frame offset */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 top-4 left-4 rounded-2xl bg-[#10366B]/[0.06] border border-[#10366B]/10"
      />

      <div className="relative w-full rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_24px_60px_-24px_rgba(16,54,107,0.18)] overflow-hidden">
        {/* Clean panel header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#EEF2F7] px-6 py-4 bg-[#F7F9FC]">
          <BrandLogo variant="default" className="!h-9 !w-[134px]" />
          <span className="text-xs font-medium text-[#62718A] whitespace-nowrap">
            9 Core Growth Services
          </span>
        </div>

        {/* Center Growth Diagram */}
        <div className="p-6 space-y-5">
          {/* Primary Visibility Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {pillars.map(({ icon: Icon, label, note }) => (
              <div
                key={label}
                className="flex items-start gap-3.5 rounded-xl bg-[#F7F9FC] border border-[#EEF2F7] p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10366B] text-white">
                  <Icon className="w-4 h-4" strokeWidth={1.85} />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#10366B] leading-snug">
                    {label}
                  </p>
                  <p className="text-[12.5px] text-[#62718A] mt-0.5 leading-snug">
                    {note}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Connected Growth Flow Bar (clean visual curve) */}
          <div className="rounded-xl bg-[#10366B] p-5 text-white">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-[12px] font-medium text-[#F28C00]">
                  Coordinated Online Presence
                </p>
                <p className="font-display text-[17px] font-semibold leading-snug mt-0.5">
                  Discovery to Customer Enquiry
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F28C00] text-[#0A2347]">
                <Check className="w-5 h-5" strokeWidth={2.5} />
              </div>
            </div>

            {/* Clean ascending vector bars echoing the logo's rising arrow */}
            <svg
              viewBox="0 0 360 72"
              className="w-full h-[64px] block"
              aria-hidden="true"
            >
              <line x1="0" y1="68" x2="360" y2="68" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
              <rect x="18" y="48" width="26" height="20" rx="4" fill="rgba(255,255,255,0.22)" />
              <rect x="66" y="40" width="26" height="28" rx="4" fill="rgba(255,255,255,0.32)" />
              <rect x="114" y="34" width="26" height="34" rx="4" fill="rgba(255,255,255,0.44)" />
              <rect x="162" y="27" width="26" height="41" rx="4" fill="rgba(255,255,255,0.58)" />
              <rect x="210" y="20" width="26" height="48" rx="4" fill="#F28C00" fillOpacity="0.72" />
              <rect x="258" y="13" width="26" height="55" rx="4" fill="#F28C00" fillOpacity="0.88" />
              <rect x="306" y="6" width="26" height="62" rx="4" fill="#F28C00" />
              <path
                d="M16 56 Q160 44 336 8"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M327 6 L339 7 L334 18"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="mt-3 flex items-center justify-between text-[11.5px] text-white/75">
              <span>Local Setup</span>
              <span>Visibility & Media</span>
              <span>Enquiries & Retention</span>
            </div>
          </div>

          {/* Remaining 5 services strip */}
          <div className="grid grid-cols-5 gap-2 pt-1">
            {supportStrip.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center gap-1.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF6E8] text-[#10366B]">
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <span className="text-[11px] font-medium text-[#42526E] leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
