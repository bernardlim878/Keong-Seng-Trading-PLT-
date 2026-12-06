import React, { useEffect, useState } from 'react';
import { CONTACT_CONFIG } from '../config/contactConfig';
import { COVERAGE_MALLS } from '../data/siteContent';
import {
  buildWhatsAppInquiryUrl,
  formatWhatsAppInquiryMessage,
  INITIAL_FORM_DATA,
  SERVICE_OPTIONS,
  validateSiteAssessmentForm,
  type ServiceOption,
  type SiteAssessmentFormData,
  type SiteAssessmentValidationErrors,
} from '../utils/whatsapp';

interface ContactSectionProps {
  selectedServiceFromCard?: ServiceOption;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedServiceFromCard,
}) => {
  const [formData, setFormData] = useState<SiteAssessmentFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<SiteAssessmentValidationErrors>({});
  const [submittedState, setSubmittedState] = useState<{
    url: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedServiceFromCard) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: selectedServiceFromCard,
      }));
    }
  }, [selectedServiceFromCard]);

  const handleFieldChange = (
    field: keyof SiteAssessmentFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateSiteAssessmentForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedState(null);
      return;
    }

    const url = buildWhatsAppInquiryUrl(CONTACT_CONFIG.whatsappDigits, formData);
    const message = formatWhatsAppInquiryMessage(formData);
    setErrors({});
    setSubmittedState({ url, message });
    setCopied(false);

    // Trigger opening WhatsApp in a new tab via an anchor element without calling window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submittedState) return;
    try {
      await navigator.clipboard.writeText(submittedState.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels, Coverage & Connect With Us Grid */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#B5945B]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46]">
                  Site Inspection &amp; Quotation Desk
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101C33] text-balance">
                Schedule Your Commercial Site Assessment
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#334155] leading-relaxed">
                Share your retail lot or office floor details and target opening or closure date.
                Our senior project estimator will attend on-site for laser measurement, building
                guideline review, and an itemized scope quotation.
              </p>
            </div>

            {/* Direct Contact Credentials */}
            <div className="bg-[#FFFFFF] border border-[#101C33]/12 p-6 space-y-5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46]">
                  Coverage Area
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#101C33]">
                  {CONTACT_CONFIG.coverageArea}
                </p>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                  {COVERAGE_MALLS.join(' · ')}
                </p>
              </div>

              <div className="pt-4 border-t border-[#101C33]/10 space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46] block">
                    Direct Phone
                  </span>
                  <a
                    href={CONTACT_CONFIG.phoneHref}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#101C33] hover:text-[#9A7B46] tabular-nums"
                  >
                    <i className="fa-solid fa-phone text-xs text-[#B5945B]" aria-hidden="true" />
                    <span>{CONTACT_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46] block">
                    Project Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_CONFIG.tenderEmail}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#101C33] hover:text-[#9A7B46]"
                  >
                    <i className="fa-regular fa-envelope text-xs text-[#B5945B]" aria-hidden="true" />
                    <span>{CONTACT_CONFIG.tenderEmail}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Dedicated "Connect With Us" Direct Channel Grid */}
            <div className="bg-[#101C33] text-[#FAF9F6] border border-[#B5945B]/35 p-6">
              <h3 className="font-serif text-xl font-semibold text-[#FAF9F6]">
                Direct Project Channels
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Communicate directly with our commercial project desk for urgent mall or office
                inspections and quotation requests.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CONTACT_CONFIG.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 flex items-center justify-center gap-2.5 px-3.5 py-3 bg-[#0A111F] hover:bg-[#25D366]/15 border border-white/15 hover:border-[#25D366] text-xs font-medium text-[#FAF9F6] transition-colors"
                >
                  <i className="fa-brands fa-whatsapp text-base text-[#25D366]" aria-hidden="true" />
                  <span className="truncate">WhatsApp Direct Desk (+60 19-272 0323)</span>
                </a>

                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="flex items-center justify-center gap-2.5 px-3.5 py-3 bg-[#0A111F] hover:bg-[#B5945B]/15 border border-white/15 hover:border-[#B5945B] text-xs font-medium text-[#FAF9F6] transition-colors"
                >
                  <i className="fa-solid fa-phone text-xs text-[#B5945B]" aria-hidden="true" />
                  <span className="truncate">Call {CONTACT_CONFIG.phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${CONTACT_CONFIG.tenderEmail}`}
                  className="flex items-center justify-center gap-2.5 px-3.5 py-3 bg-[#0A111F] hover:bg-[#B5945B]/15 border border-white/15 hover:border-[#B5945B] text-xs font-medium text-[#FAF9F6] transition-colors"
                >
                  <i className="fa-regular fa-envelope text-xs text-[#B5945B]" aria-hidden="true" />
                  <span className="truncate">Email Project Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Site Inspection & Quotation Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#101C33]/15 p-6 sm:p-9">
            <div className="pb-5 mb-6 border-b border-[#101C33]/10">
              <h3 className="font-serif text-2xl font-semibold text-[#101C33]">
                Site Inspection &amp; Quotation Form
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#334155]">
                Submitting packages your project brief directly to our WhatsApp Commercial Project Desk.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="picName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101C33] mb-1.5"
                  >
                    Name / PIC <span className="text-[#FF2442]">*</span>
                  </label>
                  <input
                    id="picName"
                    name="picName"
                    type="text"
                    required
                    value={formData.picName}
                    onChange={(e) => handleFieldChange('picName', e.target.value)}
                    placeholder="e.g., Tan Wei Ming"
                    aria-invalid={Boolean(errors.picName)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border text-[#101C33] focus:outline-none focus:ring-2 focus:ring-[#B5945B] ${
                      errors.picName ? 'border-[#FF2442]' : 'border-[#101C33]/20'
                    }`}
                  />
                  {errors.picName && (
                    <p role="alert" className="mt-1 text-xs text-[#FF2442]">
                      {errors.picName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="companyBrand"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101C33] mb-1.5"
                  >
                    Company / Brand Name <span className="text-[#FF2442]">*</span>
                  </label>
                  <input
                    id="companyBrand"
                    name="companyBrand"
                    type="text"
                    required
                    value={formData.companyBrand}
                    onChange={(e) => handleFieldChange('companyBrand', e.target.value)}
                    placeholder="e.g., Atelier Retail Sdn Bhd"
                    aria-invalid={Boolean(errors.companyBrand)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border text-[#101C33] focus:outline-none focus:ring-2 focus:ring-[#B5945B] ${
                      errors.companyBrand ? 'border-[#FF2442]' : 'border-[#101C33]/20'
                    }`}
                  />
                  {errors.companyBrand && (
                    <p role="alert" className="mt-1 text-xs text-[#FF2442]">
                      {errors.companyBrand}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="serviceRequired"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#101C33] mb-1.5"
                >
                  Service Required
                </label>
                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  value={formData.serviceRequired}
                  onChange={(e) =>
                    handleFieldChange('serviceRequired', e.target.value as ServiceOption)
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#101C33]/20 text-[#101C33] focus:outline-none focus:ring-2 focus:ring-[#B5945B]"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="sm:col-span-1">
                  <label
                    htmlFor="mallName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101C33] mb-1.5"
                  >
                    Mall / Office Building <span className="text-[#FF2442]">*</span>
                  </label>
                  <input
                    id="mallName"
                    name="mallName"
                    type="text"
                    required
                    value={formData.mallName}
                    onChange={(e) => handleFieldChange('mallName', e.target.value)}
                    placeholder="e.g., Pavilion KL or Menara TRX"
                    aria-invalid={Boolean(errors.mallName)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border text-[#101C33] focus:outline-none focus:ring-2 focus:ring-[#B5945B] ${
                      errors.mallName ? 'border-[#FF2442]' : 'border-[#101C33]/20'
                    }`}
                  />
                  {errors.mallName && (
                    <p role="alert" className="mt-1 text-xs text-[#FF2442]">
                      {errors.mallName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lotSizeSqFt"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101C33] mb-1.5"
                  >
                    Estimated Size (sq.ft)
                  </label>
                  <input
                    id="lotSizeSqFt"
                    name="lotSizeSqFt"
                    type="text"
                    inputMode="decimal"
                    value={formData.lotSizeSqFt}
                    onChange={(e) => handleFieldChange('lotSizeSqFt', e.target.value)}
                    placeholder="e.g., 1,850"
                    aria-invalid={Boolean(errors.lotSizeSqFt)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border text-[#101C33] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B5945B] ${
                      errors.lotSizeSqFt ? 'border-[#FF2442]' : 'border-[#101C33]/20'
                    }`}
                  />
                  {errors.lotSizeSqFt && (
                    <p role="alert" className="mt-1 text-xs text-[#FF2442]">
                      {errors.lotSizeSqFt}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="targetDate"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101C33] mb-1.5"
                  >
                    Target Handover Date
                  </label>
                  <input
                    id="targetDate"
                    name="targetDate"
                    type="date"
                    value={formData.targetDate}
                    onChange={(e) => handleFieldChange('targetDate', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#101C33]/20 text-[#101C33] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B5945B]"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="googleMapsLink"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101C33]"
                  >
                    Google Maps Location Link
                  </label>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      formData.mallName.trim()
                        ? `${formData.mallName.trim()} Malaysia`
                        : 'Kuala Lumpur Malaysia'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A7B46] hover:text-[#101C33] transition-colors"
                  >
                    <i className="fa-solid fa-location-dot text-[11px]" aria-hidden="true" />
                    <span>Find on Google Maps</span>
                  </a>
                </div>
                <input
                  id="googleMapsLink"
                  name="googleMapsLink"
                  type="url"
                  value={formData.googleMapsLink}
                  onChange={(e) => handleFieldChange('googleMapsLink', e.target.value)}
                  placeholder="Paste Google Maps share link (e.g., https://maps.app.goo.gl/...)"
                  aria-invalid={Boolean(errors.googleMapsLink)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border text-[#101C33] focus:outline-none focus:ring-2 focus:ring-[#B5945B] ${
                    errors.googleMapsLink ? 'border-[#FF2442]' : 'border-[#101C33]/20'
                  }`}
                />
                {errors.googleMapsLink && (
                  <p role="alert" className="mt-1 text-xs text-[#FF2442]">
                    {errors.googleMapsLink}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="scopeNotes"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#101C33] mb-1.5"
                >
                  Project Scope Notes
                </label>
                <textarea
                  id="scopeNotes"
                  name="scopeNotes"
                  rows={4}
                  value={formData.scopeNotes}
                  onChange={(e) => handleFieldChange('scopeNotes', e.target.value)}
                  placeholder="Share lot or office suite number, plaster ceiling requirements, night-shift constraints, or building handover checklist notes..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#101C33]/20 text-[#101C33] focus:outline-none focus:ring-2 focus:ring-[#B5945B]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#101C33] hover:bg-[#0A111F] text-[#FAF9F6] text-xs font-semibold uppercase tracking-wider border border-[#B5945B]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <i className="fa-brands fa-whatsapp text-[#25D366] text-base" aria-hidden="true" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
                <span className="text-xs text-slate-500">
                  Response within 2 business hours · Free Klang Valley Site Visits
                </span>
              </div>
            </form>

            {/* Confirmation & Direct WhatsApp Launch State */}
            {submittedState && (
              <div
                data-testid="whatsapp-confirmation"
                className="mt-6 bg-[#FAF9F6] border border-[#B5945B] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#101C33] inline-flex items-center gap-2">
                    <i className="fa-solid fa-circle-check text-[#9A7B46]" aria-hidden="true" />
                    <span>Inquiry Packaged for Commercial Project Desk</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="text-xs font-medium text-[#101C33] hover:text-[#9A7B46] underline cursor-pointer"
                  >
                    {copied ? 'Copied to clipboard' : 'Copy brief text'}
                  </button>
                </div>

                <pre className="text-xs text-[#334155] whitespace-pre-wrap font-sans bg-white border border-[#101C33]/10 p-3.5 leading-relaxed">
                  {submittedState.message}
                </pre>

                <a
                  href={submittedState.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#1FB857] text-[#0A111F] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true" />
                  <span>Open WhatsApp Chat Now</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
