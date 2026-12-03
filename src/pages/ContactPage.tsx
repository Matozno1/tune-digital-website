import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Instagram,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { BUDGET_TIERS, SERVICES } from '../data/studioData';

interface FormValues {
  name: string;
  email: string;
  businessName: string;
  service: string;
  budget: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Multiple Services / Full Launch',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    businessName: '',
    service: SERVICE_OPTIONS.includes(initialService) ? initialService : '',
    budget: '',
    details: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<FormValues | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (initialService && SERVICE_OPTIONS.includes(initialService)) {
      setValues((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@company.com).';
    }

    if (!data.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or brand name.';
    }

    if (!data.service) {
      nextErrors.service = 'Please select the service you are looking for.';
    }

    if (!data.budget) {
      nextErrors.budget = 'Please choose an estimated budget range.';
    }

    if (!data.details.trim() || data.details.trim().length < 20) {
      nextErrors.details =
        'Please share at least 20 characters about your store goals and timeline.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedBrief({
      name: values.name.trim(),
      email: values.email.trim(),
      businessName: values.businessName.trim(),
      service: values.service,
      budget: values.budget,
      details: values.details.trim(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatBriefText = (brief: FormValues) => {
    return [
      `Project Inquiry — Tune Digital`,
      `Name: ${brief.name}`,
      `Email: ${brief.email}`,
      `Business Name: ${brief.businessName}`,
      `Service Required: ${brief.service}`,
      `Estimated Budget: ${brief.budget}`,
      `Project Details:\n${brief.details}`,
    ].join('\n\n');
  };

  const handleCopyBrief = () => {
    if (!submittedBrief || !navigator.clipboard) return;
    navigator.clipboard.writeText(formatBriefText(submittedBrief)).catch(() => {});
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2200);
  };

  const buildMailtoHref = (brief: FormValues) => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${brief.businessName} — ${brief.service}`,
    );
    const body = encodeURIComponent(formatBriefText(brief));
    return `mailto:hello@tunedigital.studio?subject=${subject}&body=${body}`;
  };

  return (
    <section className="bg-[#090909] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Studio Home</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Studio Context */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
              Project Inquiry
            </p>
            <h1
              className="mt-3 font-semibold tracking-[-0.03em] text-[#F5F5F5]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', lineHeight: 1.08, textWrap: 'balance' }}
            >
              Let&apos;s Talk About Your Next Project.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
              Tell us about your physical products, the platform you currently use (such as Stan
              Store, Beacons, Gumroad, or your own store), and how we can improve your
              shopping experience.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F5]">
                  Direct Contact
                </p>
                <div className="mt-2.5 flex flex-col gap-2.5">
                  <a
                    href="mailto:hello@tunedigital.studio"
                    className="inline-flex w-fit items-center gap-2 text-sm text-[#D6C7B2] transition-colors hover:text-[#F5F5F5]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>hello@tunedigital.studio</span>
                  </a>
                  <a
                    href="https://www.instagram.com/tune.digital/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 text-sm text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span>@tune.digital</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F5]">
                  What Happens After Discovery
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#A0A0A0]">
                  <li>01. We review your current storefront, platform, and physical product catalog.</li>
                  <li>02. We outline practical design, optimization, SEO, or marketing steps.</li>
                  <li>03. We refine and launch your improved online selling experience.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Form or Prepared Inquiry Confirmation */}
          <div className="lg:col-span-7">
            {submittedBrief ? (
              <div className="rounded-2xl border border-white/15 bg-[#121212] p-6 sm:p-10">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#D6C7B2]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                      Project Brief Validated &amp; Prepared
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                      Your project inquiry details have been validated and formatted below.
                      Because this website preview does not connect to a live email server,
                      no message was transmitted automatically — use the actions below to
                      send your brief directly via email or copy it to your clipboard.
                    </p>
                  </div>
                </div>

                {/* Prepared Brief Summary */}
                <dl className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#181818] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#A0A0A0]">Name</dt>
                    <dd className="mt-1 font-medium text-[#F5F5F5]">{submittedBrief.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A0A0A0]">Email</dt>
                    <dd className="mt-1 font-medium text-[#F5F5F5]">{submittedBrief.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A0A0A0]">Business Name</dt>
                    <dd className="mt-1 font-medium text-[#F5F5F5]">
                      {submittedBrief.businessName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A0A0A0]">Service Required</dt>
                    <dd className="mt-1 font-medium text-[#F5F5F5]">
                      {submittedBrief.service}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#A0A0A0]">Estimated Budget</dt>
                    <dd className="mt-1 font-medium text-[#D6C7B2]">
                      {submittedBrief.budget}
                    </dd>
                  </div>
                  <div className="border-t border-white/10 pt-3 sm:col-span-2">
                    <dt className="text-xs text-[#A0A0A0]">Project Details</dt>
                    <dd className="mt-1.5 whitespace-pre-line leading-relaxed text-[#F5F5F5]/90">
                      {submittedBrief.details}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submittedBrief)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F5F5F5] px-5 py-2.5 text-sm font-semibold text-[#090909] transition-colors hover:bg-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#181818] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/30 cursor-pointer"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-4 w-4 text-[#D6C7B2]" aria-hidden="true" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedBrief(null)}
                    className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2.5 text-sm font-medium text-[#A0A0A0] transition-colors hover:text-[#F5F5F5] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Edit Details</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wide text-[#F5F5F5]"
                    >
                      Name <span className="text-[#D6C7B2]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-2 w-full rounded-lg border bg-[#181818] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A0A0A0]/60 transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-red-400/80 focus:border-red-400'
                          : 'border-white/10 focus:border-white/40'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wide text-[#F5F5F5]"
                    >
                      Email <span className="text-[#D6C7B2]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@business.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-2 w-full rounded-lg border bg-[#181818] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A0A0A0]/60 transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-red-400/80 focus:border-red-400'
                          : 'border-white/10 focus:border-white/40'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold tracking-wide text-[#F5F5F5]"
                    >
                      Business Name <span className="text-[#D6C7B2]">*</span>
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={values.businessName}
                      onChange={(e) => handleFieldChange('businessName', e.target.value)}
                      placeholder="Brand or company name"
                      aria-invalid={Boolean(errors.businessName)}
                      className={`mt-2 w-full rounded-lg border bg-[#181818] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A0A0A0]/60 transition-colors focus:outline-none ${
                        errors.businessName
                          ? 'border-red-400/80 focus:border-red-400'
                          : 'border-white/10 focus:border-white/40'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.businessName}</span>
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold tracking-wide text-[#F5F5F5]"
                    >
                      Service Required <span className="text-[#D6C7B2]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      value={values.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className={`mt-2 w-full rounded-lg border bg-[#181818] px-4 py-3 text-sm text-[#F5F5F5] transition-colors focus:outline-none ${
                        errors.service
                          ? 'border-red-400/80 focus:border-red-400'
                          : 'border-white/10 focus:border-white/40'
                      }`}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#181818] text-[#F5F5F5]">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* Estimated Budget */}
                  <div className="sm:col-span-2">
                    <span className="block text-xs font-semibold tracking-wide text-[#F5F5F5]">
                      Estimated Budget <span className="text-[#D6C7B2]">*</span>
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {BUDGET_TIERS.map((tier) => {
                        const selected = values.budget === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => handleFieldChange('budget', tier)}
                            aria-pressed={selected}
                            className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'border-[#F5F5F5] bg-[#F5F5F5] text-[#090909]'
                                : 'border-white/10 bg-[#181818] text-[#A0A0A0] hover:border-white/25 hover:text-[#F5F5F5]'
                            }`}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                    {errors.budget && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.budget}</span>
                      </p>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-details"
                        className="block text-xs font-semibold tracking-wide text-[#F5F5F5]"
                      >
                        Project Details <span className="text-[#D6C7B2]">*</span>
                      </label>
                      <span className="text-[11px] tabular-nums text-[#A0A0A0]">
                        {values.details.trim().length} characters
                      </span>
                    </div>
                    <textarea
                      id="contact-details"
                      rows={5}
                      value={values.details}
                      onChange={(e) => handleFieldChange('details', e.target.value)}
                      placeholder="Share your physical products, current store link (Stan Store, Beacons, Gumroad, etc.), and what you want to improve..."
                      aria-invalid={Boolean(errors.details)}
                      className={`mt-2 w-full rounded-lg border bg-[#181818] px-4 py-3 text-sm leading-relaxed text-[#F5F5F5] placeholder-[#A0A0A0]/60 transition-colors focus:outline-none ${
                        errors.details
                          ? 'border-red-400/80 focus:border-red-400'
                          : 'border-white/10 focus:border-white/40'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#A0A0A0]">
                    Fields marked with <span className="text-[#D6C7B2]">*</span> are required.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#F5F5F5] px-7 py-3 text-sm font-semibold text-[#090909] transition-all duration-150 hover:bg-white active:scale-[0.98] sm:w-auto cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Prepare Project Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
