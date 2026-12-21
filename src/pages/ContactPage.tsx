import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { SERVICES } from '../data/services';
import { FAQ_ITEMS } from '../data/content';
import { submitEnquiryDemo } from '../services/api';
import { ContactEnquiryResponse } from '../types';
import { PageHeader } from '../components/PageHeader';
import { FaqAccordion } from '../components/FaqAccordion';

interface FormValues {
  fullName: string;
  businessName: string;
  phoneNumber: string;
  email: string;
  businessLocation: string;
  requiredService: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  businessName: '',
  phoneNumber: '',
  email: '',
  businessLocation: '',
  requiredService: '',
  message: '',
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<ContactEnquiryResponse | null>(null);

  useEffect(() => {
    const requestedService = searchParams.get('service');
    const requestedPackage = searchParams.get('package');
    const requestedPhone = searchParams.get('phone');
    const requestedLocation = searchParams.get('location');

    if (requestedService) {
      const matched = SERVICES.find(
        (srv) =>
          srv.name.toLowerCase() === requestedService.toLowerCase() ||
          srv.shortName.toLowerCase().includes(requestedService.toLowerCase()) ||
          srv.name.toLowerCase().includes(requestedService.toLowerCase())
      );
      if (matched) {
        setValues((prev) => ({ ...prev, requiredService: matched.name }));
      }
    }

    if (requestedPackage) {
      setValues((prev) => ({
        ...prev,
        requiredService:
          prev.requiredService || 'Complete Digital Growth / Multiple Services',
        message:
          prev.message ||
          `I would like to request a quote for ${requestedPackage}.`,
      }));
    }

    if (requestedPhone) {
      setValues((prev) => ({
        ...prev,
        phoneNumber: prev.phoneNumber || requestedPhone,
      }));
    }

    if (requestedLocation) {
      setValues((prev) => ({
        ...prev,
        businessLocation: prev.businessLocation || requestedLocation,
      }));
    }
  }, [searchParams]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!form.businessName.trim() || form.businessName.trim().length < 2) {
      nextErrors.businessName = 'Please enter your business name.';
    }

