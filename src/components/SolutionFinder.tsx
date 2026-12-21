import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/services';
import { PACKAGES } from '../data/packages';
import { useLanguage } from '../context/LanguageContext';

const INDUSTRIES = [
  'Retail Shop / Showroom',
  'Clinic / Healthcare / Wellness',
  'Restaurant / Bakery / Café',
  'Service Provider / Professional',
  'Manufacturing / MSME / B2B',
  'Startup / New Venture',
];

const BUDGET_RANGES = [
  'Starter (Essentials Only)',
  'Growth (Visibility + Website + Content)',
  'Complete (All-in-One Support)',
  'Not sure yet — suggest best fit',
];

const TIMELINES = [
  'Immediate (Within 2 weeks)',
  'This month',
  'Quarterly rollout (1–3 months)',
  'Ongoing monthly partnership',
];

const COMPANY_SIZES = [
  'Solo / Independent Owner',
  'Small Team (2–10 people)',
  'Growing Business (11–50 people)',
  'Multi-location / 50+ people',
];

interface FinderState {
  service: string;
  industry: string;
  location: string;
  language: string;
  budget: string;
  timeline: string;
  companySize: string;
}

const INITIAL_STATE: FinderState = {
  service: '',
  industry: '',
  location: 'India',
  language: 'English',
  budget: '',
  timeline: '',
  companySize: '',
};

/**
 * Interactive Bazaargrow Requirement Matcher inspired by the user's filter
 * panel reference. Matches user selections directly to a real package and
 * suggested services — forwarding all choices to /contact on click.
 */
