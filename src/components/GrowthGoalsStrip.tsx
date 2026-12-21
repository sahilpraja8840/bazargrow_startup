import { ArrowRight, Megaphone, Store, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const STEP_ICONS = [Megaphone, Store, TrendingUp];

/**
 * Brand-native 3-step business outcome strip inspired by the user's growth-goals
 * reference image — completely free of competitor branding or cartoonish clip-art.
 */
export function GrowthGoalsStrip() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F7F8FA] border-b border-[#E4E7EC] py-18 sm:py-22">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-[13px] font-semibold text-[#C96F00] mb-2">
            {t.goals.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.25rem)] font-semibold tracking-[-0.02em] leading-[1.18] text-[#10366B]">
            {t.goals.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-8 lg:gap-6 items-start">
          {t.goals.items.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <div key={item.step} className="contents">
                <div className="flex flex-col pt-5 border-t border-[#D8DDE6]">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-white border border-[#E4E7EC] text-[#10366B]">
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <span className="font-display text-[13px] font-semibold text-[#C96F00] tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display text-[19px] font-semibold text-[#10366B] leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.68] text-[#687385]">
                    {item.description}
                  </p>
                </div>

                {idx < 2 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center pt-9 px-2 text-[#10366B]/35"
                  >
                    <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