    const digitsOnly = form.phoneNumber.replace(/\D/g, '');
    if (!form.phoneNumber.trim()) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phoneNumber = 'Phone number should contain 10 to 15 digits.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.businessLocation.trim()) {
      nextErrors.businessLocation = 'Please enter your city or business location.';
    }

    if (!form.requiredService.trim()) {
      nextErrors.requiredService = 'Please select a required service.';
    }

    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message =
        'Please share a brief note about your requirements (at least 12 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitEnquiryDemo({
        ...values,
        fullName: values.fullName.trim(),
        businessName: values.businessName.trim(),
        phoneNumber: values.phoneNumber.trim(),
        email: values.email.trim(),
        businessLocation: values.businessLocation.trim(),
        message: values.message.trim(),
        submittedAt: new Date().toISOString(),
      });
      setSubmission(response);
      setValues(INITIAL_VALUES);
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${BRAND_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    BRAND_INFO.contact.whatsappPrefill
  )}`;

  const inputBaseClass = (hasError?: boolean) =>
    `w-full rounded-sm border bg-white px-3.5 py-2.5 text-[14.5px] text-[#172B4D] placeholder:text-[#98A2B3] transition-colors focus:outline-none focus:ring-2 focus:ring-[#10366B]/15 ${
      hasError
        ? 'border-[#C92A2A] focus:border-[#C92A2A]'
        : 'border-[#D0D5DD] focus:border-[#10366B]'
    }`;

  return (
    <div>
      <PageHeader
        kicker="Contact"
        title="Let’s talk about your business."
        description="Tell us what you are looking to improve online. We review every requirement carefully before recommending services or preparing a quotation."
      />

      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            {/* Left: Welcoming Context & Direct Details */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#10366B] mb-3">
                  Direct Enquiry Information
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#687385]">
                  Whether you need a single service such as Google Business
                  Profile optimization or a coordinated multi-service package,
                  reach out using the form or placeholder contact details below.
                </p>
              </div>

              <div className="divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC]">
                <div className="py-5 flex items-start gap-4">
                  <Mail className="w-4 h-4 text-[#10366B] mt-1 shrink-0" />
                  <div>
                    <p className="text-[12.5px] font-medium text-[#687385]">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${BRAND_INFO.contact.email}`}
                      className="text-[15.5px] font-medium text-[#10366B] hover:text-[#C96F00] transition-colors break-all"
                    >
                      {BRAND_INFO.contact.email}
                    </a>
                    <p className="text-[12px] text-[#687385] mt-0.5">
                      {BRAND_INFO.contact.emailPlaceholderNote}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone className="w-4 h-4 text-[#10366B] mt-1 shrink-0" />
                  <div>
                    <p className="text-[12.5px] font-medium text-[#687385]">
                      Phone Number
                    </p>
                    <a
                      href={`tel:${BRAND_INFO.contact.phone.replace(/\s+/g, '')}`}
                      className="text-[15.5px] font-medium text-[#10366B] hover:text-[#C96F00] transition-colors tabular-nums"
                    >
                      {BRAND_INFO.contact.phone}
                    </a>
                    <p className="text-[12px] text-[#687385] mt-0.5">
                      {BRAND_INFO.contact.phonePlaceholderNote}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Clock className="w-4 h-4 text-[#10366B] mt-1 shrink-0" />
                  <div>
                    <p className="text-[12.5px] font-medium text-[#687385]">
                      Consultation Hours
                    </p>
                    <p className="text-[14.5px] text-[#172B4D]">
                      {BRAND_INFO.contact.officeHours}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#10366B] px-5 py-3 text-[14px] font-semibold text-[#10366B] transition-colors hover:bg-[#10366B] hover:text-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <p className="mt-2 text-[12px] text-[#687385]">
                  Placeholder WhatsApp number — update in src/data/brand.ts before launch.
                </p>
              </div>
            </div>

            {/* Right: Clean Enquiry Form */}
            <div className="lg:col-span-7">
              {submission ? (
                <div className="bg-[#F7F8FA] border border-[#E4E7EC] p-8 sm:p-10 space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-[#C96F00] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#C96F00]">
                        Demonstration Confirmation · {submission.referenceId}
                      </p>
                      <h2 className="mt-1 font-display text-[22px] font-semibold text-[#10366B]">
                        Enquiry form validated successfully
                      </h2>
                    </div>
                  </div>

                  <p className="text-[15px] leading-[1.7] text-[#687385]">
                    {submission.message}
                  </p>

                  <dl className="divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC] text-[14px]">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#687385]">Name</dt>
                      <dd className="font-medium text-[#172B4D]">{submission.payload.fullName}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#687385]">Business</dt>
                      <dd className="font-medium text-[#172B4D]">{submission.payload.businessName}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#687385]">Location</dt>
                      <dd className="font-medium text-[#172B4D]">{submission.payload.businessLocation}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#687385]">Service</dt>
                      <dd className="font-medium text-[#172B4D] text-right">{submission.payload.requiredService}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setSubmission(null)}
                    className="inline-flex items-center justify-center rounded-sm bg-[#10366B] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B264C]"
                  >
                    Submit Another Demonstration Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-[#F7F8FA] border border-[#E4E7EC] p-6 sm:p-10 space-y-6"
                >
                  <div className="flex items-start gap-2.5 text-[13px] text-[#687385] pb-4 border-b border-[#E4E7EC]">
                    <Info className="w-4 h-4 text-[#10366B] shrink-0 mt-0.5" />
                    <span>
                      Frontend preview mode: validation and confirmation run
                      locally. Enquiries are not stored or transmitted until
                      backend integration is completed.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13.5px] font-medium text-[#10366B] mb-1.5"
                      >
                        Full Name <span className="text-[#C92A2A]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        placeholder="Your full name"
                        className={inputBaseClass(Boolean(errors.fullName))}
                      />
                      {errors.fullName && (
                        <p
                          id="fullName-error"
                          className="mt-1.5 flex items-center gap-1 text-[12.5px] text-[#C92A2A]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-[13.5px] font-medium text-[#10366B] mb-1.5"
                      >
                        Business Name <span className="text-[#C92A2A]">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={values.businessName}
                        onChange={(e) => handleChange('businessName', e.target.value)}
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                        placeholder="Company or store name"
                        className={inputBaseClass(Boolean(errors.businessName))}
                      />
                      {errors.businessName && (
                        <p
                          id="businessName-error"
                          className="mt-1.5 flex items-center gap-1 text-[12.5px] text-[#C92A2A]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.businessName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="block text-[13.5px] font-medium text-[#10366B] mb-1.5"
                      >
                        Phone Number <span className="text-[#C92A2A]">*</span>
                      </label>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        autoComplete="tel"
                        value={values.phoneNumber}
                        onChange={(e) => handleChange('phoneNumber', e.target.value)}
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
                        placeholder="+91 98765 43210"
                        className={inputBaseClass(Boolean(errors.phoneNumber))}
                      />
                      {errors.phoneNumber && (
                        <p
                          id="phoneNumber-error"
                          className="mt-1.5 flex items-center gap-1 text-[12.5px] text-[#C92A2A]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phoneNumber}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13.5px] font-medium text-[#10366B] mb-1.5"
                      >
                        Email Address <span className="text-[#C92A2A]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="you@yourbusiness.com"
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 flex items-center gap-1 text-[12.5px] text-[#C92A2A]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="businessLocation"
                        className="block text-[13.5px] font-medium text-[#10366B] mb-1.5"
                      >
                        Business Location <span className="text-[#C92A2A]">*</span>
                      </label>
                      <input
                        id="businessLocation"
                        name="businessLocation"
                        type="text"
                        value={values.businessLocation}
                        onChange={(e) =>
                          handleChange('businessLocation', e.target.value)
                        }
                        aria-invalid={Boolean(errors.businessLocation)}
                        aria-describedby={
                          errors.businessLocation ? 'businessLocation-error' : undefined
                        }
                        placeholder="City, State"
                        className={inputBaseClass(Boolean(errors.businessLocation))}
                      />
                      {errors.businessLocation && (
                        <p
                          id="businessLocation-error"
                          className="mt-1.5 flex items-center gap-1 text-[12.5px] text-[#C92A2A]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.businessLocation}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="requiredService"
                        className="block text-[13.5px] font-medium text-[#10366B] mb-1.5"
                      >
                        Required Service <span className="text-[#C92A2A]">*</span>
                      </label>
                      <select
                        id="requiredService"
                        name="requiredService"
                        value={values.requiredService}
                        onChange={(e) =>
                          handleChange('requiredService', e.target.value)
                        }
                        aria-invalid={Boolean(errors.requiredService)}
                        aria-describedby={
                          errors.requiredService ? 'requiredService-error' : undefined
                        }
                        className={inputBaseClass(Boolean(errors.requiredService))}
                      >
                        <option value="">Select a service</option>
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.name}>
                            {service.name}
                          </option>
                        ))}
                        <option value="Complete Digital Growth / Multiple Services">
                          Complete Digital Growth / Multiple Services
                        </option>
                      </select>
                      {errors.requiredService && (
                        <p
                          id="requiredService-error"
                          className="mt-1.5 flex items-center gap-1 text-[12.5px] text-[#C92A2A]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.requiredService}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[13.5px] font-medium text-[#10366B] mb-1.5"
                    >
                      Message / Project Requirements{' '}
                      <span className="text-[#C92A2A]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      placeholder="Briefly describe your business, current online presence, and goals."
                      className={`${inputBaseClass(Boolean(errors.message))} resize-y`}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 flex items-center gap-1 text-[12.5px] text-[#C92A2A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#F28C00] px-7 py-3.5 text-[14.5px] font-semibold text-[#0B264C] transition-colors hover:bg-[#D87C00] disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10366B]"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Validating...' : 'Submit Enquiry'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="bg-[#F7F8FA] py-18 sm:py-22 border-t border-[#E4E7EC]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-semibold text-[#C96F00] mb-2">
                Quick Answers
              </p>
              <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-[#10366B]">
                Before you send an enquiry.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS.slice(0, 4)} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
