export const SERVICE_OPTIONS = [
  'New Setup (Mall & Office Plaster Ceiling / Fit-Out)',
  'Store / Office Closure (Bare-Shell Reinstatement)',
  'Architectural Plaster Ceiling & Lighting Only',
  'Retail & Office Refurbishment',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface SiteAssessmentFormData {
  picName: string;
  companyBrand: string;
  serviceRequired: ServiceOption;
  mallName: string;
  lotSizeSqFt: string;
  targetDate: string;
  googleMapsLink: string;
  scopeNotes: string;
}

export interface SiteAssessmentValidationErrors {
  picName?: string;
  companyBrand?: string;
  mallName?: string;
  lotSizeSqFt?: string;
  googleMapsLink?: string;
}

export const INITIAL_FORM_DATA: SiteAssessmentFormData = {
  picName: '',
  companyBrand: '',
  serviceRequired: 'New Setup (Mall & Office Plaster Ceiling / Fit-Out)',
  mallName: '',
  lotSizeSqFt: '',
  targetDate: '',
  googleMapsLink: '',
  scopeNotes: '',
};

/**
 * Validates required fields, positive lot size, and optional Google Maps URL formatting without silent fallbacks.
 */
export function validateSiteAssessmentForm(
  data: SiteAssessmentFormData
): SiteAssessmentValidationErrors {
  const errors: SiteAssessmentValidationErrors = {};

  if (!data.picName.trim()) {
    errors.picName = 'Please enter the Person-in-Charge (PIC) name.';
  }

  if (!data.companyBrand.trim()) {
    errors.companyBrand = 'Please enter your company or brand name.';
  }

  if (!data.mallName.trim()) {
    errors.mallName = 'Please specify the shopping mall or office building name.';
  }

  const trimmedSize = data.lotSizeSqFt.trim();
  if (trimmedSize) {
    const normalized = trimmedSize.replace(/,/g, '');
    if (!/^\d+(\.\d+)?$/.test(normalized) || Number(normalized) <= 0) {
      errors.lotSizeSqFt = 'Enter a valid positive space size in sq.ft (e.g., 1850).';
    }
  }

  const trimmedMapLink = data.googleMapsLink.trim();
  if (trimmedMapLink) {
    try {
      const parsed = new URL(trimmedMapLink);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.googleMapsLink = 'Enter a valid Google Maps URL starting with https://.';
      }
    } catch {
      errors.googleMapsLink = 'Enter a valid Google Maps URL (e.g., https://maps.app.goo.gl/...).';
    }
  }

  return errors;
}

/**
 * Packages all entered fields into a clean, structured message for WhatsApp Commercial Project Desk.
 */
export function formatWhatsAppInquiryMessage(data: SiteAssessmentFormData): string {
  const cleanLotSize = data.lotSizeSqFt.trim() ? `${data.lotSizeSqFt.trim()} sq.ft` : 'To be measured on site';
  const cleanDate = data.targetDate.trim() || 'Flexible / Pending Permit';
  const cleanMapLink = data.googleMapsLink.trim() || 'Not provided';
  const cleanNotes = data.scopeNotes.trim() || 'Requesting initial site inspection & quotation.';

  return [
    '*COMMERCIAL SITE ASSESSMENT & QUOTATION REQUEST*',
    '----------------------------------------',
    `PIC Name: ${data.picName.trim()}`,
    `Company / Brand: ${data.companyBrand.trim()}`,
    `Service Required: ${data.serviceRequired}`,
    `Mall / Office Building: ${data.mallName.trim()}`,
    `Estimated Size: ${cleanLotSize}`,
    `Target Handover Date: ${cleanDate}`,
    `Google Maps Link: ${cleanMapLink}`,
    `Scope Notes: ${cleanNotes}`,
  ].join('\n');
}

/**
 * Builds the final wa.me URL with sanitized phone digits and URL-encoded message text.
 */
export function buildWhatsAppInquiryUrl(
  phoneDigits: string,
  data: SiteAssessmentFormData
): string {
  const digitsOnly = phoneDigits.replace(/\D/g, '');
  const message = formatWhatsAppInquiryMessage(data);
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
