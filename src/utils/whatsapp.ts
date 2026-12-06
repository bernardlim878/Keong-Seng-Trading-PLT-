export const SERVICE_OPTIONS = [
  'New Store Opening (Mall Fit-Out & Ceiling)',
  'Store Closure (Bare-Shell Reinstatement)',
  'Architectural Plaster Ceiling & Lighting Only',
  'Store Refurbishment',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface SiteAssessmentFormData {
  picName: string;
  companyBrand: string;
  serviceRequired: ServiceOption;
  mallName: string;
  lotSizeSqFt: string;
  targetDate: string;
  scopeNotes: string;
}

export interface SiteAssessmentValidationErrors {
  picName?: string;
  companyBrand?: string;
  mallName?: string;
  lotSizeSqFt?: string;
}

export const INITIAL_FORM_DATA: SiteAssessmentFormData = {
  picName: '',
  companyBrand: '',
  serviceRequired: 'New Store Opening (Mall Fit-Out & Ceiling)',
  mallName: '',
  lotSizeSqFt: '',
  targetDate: '',
  scopeNotes: '',
};

/**
 * Validates required fields and numeric lot size formatting without silent fallbacks.
 */
export function validateSiteAssessmentForm(
  data: SiteAssessmentFormData
): SiteAssessmentValidationErrors {
  const errors: SiteAssessmentValidationErrors = {};

  if (!data.picName.trim()) {
    errors.picName = 'Please enter the Person-in-Charge (PIC) name.';
  }

  if (!data.companyBrand.trim()) {
    errors.companyBrand = 'Please enter your company or retail brand name.';
  }

  if (!data.mallName.trim()) {
    errors.mallName = 'Please specify the shopping mall name.';
  }

  const trimmedSize = data.lotSizeSqFt.trim();
  if (trimmedSize) {
    const normalized = trimmedSize.replace(/,/g, '');
    if (!/^\d+(\.\d+)?$/.test(normalized) || Number(normalized) <= 0) {
      errors.lotSizeSqFt = 'Enter a valid positive lot size in sq.ft (e.g., 1850).';
    }
  }

  return errors;
}

/**
 * Packages all entered fields into a clean, structured message for WhatsApp Mall Project Desk.
 */
export function formatWhatsAppInquiryMessage(data: SiteAssessmentFormData): string {
  const cleanLotSize = data.lotSizeSqFt.trim() ? `${data.lotSizeSqFt.trim()} sq.ft` : 'To be measured on site';
  const cleanDate = data.targetDate.trim() || 'Flexible / Pending Permit';
  const cleanNotes = data.scopeNotes.trim() || 'Requesting initial mall site inspection & quotation.';

  return [
    '*MALL SITE ASSESSMENT & QUOTATION REQUEST*',
    '----------------------------------------',
    `PIC Name: ${data.picName.trim()}`,
    `Company / Brand: ${data.companyBrand.trim()}`,
    `Service Required: ${data.serviceRequired}`,
    `Shopping Mall: ${data.mallName.trim()}`,
    `Estimated Lot Size: ${cleanLotSize}`,
    `Target Handover Date: ${cleanDate}`,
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
