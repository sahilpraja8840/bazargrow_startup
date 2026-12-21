import { AppLanguage, useLanguage } from '../context/LanguageContext';

interface LanguageSelectorProps {
  compact?: boolean;
}

/**
 * Clean English / हिन्दी language preference selector inspired by the user's
 * reference, adapted to Bazaargrow's understated editorial palette.
 */
export function LanguageSelector({ compact = false }: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLanguage();

  const options: {
    code: AppLanguage;
    glyph: string;
    label: string;
    sub: string;
  }[] = [
    {
      code: 'en',
      glyph: 'A',
      label: t.langCard.enLabel,
      sub: t.langCard.enSub,
    },
    {
      code: 'hi',
      glyph: 'अ',
      label: t.langCard.hiLabel,
      sub: t.langCard.hiSub,
    },
  ];

  if (compact) {
    return (
      <div
        role="group"
        aria-label={t.langCard.title}
        className="inline-flex items-center border border-white/25 rounded-sm overflow-hidden"
      >
        {options.map((option) => {
          const active = language === option.code;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setLanguage(option.code)}
              aria-pressed={active}
              className={`px-3 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#F28C00] text-[#0B264C]'
                  : 'bg-transparent text-white/80 hover:text-white'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E4E7EC] p-6 sm:p-7">
      <p className="text-[13px] font-medium text-[#687385] mb-1">
        {t.langCard.title}
      </p>
      <h3 className="font-display text-[19px] font-semibold text-[#10366B] leading-snug mb-5">
        {t.langCard.subtitle}
      </h3>

      <div className="space-y-3" role="radiogroup" aria-label={t.langCard.title}>
        {options.map((option) => {
          const active = language === option.code;
          return (
            <button
              key={option.code}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setLanguage(option.code)}
              className={`w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-sm border text-left transition-colors ${
                active
                  ? 'border-[#10366B] bg-[#F7F8FA]'
                  : 'border-[#E4E7EC] bg-white hover:border-[#10366B]/40'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[15px] font-semibold ${
                    active
                      ? 'bg-[#10366B] text-white'
                      : 'bg-[#F0F2F5] text-[#687385]'
                  }`}
                >
                  {option.glyph}
                </span>
                <div>
                  <p
                    className={`text-[15px] font-semibold leading-tight ${
                      active ? 'text-[#10366B]' : 'text-[#172B4D]'
                    }`}
                  >
                    {option.label}
                  </p>
                  <p className="text-[12.5px] text-[#687385] mt-0.5">
                    {option.sub}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  active ? 'border-[#10366B]' : 'border-[#CBD5E1]'
                }`}
              >
                {active && (
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F28C00]" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
