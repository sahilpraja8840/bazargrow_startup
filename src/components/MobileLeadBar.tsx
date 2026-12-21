import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function IndiaFlagIcon() {
  return (
    <svg
      width="22"
      height="15"
      viewBox="0 0 22 15"
      aria-hidden="true"
      className="rounded-[2px] border border-[#E4E7EC] shrink-0"
    >
      <rect width="22" height="5" y="0" fill="#FF9933" />
      <rect width="22" height="5" y="5" fill="#FFFFFF" />
      <rect width="22" height="5" y="10" fill="#138808" />
      <circle cx="11" cy="7.5" r="1.9" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="11" cy="7.5" r="0.5" fill="#000080" />
    </svg>
  );
}

interface MobileLeadBarProps {
  className?: string;
}

/**
 * Refined +91 quick-start enquiry input inspired by the user's reference,
 * styled strictly in Bazaargrow navy & orange. Validates 10 digits and routes
 * cleanly into /contact with the number pre-filled.
 */
export function MobileLeadBar({ className = '' }: MobileLeadBarProps) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '').slice(-10);
    if (digits.length !== 10) {
      setError(t.hero.mobileError);
      return;
    }
    setError(null);
    navigate(`/contact?phone=${encodeURIComponent(`+91 ${digits.slice(0, 5)} ${digits.slice(5)}`)}`);
  };

  return (
    <div className={className}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`flex items-stretch rounded-sm bg-white border transition-colors ${
          error
            ? 'border-[#C92A2A]'
            : 'border-[#10366B]/30 focus-within:border-[#10366B] focus-within:ring-2 focus-within:ring-[#10366B]/10'
        }`}
      >
        <div className="flex items-center gap-2 pl-3.5 pr-3 border-r border-[#E4E7EC] shrink-0">
          <IndiaFlagIcon />
          <span className="text-[14px] font-medium text-[#172B4D] tabular-nums">
            +91
          </span>
        </div>

        <input
          type="tel"
          inputMode="numeric"
          maxLength={12}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value.replace(/[^\d\s]/g, ''));
            if (error) setError(null);
          }}
          placeholder={t.hero.mobilePlaceholder}
          aria-label={t.hero.mobilePlaceholder}
          className="w-full min-w-0 bg-transparent px-3.5 py-3 text-[15px] text-[#172B4D] placeholder:text-[#8E98A8] focus:outline-none tabular-nums"
        />

        <button
          type="submit"
          className="m-1.5 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#F28C00] px-5 py-2.5 text-[14px] font-semibold text-[#0B264C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D87C00] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#10366B]"
        >
          <span>{t.hero.mobileBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {error ? (
        <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-[#C92A2A]">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : (
        <p className="mt-2 text-[12.5px] text-[#687385]">{t.hero.mobileNote}</p>
      )}
    </div>
  );
}