export function SolutionFinder() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FinderState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const recommendation = useMemo(() => {
    if (
      form.budget.startsWith('Complete') ||
      form.companySize.includes('50+') ||
      form.companySize.includes('11–50')
    ) {
      return PACKAGES[2]; // Complete Digital Growth
    }
    if (form.budget.startsWith('Starter') && form.companySize.startsWith('Solo')) {
      return PACKAGES[0]; // Starter
    }
    if (form.service && form.budget === '') {
      return PACKAGES[3]; // Custom
    }
    return PACKAGES[1]; // Business Growth
  }, [form]);

  const suggestedServices = useMemo(() => {
    if (form.service) {
      const match = SERVICES.find((s) => s.name === form.service);
      if (match) {
        const others = SERVICES.filter(
          (s) => s.id !== match.id && recommendation.inclusions[s.slug] === 'included'
        ).slice(0, 2);
        return [match, ...others];
      }
    }
    return SERVICES.filter(
      (s) => recommendation.inclusions[s.slug] === 'included'
    ).slice(0, 4);
  }, [form.service, recommendation]);

  const selectClass =
    'w-full rounded-sm border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-[14px] text-[#172B4D] transition-colors focus:border-[#10366B] focus:outline-none focus:ring-2 focus:ring-[#10366B]/10';

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClear = () => {
    setForm(INITIAL_STATE);
    setSubmitted(false);
  };

  const contactQuery = new URLSearchParams({
    package: recommendation.name,
    ...(form.service ? { service: form.service } : {}),
    ...(form.location ? { location: form.location } : {}),
  }).toString();

  return (
    <section className="bg-white border-t border-[#E4E7EC] py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Filter Form */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#C96F00] mb-2">
              {t.finder.eyebrow}
            </p>
            <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold tracking-[-0.02em] leading-[1.18] text-[#10366B] mb-3">
              {t.finder.title}
            </h2>
            <p className="text-[14.5px] leading-[1.68] text-[#687385] mb-7">
              {t.finder.description}
            </p>

            <form
              onSubmit={handleFind}
              className="bg-[#F7F8FA] border border-[#E4E7EC] p-6 space-y-4"
            >
              <div>
                <label htmlFor="finder-service" className="block text-[13px] font-medium text-[#10366B] mb-1.5">
                  Primary Service
                </label>
                <select
                  id="finder-service"
                  value={form.service}
                  onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                  className={selectClass}
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.name}>
                      {srv.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="finder-industry" className="block text-[13px] font-medium text-[#10366B] mb-1.5">
                    Industry
                  </label>
                  <select
                    id="finder-industry"
                    value={form.industry}
                    onChange={(e) => setForm((prev) => ({ ...prev, industry: e.target.value }))}
                    className={selectClass}
                  >
                    <option value="">Select industry</option>
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="finder-location" className="block text-[13px] font-medium text-[#10366B] mb-1.5">
                    Location
                  </label>
                  <input
                    id="finder-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                    placeholder="City or state"
                    className={selectClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="finder-language" className="block text-[13px] font-medium text-[#10366B] mb-1.5">
                    Preferred Language
                  </label>
                  <select
                    id="finder-language"
                    value={form.language}
                    onChange={(e) => setForm((prev) => ({ ...prev, language: e.target.value }))}
                    className={selectClass}
                  >
                    <option value="English">English</option>
                    <option value="Hindi">हिन्दी (Hindi)</option>
                    <option value="English & Hindi">English & Hindi</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="finder-size" className="block text-[13px] font-medium text-[#10366B] mb-1.5">
                    Business Size
                  </label>
                  <select
                    id="finder-size"
                    value={form.companySize}
                    onChange={(e) => setForm((prev) => ({ ...prev, companySize: e.target.value }))}
                    className={selectClass}
                  >
                    <option value="">Select size</option>
                    {COMPANY_SIZES.map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="finder-budget" className="block text-[13px] font-medium text-[#10366B] mb-1.5">
                    Scope / Budget Fit
                  </label>
                  <select
                    id="finder-budget"
                    value={form.budget}
                    onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                    className={selectClass}
                  >
                    <option value="">Select scope</option>
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="finder-timeline" className="block text-[13px] font-medium text-[#10366B] mb-1.5">
                    Project Timeline
                  </label>
                  <select
                    id="finder-timeline"
                    value={form.timeline}
                    onChange={(e) => setForm((prev) => ({ ...prev, timeline: e.target.value }))}
                    className={selectClass}
                  >
                    <option value="">Select timeline</option>
                    {TIMELINES.map((tl) => (
                      <option key={tl} value={tl}>
                        {tl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-sm bg-[#F28C00] px-6 py-2.5 text-[14px] font-semibold text-[#0B264C] transition-colors hover:bg-[#D87C00]"
                >
                  {t.finder.findBtn}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center justify-center rounded-sm border border-[#D0D5DD] bg-white px-5 py-2.5 text-[14px] font-medium text-[#687385] transition-colors hover:text-[#10366B] hover:border-[#10366B]"
                >
                  {t.finder.clearBtn}
                </button>
              </div>
            </form>
          </div>

          {/* Right Live Recommendation Output */}
          <div className="lg:col-span-6 lg:col-start-7 lg:mt-14">
            <div className="border-t-2 border-[#10366B] bg-[#F7F8FA] p-7 sm:p-9">
              <p className="text-[12.5px] font-semibold text-[#C96F00] mb-2">
                {submitted ? t.finder.resultEyebrow : 'Live Recommendation Preview'}
              </p>
              <h3 className="font-display text-[24px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#10366B]">
                {recommendation.name}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#687385]">
                {recommendation.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#DCE0E6]">
                <p className="text-[12.5px] font-semibold text-[#10366B] mb-3">
                  Suggested Focus Services
                </p>
                <ul className="space-y-2.5">
                  {suggestedServices.map((srv) => (
                    <li
                      key={srv.id}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#172B4D]"
                    >
                      <Check className="w-4 h-4 text-[#F28C00] shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{srv.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {(form.industry || form.timeline || form.location) && (
                <p className="mt-5 pt-4 border-t border-[#DCE0E6] text-[13px] text-[#687385]">
                  {[
                    form.industry || null,
                    form.location || null,
                    form.language || null,
                    form.timeline || null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/contact?${contactQuery}`}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#10366B] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B264C]"
                >
                  <span>{t.finder.quoteBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center rounded-sm border border-[#10366B] px-5 py-3 text-[14px] font-semibold text-[#10366B] transition-colors hover:bg-white"
                >
                  Compare All Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
